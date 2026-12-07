# Marchin Games routing

- Store **Marketing URL** → `/games/` in Japanese; `/games/en/` in English.
- Store **Support URL** → `/support/` for the shared entry. English is one click away at `/support/en/`.
- Store **Privacy Policy URL** and each app's policy control → the exact app policy URL, not the studio root. Add `#en` when a direct English view is needed.
- Human site map: `/sitemap/` and `/sitemap/en/`. List released apps only. Machine sitemap: `/sitemap.xml` advertised in `/robots.txt`.
- Old store root `/` provides direct links without auto-redirecting. Existing `/dinoguide/` and `/crushtown/` help articles and all policy URLs remain available.
- Insect draft policies are kept at their existing URLs but not featured in the public sitemap before release. Add the published app to both locale pages of the site and its support page when ready.
- Verify every App Store support and privacy URL before a release. Keep `/app-ads.txt` unchanged.
