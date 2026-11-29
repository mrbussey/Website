# Validation

- Existing build: failed in isolated output on Node 22.16.0 at the EPAF index HTML parser.
- Revised build: passed with default dist and independent SITE_OUTPUT; recursive byte comparison with src/site and between both builds passed.
- All original output paths preserved. Only EPAF reference.css and reference.js differ from the supplied dist; HTML and other assets are byte-identical.
- All local HTML href/src file targets and all EPAF JavaScript navigation entry paths exist. JavaScript syntax check passed.
- Browser testing attempted using Chromium with both file and localhost HTTP URLs; environment policy returned ERR_BLOCKED_BY_ADMINISTRATOR. Visual appearance, print/PDF rendering, calculator behavior and cross-browser behavior are not verified. Verify watermark visibility on desktop/mobile and on each printed page locally; opaque blocks may cover a background watermark. Print CSS uses fixed generated text, not a background image, but browser pagination behavior can vary.
- No remote repository or live website changes made. Hosting notes and external URLs were not revalidated.
