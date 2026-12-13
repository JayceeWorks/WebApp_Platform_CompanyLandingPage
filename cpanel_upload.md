# Uploading the website to cPanel

How to publish the website to **https://gjsgroup.co.in** on our cPanel hosting.

## 1. Build the upload zip

Run these in the project folder (PowerShell or Git Bash):

```
npx pnpm@10.34.3 install
npx pnpm@10.34.3 build
cd dist
C:\Windows\System32\tar.exe -a -c -f ..\website-upload.zip .htaccess _redirects index.html assets
cd ..
```

This creates `website-upload.zip` in the project folder.

> Use `C:\Windows\System32\tar.exe`, not PowerShell's `Compress-Archive`. `Compress-Archive` (PowerShell 5.1) writes folder paths with backslashes, which break when the zip is extracted on the Linux web server.

## 2. Open File Manager

1. Log in to cPanel at **https://gjsgroup.co.in:2083** (or from the hosting account).
2. Open **File Manager** and go into **`public_html`**.
3. Click **Settings** (top right), tick **Show Hidden Files (dotfiles)** and click **Save**, so `.htaccess` is visible.

## 3. Back up the current site (first time only)

1. Click **Select All**, then **Compress**, choose **Zip Archive** and name it `old-site-backup.zip`.
2. Right-click it, choose **Download**, and keep it safe.
3. Delete it from the server afterwards so it is not publicly downloadable.

## 4. Delete the old files

- **First time (replacing the old site):** delete everything in `public_html` **except** `cgi-bin` and `.well-known`. Make sure `index.php`, the old `assets` folder and the old `.htaccess` are gone. If `index.php` stays, the server may keep showing the old home page.
- **Later updates:** delete only `index.html` and the `assets` folder.

## 5. Upload and extract

1. Click **Upload**, then **Select File**, and choose `website-upload.zip`.
2. Wait for **100%**, then go back to `public_html`.
3. Right-click `website-upload.zip`, choose **Extract**, make sure the path is `/public_html`, and click **Extract Files**.
4. `public_html` should now contain `.htaccess`, `_redirects`, `index.html` and the `assets` folder.
5. Delete `website-upload.zip`.

## 6. Check the website

- Open https://gjsgroup.co.in and press **Ctrl + F5** to skip the browser's saved copy.
- Check the slideshows, photos, office addresses and **View on map** links.
- Open https://gjsgroup.co.in/about-us.php. It should jump to the About section.
- Check on a phone too.

## Troubleshooting

| Problem | Fix |
|---|---|
| Old site still shows | Make sure `index.php` is deleted, then press Ctrl + F5. |
| Blank white page | `index.html` and `assets` must be directly inside `public_html`, not in a subfolder. |
| "Not secure" warning | cPanel → **SSL/TLS Status** → **Run AutoSSL**. |
| Photos missing | Re-extract the zip; `assets` must contain the `.jpeg` files. |

## About the files in the zip

| File | Purpose |
|---|---|
| `index.html` | The website page. |
| `assets/` | Code, styles and images. File names change on every build. |
| `.htaccess` | cPanel/Apache settings: forces HTTPS and redirects old pages (for example `about-us.php`) to the matching section. Source: [`public/.htaccess`](public/.htaccess). |
| `_redirects` | Used only by Netlify. Does nothing on cPanel and is safe to leave. Source: [`public/_redirects`](public/_redirects). |

**Do not change the MX records or email settings** in cPanel when updating the website. They keep `@gjsgroup.co.in` email working.
