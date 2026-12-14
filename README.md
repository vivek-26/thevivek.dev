# thevivek.dev

Static portfolio built with Astro and CSS. Use Node 26 and npm.

- Run `npm ci` and `npm run dev` for local development.
- Run `npm run build` to generate `dist/`, then `npm run preview` to inspect it.
- The Docker image serves the build with nginx on port 8043 for Fly.io.

Edit the introduction, profile and social links in `src/pages/index.astro`. Roles, projects, certificates and archived posts live in `content/`. A project's numeric date controls its display order. Set `isProject: true` for open-source work. The Pensieve archive excludes drafts.

The npm override pins the patched css-what version for SVGO. Revisit when SVGO and css-select accept 8.1 or newer.
