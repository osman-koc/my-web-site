// Smoke test for the production build: run `npm run build`, then `npm run smoke`.
// Never print the token or response bodies from the bookmark API.
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createServer } from 'node:net';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const EXPECTED_CSP = "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'";
const READY_TIMEOUT_MS = 30_000;
const REQUEST_TIMEOUT_MS = 30_000;
const FALLBACK_IMAGE = '/images/no-image.jpg';
const BUILD_INPUTS = [
  'app', 'components', 'hooks', 'lib', 'data', 'types', 'next.config.js', 'package.json', 'package-lock.json',
  'tsconfig.json', 'postcss.config.js', 'tailwind.config.ts',
];

if (!existsSync(join(root, '.next', 'BUILD_ID'))) {
  console.error('No production build found (.next/BUILD_ID). Run `npm run build` first.');
  process.exit(1);
}

function newerThan(path, time) {
  if (!existsSync(path)) return null;
  const stats = statSync(path);
  // A directory's mtime changes when an entry is added, removed or renamed. That
  // includes Finder creating a .DS_Store, an accepted false alarm.
  if (stats.mtimeMs > time) return path;
  if (!stats.isDirectory()) return null;
  for (const name of readdirSync(path)) {
    const found = name !== '.DS_Store' && newerThan(join(path, name), time);
    if (found) return found;
  }
  return null;
}

const builtAt = statSync(join(root, '.next', 'BUILD_ID')).mtimeMs;
for (const input of BUILD_INPUTS) {
  const newer = newerThan(join(root, input), builtAt);
  if (newer) {
    console.error(`Stale build: ${newer.slice(root.length + 1)} is newer than .next/BUILD_ID. Run \`npm run build\` first.`);
    process.exit(1);
  }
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
      'https:example.com', 'https:/x', 'https:\\\\example.com', ' https://example.com',
      '\thttps://example.com', '\nhttps://example.com', 'https:\n//x', 'https:\t//x', 'ht\ttps://x',
    ];
    for (const value of rejected) {
      expect(safeHttpUrl(value) === null, `accepted ${JSON.stringify(value)}`);
    }
  });
  await check('safe-url returns valid http(s) URLs unchanged', async () => {
    const { safeHttpUrl } = await importTs('../lib/safe-url.ts');
    for (const value of ['http://example.com', 'HTTPS://example.com/', 'https://EXAMPLE.com:443/a b?q=ç&amp;x=1#f']) {
      expect(safeHttpUrl(value) === value, `changed or rejected ${value}`);
    }
  });
}

const BAD_URLS = [
  'javascript:alert(1)', 'data:image/svg+xml,x', '//evil.example/a.png', 'https:evil.example',
];

async function checkMappers() {
  const load = () => importTs('../lib/feed-mappers.ts');
  const feedItem = {
    title: 'A &amp; B',
    link: 'https://example.com/p?a=1&amp;b=%20',
    isoDate: '2026-01-02T03:04:05.000Z',
    pubDate: 'ignored',
    'content:encoded': `<p>${'word '.repeat(50)}</p><img src="https://example.com/in.png?x=1&amp;y=2">`,
  };
  const post = {
    title: 'A & B',
    link: feedItem.link,
    pubDate: feedItem.isoDate,
    contentSnippet: `${'word '.repeat(31)}wo...`,
    thumbnail: 'https://example.com/in.png?x=1&amp;y=2',
  };
  const raw = {
    _id: 1, title: 'T', link: 'HTTPS://example.com/a b', cover: 'http://example.com/c.png',
    tags: ['x'], created: '2026-01-02', excerpt: 'E', extra: 'dropped',
  };
  const { extra, ...bookmark } = raw;

  await check('toMediumPost maps a valid item', async () => {
    const { toMediumPost } = await load();
    expect(isDeepStrictEqual(toMediumPost(feedItem), post), 'unexpected result');
    const enclosure = { url: 'https://example.com/e.png' };
    expect(toMediumPost({ ...feedItem, enclosure }).thumbnail === enclosure.url, 'enclosure not used');
  });
  await check('toMediumPost drops items with a non-http(s) link', async () => {
    const { toMediumPost } = await load();
    for (const link of [...BAD_URLS, undefined]) {
      expect(toMediumPost({ ...feedItem, link }) === null, `kept ${link}`);
    }
  });
  await check('toMediumPost replaces a non-http(s) thumbnail', async () => {
    const { toMediumPost } = await load();
    for (const url of BAD_URLS) {
      const fromEnclosure = toMediumPost({ ...feedItem, enclosure: { url } });
      expect(fromEnclosure.thumbnail === FALLBACK_IMAGE, `kept enclosure ${url}`);
      const fromContent = toMediumPost({ ...feedItem, 'content:encoded': `<img src="${url}">` });
      expect(fromContent.thumbnail === FALLBACK_IMAGE, `kept image ${url}`);
    }
    expect(toMediumPost({ title: 't', link: post.link }).thumbnail === FALLBACK_IMAGE, 'no fallback');
  });
  await check('toBookmark maps a valid item', async () => {
    const { toBookmark } = await load();
    expect(isDeepStrictEqual(toBookmark(raw), bookmark), 'unexpected result');
  });
  await check('toBookmark drops items with a non-http(s) link', async () => {
    const { toBookmark } = await load();
    for (const link of [...BAD_URLS, undefined]) {
      expect(toBookmark({ ...raw, link }) === null, `kept ${link}`);
    }
  });
  await check('toBookmark replaces a non-http(s) cover', async () => {
    const { toBookmark } = await load();
    for (const cover of [...BAD_URLS, '', undefined]) {
      expect(toBookmark({ ...raw, cover }).cover === FALLBACK_IMAGE, `kept ${cover}`);
    }
  });
}

// Runs lib/medium.ts in this process against a stubbed feed, not through the server,
// so that nothing reaches the .next fetch cache.
async function checkMediumFeed() {
  const item = (title, link, extra = '') =>
    `<item><title>${title}</title><link>${link}</link>` +
    `<pubDate>Fri, 02 Jan 2026 03:04:05 GMT</pubDate>${extra}` +
    '<content:encoded><![CDATA[<p>Body</p>]]></content:encoded></item>';
  const xml =
    '<?xml version="1.0"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/">' +
    '<channel><title>stub</title>' +
    item('Valid', 'https://example.com/valid', '<enclosure url="https://example.com/a.png" type="image/png"/>') +
    item('Bad link', 'javascript:alert(1)') +
    item('Bad image', 'https://example.com/image', '<enclosure url="data:image/png,x" type="image/png"/>') +
    '</channel></rss>';
  const post = (title, link, thumbnail) =>
    ({ title, link, pubDate: '2026-01-02T03:04:05.000Z', contentSnippet: 'Body', thumbnail });
  const expected = [
    post('Valid', 'https://example.com/valid', 'https://example.com/a.png'),
    post('Bad image', 'https://example.com/image', FALLBACK_IMAGE),
  ];

  const withStubbedFeed = async (fn) => {
    const { fetch } = globalThis;
    globalThis.fetch = async () => new Response(xml);
    try {
      await fn(await importTs('../lib/medium.ts'));
    } finally {
      globalThis.fetch = fetch;
    }
  };

  await check('getAllMediumPosts filters the feed', () =>
    withStubbedFeed(async ({ getAllMediumPosts }) => {
      const source = { sourceName: 'Medium', sourceUrl: 'https://medium.com' };
      const all = expected.map((p) => ({ ...p, ...source }));
      expect(isDeepStrictEqual(await getAllMediumPosts(), all), 'unexpected posts');
    }));
  await check('getMediumPosts filters the feed before paging', () =>
    withStubbedFeed(async ({ getMediumPosts }) => {
      expect(isDeepStrictEqual(await getMediumPosts(), { posts: expected, total: 2 }), 'unexpected posts');
      const second = await getMediumPosts(1, 2);
      expect(isDeepStrictEqual(second, { posts: [expected[1]], total: 2 }), 'unexpected second page');
    }));
}

async function checkClampPage() {
  await check('clampPage limits to the last page, and to 1 without posts', async () => {
    const { clampPage } = await importTs('../lib/clamp-page.ts');
    for (const [page, total, expected] of [[1, 0, 1], [999999, 0, 1], [999999, 21, 3], [2, 21, 2], [3, 20, 2]]) {
      expect(clampPage(page, total, 10) === expected, `clampPage(${page}, ${total}, 10)`);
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

async function checkLastPage() {
  await check('/blog?page=999999 shows the last page', async () => {
    const res = await get('/blog?page=999999');
    const html = await res.text();
    expect(res.status === 200, `status ${res.status}`);
    expect(/class="group block space-y-4"/.test(html), 'no posts rendered');
    // Pagination links: the highlighted one must be the highest page number.
    const pages = [...html.matchAll(/<a class="([^"]*px-4 py-2[^"]*)" href="\/blog\?page=(\d+)"/g)];
    if (!html.includes('aria-label="Previous page"')) return; // A single page has no pagination.
    expect(pages.length > 1, 'pagination links not found');
    const [classes, last] = [pages.at(-1)[1], Number(pages.at(-1)[2])];
    expect(last === pages.length, 'unexpected pagination links');
    expect(/(^| )bg-primary( |$)/.test(classes), 'last page is not highlighted');
    expect((await postLinks('/blog?page=999999')) === (await postLinks(`/blog?page=${last}`)), 'other posts');
  });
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
  const items = 'allowlisted collections return only http(s) links and covers';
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
    expect(collections.length > 0, 'no collection to read');
    const { safeHttpUrl } = await importTs('../lib/safe-url.ts');
    const sorted = [...collections].sort((a, b) => b.count - a.count);
    for (const [index, collection] of sorted.entries()) {
      const bookmarks = await getArray(`/api/bookmarks/items/${collection._id}`);
      expect(index > 0 || collection.count === 0 || bookmarks.length > 0, 'no bookmarks returned');
      expect(bookmarks.every((b) => safeHttpUrl(b.link)), 'non-http(s) link returned');
      expect(
        bookmarks.every((b) => b.cover === FALLBACK_IMAGE || safeHttpUrl(b.cover)),
        'non-http(s) cover returned',
      );
    }
  });
}

try {
  await checkSafeUrl();
  await checkMappers();
  await checkMediumFeed();
  await checkClampPage();
  await startServer();
  await checkHome();
  await checkOg();
  await checkImageOptimizer();
  await checkBlog();
  await checkLastPage();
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
