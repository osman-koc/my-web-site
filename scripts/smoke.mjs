// Smoke test for the production build: run `npm run build`, then `npm run smoke`.
// Never print the token or response bodies from the bookmark API.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createServer } from 'node:net';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const EXPECTED_CSP = "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'";
const READY_TIMEOUT_MS = 30_000;
const REQUEST_TIMEOUT_MS = 30_000;

if (!existsSync(join(root, '.next', 'BUILD_ID'))) {
  console.error('No production build found (.next/BUILD_ID). Run `npm run build` first.');
  process.exit(1);
}

// Copy the environment before loading .env files, so `next start` loads them itself.
const serverEnv = { ...process.env };
require('@next/env').loadEnvConfig(root, false, { info() {}, error: console.error });
const hasToken = Boolean(process.env.RAINDROP_ACCESS_TOKEN);

const counts = { passed: 0, failed: 0, skipped: 0 };
let server;
let serverErrors = '';
let base;
let interrupted = false;

function expect(condition, message) {
  if (!condition) throw new Error(message);
}

async function check(name, fn) {
  if (interrupted) return;
  try {
    await fn();
    counts.passed++;
    console.log(`PASS ${name}`);
  } catch (error) {
    if (interrupted) return;
    counts.failed++;
    console.log(`FAIL ${name}: ${error.message}`);
  }
}

function skip(name, reason) {
  if (interrupted) return;
  counts.skipped++;
  console.log(`SKIPPED ${name}: ${reason}`);
}

const exited = (child) => child.exitCode !== null || child.signalCode !== null;

async function stopServer() {
  if (!server || exited(server)) return;
  const done = new Promise((resolve) => server.once('exit', resolve));
  server.kill('SIGTERM');
  const force = setTimeout(() => server.kill('SIGKILL'), 5_000);
  await done;
  clearTimeout(force);
}

for (const [signal, code] of [['SIGINT', 130], ['SIGTERM', 143], ['SIGHUP', 129]]) {
  process.on(signal, async () => {
    interrupted = true;
    await stopServer();
    process.exit(code);
  });
}
// Last resort, e.g. after an uncaught exception.
process.on('exit', () => {
  if (server && !exited(server)) server.kill('SIGKILL');
});

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

const get = (path) =>
  fetch(`${base}${path}`, { redirect: 'manual', signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });

async function startServer() {
  const port = await freePort();
  if (interrupted) return;
  base = `http://127.0.0.1:${port}`;
  server = spawn(
    process.execPath,
    [require.resolve('next/dist/bin/next'), 'start', '-H', '127.0.0.1', '-p', String(port)],
    { cwd: root, env: serverEnv, stdio: ['ignore', 'ignore', 'pipe'] },
  );
  server.stderr.on('data', (chunk) => {
    serverErrors = (serverErrors + chunk).slice(-2000);
  });

  const deadline = Date.now() + READY_TIMEOUT_MS;
  while (Date.now() < deadline) {
    expect(!exited(server), `server exited during startup\n${serverErrors}`);
    try {
      const res = await fetch(`${base}/app-ads.txt`, { signal: AbortSignal.timeout(2_000) });
      await res.arrayBuffer();
      if (res.ok) return;
    } catch {
      // Not listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`server not ready after ${READY_TIMEOUT_MS} ms\n${serverErrors}`);
}

// Node strips the types from these imports (Node 22.18+ or 24+).
async function importTs(path) {
  try {
    return await import(path);
  } catch (error) {
    throw new Error(`cannot import ${path} (needs Node 22.18+): ${error.code ?? error.message}`);
  }
}

async function checkSafeUrl() {
  await check('safe-url rejects non-http(s) values', async () => {
    const { safeHttpUrl } = await importTs('../lib/safe-url.ts');
    const rejected = [
      'javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,x', 'ftp://example.com/',
      '//example.com/a', '/images/no-image.jpg', '', 'garbage', 'http://', undefined, null, 1,
    ];
    for (const value of rejected) {
      expect(safeHttpUrl(value) === null, `accepted ${JSON.stringify(value)}`);
    }
  });
  await check('safe-url returns valid http(s) URLs unchanged', async () => {
    const { safeHttpUrl } = await importTs('../lib/safe-url.ts');
    for (const value of ['http://example.com', 'https://EXAMPLE.com:443/a b?q=ç&amp;x=1#f']) {
      expect(safeHttpUrl(value) === value, `changed or rejected ${value}`);
    }
  });
}

async function checkHome() {
  let res;
  let html = '';
  await check('GET / returns 200', async () => {
    res = await get('/');
    html = await res.text();
    expect(res.status === 200, `status ${res.status}`);
  });
  await check('GET / has the expected Content-Security-Policy', () => {
    expect(res?.headers.get('content-security-policy') === EXPECTED_CSP, 'missing or different');
  });
  await check('GET / has the other security headers', () => {
    for (const name of ['x-content-type-options', 'referrer-policy', 'x-frame-options']) {
      expect(res?.headers.get(name), `missing ${name}`);
    }
  });
  await check('GET / has no X-Powered-By', () => {
    expect(res && !res.headers.has('x-powered-by'), 'header present or no response');
  });
  await check('GET / HTML and scripts do not reference _vercel/', async () => {
    expect(html && !html.includes('_vercel/'), 'found in HTML or no HTML');
    const scripts = [...html.matchAll(/src="(\/_next\/static\/[^"]+\.js[^"]*)"/g)].map((m) => m[1]);
    expect(scripts.length > 0, 'no scripts found');
    for (const src of scripts) {
      const script = await get(src);
      expect(script.status === 200, `${src}: status ${script.status}`);
      expect(!(await script.text()).includes('_vercel/'), `found in ${src}`);
    }
  });
}

async function fetchPng(path) {
  const res = await get(path);
  const body = Buffer.from(await res.arrayBuffer());
  expect(res.status === 200, `status ${res.status}`);
  expect(res.headers.get('content-type') === 'image/png', 'not image/png');
  expect(body.length > 0, 'empty body');
  return body;
}

async function checkOg() {
  for (const page of ['blog', 'unknown-page', 'constructor']) {
    await check(`/api/og?page=${page} ignores title and url`, async () => {
      const plain = await fetchPng(`/api/og?page=${page}`);
      const extra = await fetchPng(`/api/og?page=${page}&title=Injected&url=evil.example`);
      expect(plain.equals(extra), 'image differs with title and url');
      if (page !== 'blog') {
        expect(plain.equals(await fetchPng('/api/og')), 'not the generic image');
      }
    });
  }
}

async function checkImageOptimizer() {
  await check('/_next/image rejects an external URL', async () => {
    const url = encodeURIComponent('https://example.com/image.png');
    const res = await get(`/_next/image?url=${url}&w=640&q=75`);
    const body = await res.text();
    expect(res.status === 400, `status ${res.status}`);
    expect(body.includes('"url" parameter'), 'rejected for another reason');
  });
}

async function postLinks(path) {
  const res = await get(path);
  const html = await res.text();
  expect(res.status === 200, `status ${res.status}`);
  const links = [...html.matchAll(/<a href="([^"]+)"[^>]*class="group block space-y-4"/g)];
  expect(links.length > 0, 'no posts rendered');
  return links.map((m) => m[1]).join('\n');
}

async function checkBlog() {
  const queries = ['page=-5', 'page=0', 'page=1.5', 'page=abc', 'page=1e999', 'page=2&page=3'];
  for (const query of queries) {
    await check(`/blog?${query} shows the first page`, async () => {
      expect((await postLinks(`/blog?${query}`)) === (await postLinks('/blog')), 'other posts');
    });
  }
}

async function checkAppAds() {
  await check('/app-ads.txt is served with noindex', async () => {
    const res = await get('/app-ads.txt');
    await res.arrayBuffer();
    expect(res.status === 200, `status ${res.status}`);
    expect(res.headers.get('x-robots-tag') === 'noindex', 'missing X-Robots-Tag noindex');
  });
}

// Fixed error messages only: a parse error would quote the body.
async function getArray(path) {
  const res = await get(path);
  expect(res.status === 200, `status ${res.status}`);
  const data = await res.json().catch(() => null);
  expect(Array.isArray(data), 'response is not a JSON array');
  return data;
}

async function checkNotFound(id) {
  await check(`/api/bookmarks/items/${id} returns 404`, async () => {
    const res = await get(`/api/bookmarks/items/${id}`);
    await res.arrayBuffer();
    expect(res.status === 404, `status ${res.status}`);
  });
}

async function checkBookmarks() {
  // Malformed ids are rejected before the token is needed.
  for (const id of ['0', '-1', '-99', 'abc']) await checkNotFound(id);

  const listed = '/api/bookmarks/collections returns only allowlisted ids';
  const items = 'an allowlisted collection returns only http(s) links';
  if (!hasToken) {
    for (const name of ['/api/bookmarks/items/1 returns 404', listed, items]) {
      skip(name, 'RAINDROP_ACCESS_TOKEN is not set');
    }
    return;
  }

  await checkNotFound('1');
  let collections = [];
  await check(listed, async () => {
    const { PUBLISHED_COLLECTION_IDS } = await importTs('../lib/raindrop-collections.ts');
    const data = await getArray('/api/bookmarks/collections');
    expect(data.length > 0, 'no collections');
    expect(data.every((c) => PUBLISHED_COLLECTION_IDS.includes(c._id)), 'unlisted id returned');
    collections = data;
  });
  await check(items, async () => {
    const [collection] = [...collections].sort((a, b) => b.count - a.count);
    expect(collection, 'no collection to read');
    const bookmarks = await getArray(`/api/bookmarks/items/${collection._id}`);
    expect(collection.count === 0 || bookmarks.length > 0, 'no bookmarks returned');
    const { safeHttpUrl } = await importTs('../lib/safe-url.ts');
    expect(bookmarks.every((b) => safeHttpUrl(b.link)), 'non-http(s) link returned');
  });
}

try {
  await checkSafeUrl();
  await startServer();
  await checkHome();
  await checkOg();
  await checkImageOptimizer();
  await checkBlog();
  await checkAppAds();
  await checkBookmarks();
} catch (error) {
  counts.failed++;
  if (!interrupted) console.log(`FAIL smoke run: ${error.message}`);
} finally {
  await stopServer();
}

if (!interrupted) {
  const { passed, failed, skipped } = counts;
  const run = passed + failed;
  console.log(`Total: ${run + skipped} checks, ${passed} passed, ${failed} failed, ${skipped} skipped`);
  if (skipped > 0 && process.env.SMOKE_ALLOW_SKIP !== '1') {
    console.log('Skipped checks count as failure. Set SMOKE_ALLOW_SKIP=1 to accept them.');
    process.exitCode = 1;
  }
  if (failed > 0 || run === 0) process.exitCode = 1;
}
