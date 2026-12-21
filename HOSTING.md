# Gerov Games

The homepage features Ocean Outlaws. Its original 3D demo stays at /ocean-outlaws/. The game itself is hosted separately at https://oceanoutlaws.gerov.dev/.

## Publish

Use a clean checkout of main. Run `sh publish.sh` and check the generated dist directory. The publish list excludes deployment notes, Git metadata and CNAME. Use the Gerov Games Cloudflare Pages project with the main production branch.

```sh
npx wrangler pages deploy dist --project-name=gerovgames --branch=main
```

This Pages project uses direct uploads. A push to GitHub alone updates the legacy GitHub Pages fallback. The production alias is https://gerovgames.pages.dev/. Verify the public domain serves the same files after every upload. Check the home page at phone and desktop sizes and test the play link, trailer, guide, support and privacy. The www redirect in _redirects preserves the path and query.

## Recovery

Roll back to an earlier verified Pages deployment in Cloudflare if available. The original source is preserved in commit bbf1af6. The GitHub Pages CNAME and original game demo resources are retained for continuity. Keep unrelated DNS and any future email records in place.
