# My Personal Website

My personal website built with Next.js and Tailwind CSS. Uses Medium as a headless CMS for blog posts and Raindrop.io for managing bookmarks.

<img src="public/og-image.png" width="900" />

## Features

- ⚡️ Built with Next.js 16 and TypeScript
- 💨 Tailwind CSS for styling
- 🎨 Shadcn UI components
- 🌙 Dark mode support
- 📱 Fully responsive
- 📝 Medium integration for blog posts
- 🔖 Raindrop.io integration for bookmarks
- 🖼️ Gravatar for profile image
- 🎯 Perfect Lighthouse score
- 🤖 Play.AI for voice agent (disabled)

## Tech Stack

- [Next.js](https://nextjs.org)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Shadcn UI](https://ui.shadcn.com)
- [Medium RSS](https://medium.com) (as Headless CMS)
- [Raindrop.io](https://raindrop.io) (for Bookmarks)

## Getting Started

1. Clone this repository:
```bash
git clone https://github.com/osman-koc/my-web-site.git
```

2. Install dependencies (needs Node.js 22.18+):
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```bash
# Raindrop.io API Token (Required for bookmarks)
# Get your token from: https://app.raindrop.io/settings/integrations
RAINDROP_ACCESS_TOKEN=your_token_here
# play.ai voice agent
# Create your special agent from: https://play.ai/
PLAYAI_API_KEY=your_key
```

4. Start the development server:
```bash
npm run dev
```

## Checks

```bash
npm run typecheck
npm run build
npm run smoke
```

`smoke` starts the production build and fails if that build is older than the sources. Without `RAINDROP_ACCESS_TOKEN` the bookmark checks are skipped and the run fails; set `SMOKE_ALLOW_SKIP=1` to accept the skips.

## Configuration

To customize this website for your own use, you'll need to modify the following:

1. Update personal information in:
   - `app/page.tsx` (introduction)
   - `components/sidebar.tsx` (name, social links)
   - `app/lib/shared-metadata.ts` (metadata)
   - `app/lib/page-metadata.ts` (metadata)
   - `app/lib/highlights-data.ts` (highlight list)
   - `app/lib/workspace-data.ts` (workspace list)
   - `app/lib/projects-data.ts` (project list)
   - `app/lib/tools-data.ts` (tool list)

2. Update Medium RSS feed URL in `lib/medium.ts` to your Medium profile

3. Configure Raindrop.io:
   - Create an account at [Raindrop.io](https://raindrop.io)
   - Go to [Integrations](https://app.raindrop.io/settings/integrations)
   - Create a new app and generate a permanent token
   - Add the token to `.env.local`

4. Publish bookmark collections: only the collection ids listed in `lib/raindrop-collections.ts` are shown on the site. A new collection stays unpublished until you add its id (the number in its Raindrop URL) there.

## Development

This project was developed using [Bolt.new](https://bolt.new), an AI-powered development environment that provides real-time assistance and code generation.

## Credits

- Design inspired by [onur.dev](https://github.com/suyalcinkaya/onur.dev)
- Built with [Bolt.new](https://bolt.new)
- Icons from [Lucide](https://lucide.dev)
- UI Components from [Shadcn UI](https://ui.shadcn.com)

## License

MIT License - feel free to use this code for your own personal website!
