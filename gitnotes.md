# Git notes: why some files are not in Git

Git should only keep the **source files we write**: `src/`, `images/`, `public/`, `index.html`, `package.json`, `pnpm-lock.yaml` and the config files.

Anything that is **generated automatically** or **private** is listed in [`.gitignore`](.gitignore) so Git skips it.

## What is ignored and why

| Entry | What it is | Why it is ignored |
|---|---|---|
| `node_modules/` | The libraries the project uses (React, Vite, Tailwind…), downloaded by `pnpm install` | Very large (hundreds of MB, thousands of files) and can be rebuilt at any time from `package.json` and `pnpm-lock.yaml`. |
| `dist/` | The finished website made by `pnpm build` | It is build output, not source. File names change on every build (for example `index-jvPxT0xm.js`), which would clutter the history. Netlify builds its own copy. |
| `.env*` | Files for secret settings: API keys, passwords, tokens | Security. Anything pushed to GitHub can be seen by others and stays in the history even after deleting it. The project has no `.env` yet; this is a safety net. |
| `.vite/` | Vite's temporary cache that makes the dev server start faster | Only useful on your own computer and rebuilt automatically. |
| `build/`, `.cache/`, `*.tsbuildinfo`, `vite.config.*.timestamp-*` | Other build output and temporary files | Generated automatically. |
| `*.log`, `logs/`, `*-debug.log*` | Error and debug logs | Only useful on the computer that produced them. |
| `website-upload.zip` | The zip made for uploading to cPanel | Build output. See [cpanel_upload.md](cpanel_upload.md). |

## Rebuilding the ignored folders on any computer

```
npx pnpm@10.34.3 install   # recreates node_modules
npx pnpm@10.34.3 build     # recreates dist
```

## Rule of thumb

Do not remove these entries from `.gitignore`. Doing so makes the repository much bigger and can leak secrets once a `.env` file is used.
