# Grove

Hari's personal homepage, for <https://grove.my.id>. A static [Astro](https://astro.build) site with plain CSS and no client-side JavaScript.

## Run locally

```sh
nvm use          # Node version from .nvmrc
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run preview  # serves dist/
```

To check types, run `npx astro check`. It offers to install what it needs.

## Edit content

- **Projects:** one Markdown file each in `src/content/projects/`. Add, edit or delete a file and the homepage and project page follow. The file name becomes the address. `status` and `source` are optional; `order` sets the position in the list. Allowed statuses are in `src/content.config.ts`.
- **Notes from Tinker:** a hand-picked list in `src/data/notes.json`. An empty list (`[]`) hides the section.
- **About:** `src/pages/about.astro`.
- **Navigation, GitHub and Tinker links:** `src/site.ts`.

## Deploy

Cloudflare Workers builds and deploys the site from GitHub on every push to `main`. Build command: `npm run build`. Deploy command: `npx wrangler deploy`. The settings are in `wrangler.jsonc`, which serves `dist/` as static files with no Worker code. The Node version comes from `.nvmrc`.
