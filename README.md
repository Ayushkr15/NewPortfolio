# ayush.study

Ayush Kumar Sinha’s portfolio. Built with Next.js App Router, TypeScript, Tailwind CSS v4, and a shadcn-style button primitive.

## Run locally

Use Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Use `npm start` after the production build. The preview needs no environment variables.

## What’s built

The home page includes a live Bengaluru clock, selected work, publications, and an About section with experience, education, and skills. Six static `/work/[slug]` pages hold project write-ups. The light and dark modes save your preference.

- Edit the text and links in `src/content.ts`.
- Edit design tokens and responsive styles in `src/app/globals.css`.
- See [`CONTENT.md`](./CONTENT.md) for content decisions and verification notes.

## First GitHub push

Initialize Git if needed, then check `git status` before committing. Commit the source, configuration, and `package-lock.json`. Dependencies, build output, environment files, and local artifacts are ignored. Connect the empty GitHub repository as the remote and push your branch.

## Deployment

The site is a local preview and tells search engines not to index it. Launch metadata and the optional blog are deferred.

When the site is ready, import the repo into Vercel as a Next.js project. Review the preview before enabling indexing. Add `ayush.study` using Vercel’s DNS instructions, then check HTTPS and enable Vercel Analytics. The site has not been deployed.
