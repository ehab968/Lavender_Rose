# Lavender Rose — Flowers & Gifts

A mobile-first digital business card built with React, TypeScript, Vite, Tailwind CSS, and Lucide icons. Static files only; no accounts, backend, subscriptions, or paid APIs.

## Run locally

Use Node.js 20.19+ or 22+ and npm.

```sh
npm ci
npm run dev
```

`npm run build` checks TypeScript and creates `dist/`. `npm run preview` serves that production build locally.

## Update business details

Edit `src/config/business.ts` for the logo, copy, social URLs, phone, optional cover, address, maps, reviews, and WhatsApp. The supplied logo is in `public/logo.jpg`.

- The supplied phone is interpreted as an Egyptian mobile number (`+20`). Update `phoneInternational` if necessary.
- WhatsApp stays hidden until you confirm the number is registered. Set `whatsappNumber` to international digits only, for example `201037122777`.
- Location and reviews stay hidden until real URLs are supplied. Add the address and a Google Maps share URL to show directions. Add the business's actual review URL to show the review button.
- Empty optional social links are hidden automatically.
- If renaming the business, also update the static SEO text in `index.html`. Update `.env` with the deployed site URL (without a trailing slash) for the absolute Open Graph logo URL. GitHub Actions supplies the URL automatically.

## Deploy free on GitHub Pages

1. Push these files and `package-lock.json` to the `main` or `master` branch of `ehab968/Lavender_Rose`.
2. In the repository, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Open **Actions → Deploy to GitHub Pages** and run the workflow, or push a new commit to `main` or `master`.
4. When the deployment succeeds, open `https://ehab968.github.io/Lavender_Rose/`.

The workflow builds with `/Lavender_Rose/` as the Vite base path. Logo, favicon and bundled assets work under the repository subpath. For another repository the workflow derives its name automatically. For a root user site or custom domain, change `VITE_BASE_PATH` in the workflow to `/` and `VITE_SITE_URL` to the actual origin.

To verify a subpath build locally in PowerShell:

```powershell
$env:VITE_BASE_PATH='/Lavender_Rose/'
npm run build
npm run preview
```

Open the preview server's `/Lavender_Rose/` path.

## Generate your permanent QR code

After deployment, verify the live URL on a phone, then run:

```sh
npm run qr -- https://ehab968.github.io/Lavender_Rose/
```

The script saves `qr-output/lavender-rose-qr.png` (1600px) and `qr-output/lavender-rose-qr.svg`. It encodes the URL directly, with no tracking, subscription, or expiry. You can change the page without reprinting as long as its URL stays the same. Hosting must remain available.

Print the SVG for sharp results or the PNG at 300 DPI. Use at least 3 × 3 cm, retain the white border, use a matte white background and avoid stretching or placing graphics on the code. Add “Scan to discover Lavender Rose” underneath. Test the actual printed proof with both iOS and Android before making multiple copies.

## Accessibility and performance

Semantic headings, descriptive link labels, keyboard focus rings, a skip link, reduced-motion support, large tap targets, locally served logo, and system fonts. Social links open in new tabs; phone links launch the device dialer. The original provided logo is preserved. No third-party fonts, tracking scripts, or embeds are loaded.
