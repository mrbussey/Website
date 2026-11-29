# MrBussey Consulting website

## Source and build

`src/site/` is the authoritative static website, reconciled from the committed `dist/` in the supplied archive. Edit HTML, CSS, JS and assets there. `dist/` is generated output; do not edit it directly. The former generator inputs under `src/` outside `src/site/` are retained for historical reference only and are not read by the build. The previous build script is retained as `legacy-build.mjs` for reference only; do not execute it.

Node.js 22 or 24 (standard library only):

```powershell
node build.mjs
node preview.mjs
```

Open http://127.0.0.1:4173 or open `dist/index.html` directly. To build into a separate directory, set `$env:SITE_OUTPUT = 'dist-review'`, run `node build.mjs`, then remove the environment variable when finished. The build replaces recognizable existing output directories after staging the complete site; use a dedicated output directory. Do not store unrelated files in it.

The EPAF watermark is controlled by the final rules in `src/site/epaf-reference/assets/reference.css`. Existing print rules are retained. Edit this source and rebuild to change or remove the watermark.

Upload only the contents of `dist/` to your hosting provider. Existing canonical URLs and sitemap use https://www.mrbussey.com; if changing primary hostname, edit those URLs in `src/site/` before rebuilding. See HOSTING.md for the original hosting notes and VALIDATION.md for current limitations.

## Verify files

```powershell
Get-Content .\SHA256SUMS.txt | ForEach-Object {
    $expected, $file = $_ -split '  ', 2
    $actual = (Get-FileHash -LiteralPath $file -Algorithm SHA256 -ErrorAction Stop).Hash
    if ($actual -ne $expected) { throw "Checksum mismatch for $file" }
}
```
