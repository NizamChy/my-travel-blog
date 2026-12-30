# My travel blog

[![CI](https://github.com/NizamChy/my-travel-blog/actions/workflows/ci.yml/badge.svg)](https://github.com/NizamChy/my-travel-blog/actions/workflows/ci.yml)

Travel posts from Bangladesh, in order from the hills in the north to the sea in the south.

**[Live site](https://hills-to-sea.netlify.app)**

## Features

- Thirteen places, each with a photo, the words of the original Facebook post and a link to it.
- A map that follows along as you scroll and turns from hill green to sea blue on the way south.
- Every name on the map is a link, so a single place can be shared, for example `/#ratargul`.
- Bangla captions come with an English translation.
- Eight more posts that don't say where they were taken.

## Tech stack

React, TypeScript, Vite, Tailwind CSS, Vitest, ESLint and Prettier. The map is a plain SVG. There is no server or database.

## Getting started

You need Node.js 22.

```bash
git clone https://github.com/NizamChy/my-travel-blog.git
cd my-travel-blog
npm install
npm run dev
```

Open `http://localhost:5173`. No configuration is needed.

## Adding a post

1. Save the photo as a WebP file, about 800 pixels wide, in `public/photos`.
2. Add the post to `src/data/posts.ts`. Places go in `PLACES`, sorted from north to south. A post without a clear place goes in `ELSEWHERE`.
3. Run `npm test`. It checks the order, the links, the photo files and the translations.

The outline of the country comes from [Natural Earth](https://www.naturalearthdata.com), which is in the public domain. The dots show roughly where each place is.

## Checks

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

GitHub Actions runs the same checks on every pull request.
