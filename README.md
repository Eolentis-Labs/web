# Eolentis Labs

The site [eolentislabs.com](https://eolentislabs.com).

- `index.html` at the root is the front page (hand-written, Tailwind from a CDN) and is copied into the site as it is.
- `site/` is an [Astro](https://astro.build) project for the other pages: `/eolent/`, `/eolent/alpha/`, `/about/`, `/contact/`, `/privacy/`, `/imprint/` and the 404 page, plus `robots.txt`, `sitemap.xml` and `llms.txt`.
- `CNAME` names the custom domain.

```bash
cd site
npm ci
npm run dev      # local preview
npm test         # build, then check the built pages (head tags, noindex, links, claims that must not appear)
```

`.github/workflows/site.yml` builds and checks every pull request and, on `main`, deploys with GitHub Pages **when the repository variable `PAGES_FROM_ACTIONS` is `true`** (set it after changing Settings > Pages > Source to "GitHub Actions").

Company details of the imprint are in `site/src/data/company.ts`; the deploy build fails while a required field is empty.
