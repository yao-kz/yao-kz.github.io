# Yao Kwadzo

Requires Node 22.12 or newer.

- `npm run dev`: preview at http://localhost:4321, drafts included
- `npm run new note "Title"` or `npm run new essay "Title"`: start a post
- `npm run build`: build the public site into `dist/`, drafts left out

Posts are in `src/content/posts/`. To publish one, delete its `draft: true` line and rebuild.

The name, tagline and reply address are in `src/site.ts`.

## Publishing

Every push to `main` rebuilds and deploys the site to GitHub Pages (see `.github/workflows/deploy.yml`). The site address comes from the repository's Pages settings, so nothing here changes when you add a custom domain.
