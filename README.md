# WebApp_Platform_CompanyLandingPage

Company landing page for **GJS Group / Yellow Space International**, live at https://gjsgroup.co.in.

Built with React 19, Vite 8 and Tailwind CSS 4.

## Run locally

```
npx pnpm@10.34.3 install
npx pnpm@10.34.3 dev       # http://localhost:8443
```

## Build

```
npx pnpm@10.34.3 build     # output in dist/
npx vite preview           # preview the build at http://localhost:8443
```

## Project layout

- `src/App.tsx`: main page (hero, services, automation, about, sectors, footer)
- `src/ContactSection.tsx`: enquiry form and office addresses
- `images/`: photos used in the hero and About slideshows (any image added here is picked up automatically)
- `public/`: files copied as-is into the build (`.htaccess` for cPanel, `_redirects` for Netlify)
- `netlify.toml`: Netlify build settings

## Notes

- [cpanel_upload.md](cpanel_upload.md): how to build the upload zip and publish the site in cPanel
- [gitnotes.md](gitnotes.md): why `node_modules`, `dist`, `.env` and `.vite` are not in Git
