# Reconciliation changes

- Adopted the supplied committed dist tree as canonical static source under src/site. This intentionally replaces the fragile HTML-generation pipeline rather than reconstructing templates from manually edited output. Original inputs and script retained for reference only.
- Preserved all committed output paths, including the three additional favicon assets. Did not restore the absent illustrative-pricing page.
- Removed the stale illustrative-pricing entry from the EPAF JavaScript navigation/search index, since the corresponding published page is absent.
- Added screen and print DRAFT watermark rules to the EPAF-specific stylesheet, retaining the existing print rules.
- Replaced build.mjs with a dependency-free staged static build that does not read dist as input and replaces previous output to prevent stale pages.
- Updated README and regenerated checksums.
