# Fishing Store

A responsive, multilingual e-commerce prototype for a fishing equipment retailer, designed for portfolio presentation and client feedback.

## Explore the prototype

| View | Path |
| --- | --- |
| Storefront | `/` |
| Administration | `/admin/` |
| Demo navigation | `/demo/` |

The storefront includes product browsing, filtering, product details, cart and a simulated checkout. The administration demo includes products and variants, inventory thresholds, stock notifications, replenishment, orders, customers, promotions, import, reports and settings. The interface supports Bulgarian, English, Russian and German.

**Demo only:** no real authentication, backend, database, payments, email service or external integrations. Data and preferences may be stored locally in the browser. Do not enter real customer information or passwords. The admin demo is accessible to anyone who can open the site; the displayed credentials are fictional.

## Run locally

No package installation or compilation is required. With Python installed, run in this directory:

```bash
python -m http.server 8000
```

Open http://localhost:8000/ in a browser. Admin: http://localhost:8000/admin/. Demo navigation: http://localhost:8000/demo/.

## Publish with GitHub Pages

Upload the contents of this folder (including `admin/`, `demo/`, `img/` and `.nojekyll`) to the root of your GitHub repository. In repository Settings → Pages, select Deploy from a branch, branch `main`, folder `/(root)`. Once deployed, use the URL reported by GitHub. All routes and assets in this export use relative paths compatible with project sites hosted in a repository subdirectory.

## Live Demo

Explore the interactive Fishing Store prototype:

- [Online Store](https://vitaliysimeonov.github.io/fishing-store/)
- [Administration Panel](https://vitaliysimeonov.github.io/fishing-store/admin/)
- [Project Demo](https://vitaliysimeonov.github.io/fishing-store/demo/)

## Project structure

- `index.html`, `app.js`, `style.css`: customer storefront.
- `admin/`: demonstration administration interface.
- `demo/`: navigation for client presentation.
- `translations.js`, `i18n.js`, `i18n.css`: four-language localization.
- `img/`: image assets from the design prototype.

## Design and distribution

Workflow: Design exploration → interactive prototype → portable static website. The source matches the multilingual prototype with minor path and routing adaptations for static hosting. No license is granted by this export; confirm that all visual assets may be redistributed publicly before publishing. The images came from the supplied design prototype; their rights have not been independently verified.
