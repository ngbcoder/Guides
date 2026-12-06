# Guides

A website with guides for all things tech: sideloading, jailbreaking, rooting, custom ROMs, and more.

Built with [Astro](https://astro.build). Every guide is a Markdown file.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321/Guides/
npm run build    # static output in dist/
```

## Add a guide

1. Copy `src/content/guides/_template.md` to a new file in the same folder, for example `src/content/guides/my-guide.md`.
2. Fill in the frontmatter (`title`, `description`, `category`, `platform`, `difficulty`, `updated`).
3. Write the guide in Markdown. It appears on the home page automatically, grouped by category.

Set `draft: true` in the frontmatter to hide a guide until it is ready.

## Categories

`sideloading`, `jailbreaking`, `rooting`, `custom-roms`, `general`. Add more in `src/content.config.ts` and in the `labels` map in `src/pages/index.astro`.

## Deploy

Pushing to `main` builds and publishes to GitHub Pages through `.github/workflows/deploy.yml`. In the repo settings, set Pages > Source to **GitHub Actions**.
