# Gerov Games

The homepage features Ocean Outlaws first and Wreckmates at /#wreckmates. Wreckmates runs at https://wreckmates.gerov.dev/. The csarcade panel uses its live social image and links to the cabinet and Ticket Park. Keep lesson releases independent. Test both gameplay dialogs, both Play links and the game-specific support and privacy links. Its original 3D demo stays at /ocean-outlaws/. The game itself is hosted separately at https://oceanoutlaws.gerov.dev/.

## Publish

Use a clean checkout of main. Run `sh publish.sh` and check the generated dist directory. The publish list excludes deployment notes, Git metadata and CNAME. Use the Gerov Games Cloudflare Pages project with the main production branch.

```sh
npx wrangler pages deploy dist --project-name=gerovgames --branch=main
```

This Pages project uses direct uploads. A push to GitHub alone updates the legacy GitHub Pages fallback. The production alias is https://gerovgames.pages.dev/. Verify the public domain serves the same files after every upload. Check the home page at phone and desktop sizes and test the play link, trailer, guide, support and privacy. Both gerovgames.com and www.gerovgames.com are attached to the Pages project. Cloudflare’s zone-level Redirect Rule “Gerov Games · www to primary domain” sends https://www.gerovgames.com/* to https://gerovgames.com/${1} with HTTP 301 and Preserve query string enabled. The Pages redirect file alone did not redirect existing assets, so keep the zone rule in place. Check a deep link such as https://www.gerovgames.com/ocean-outlaws/?run=12&beat=6500 after a domain change.

## Migration checks

On 21 December 2026 both custom domains showed Active and SSL enabled. The web files matched the release on both Cloudflare IPv4 addresses. Registration stays with Namecheap. Its previous DNS dashboard showed no forwarding aliases or catch-all. The five default MX records and the SPF record were imported. Set up email separately if mail is needed later.

## Recovery

Roll back to an earlier verified Pages deployment in Cloudflare if available. The original source is preserved in commit bbf1af6. The GitHub Pages CNAME and original game demo resources are retained for continuity. Keep unrelated DNS and any future email records in place.
