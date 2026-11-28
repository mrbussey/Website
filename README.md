# MrBussey Consulting website

## Open the site

Extract the entire ZIP, then open `dist/index.html` in a browser. Navigation, branding, the portrait, and the CV work from the extracted folder. Email and phone links use your device's apps. LinkedIn and meeting booking use the live external services.

## What's included

- `dist/` contains the ready-to-host website.
- `src/content.json` holds the experience, data platform, and pillar detail copy. `build.mjs` holds the page layouts and remaining copy. `src/styles.css` controls the design. `src/assets/` holds the public brand assets and CV.
- `HOSTING.md` compares hosts and documents the GoDaddy cutover.
- `SOURCE-NOTES.md` records what was migrated.
- `SHA256SUMS.txt` lists the SHA-256 of every package file except itself.

The site is static HTML and CSS. The build uses Node.js 24 LTS and its standard library. The browser needs no framework, server runtime, or downloaded web fonts.

The Projects page links to the bundled EPAF Technical Reference. You can also open `dist/epaf-reference/index.html` directly. Its original source files are in `src/epaf-reference/`. The build integrates those pages with the main site, using `src/reference-theme.css` for documentation layouts. The logo on every reference page links to the main homepage.

## Verify the download

In PowerShell, compare the output of this command with the separate `.sha256` file delivered alongside the ZIP.

```powershell
(Get-FileHash .\mrbussey-website-v6.zip -Algorithm SHA256).Hash
```

Then open PowerShell in the extracted folder and verify each listed file.

```powershell
Get-Content .\SHA256SUMS.txt | ForEach-Object {
    $expected, $file = $_ -split '  ', 2
    $actual = (Get-FileHash -LiteralPath $file -Algorithm SHA256 -ErrorAction Stop).Hash
    if ($actual -ne $expected) { throw "Checksum mismatch for $file" }
}
'All listed files match.'
```

## Rebuild and preview over HTTP

From the extracted folder, use Node.js 24 LTS. No package installation is required.

```powershell
node build.mjs
node preview.mjs
```

Open `http://127.0.0.1:4173` and check the homepage, navigation, both project links, a pillar, contact choices, and the CV. Resize to a phone width and tab through the navigation. Press Ctrl+C to stop the preview. If you remove assets or pages from the source, rebuild into a fresh directory using `SITE_OUTPUT` and use that directory as the new publish folder after review.

To publish later, upload just the contents of `dist/` at the root of the chosen host. The package uses `https://www.mrbussey.com` in canonical URLs and the sitemap. If you choose a different primary hostname, update the `origin` constant in `build.mjs` and rebuild.

