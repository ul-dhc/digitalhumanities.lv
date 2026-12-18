# GitHub authentication for digitalhumanities.lv

`worker.mjs` is an unmodified copy of the official MIT-licensed Sveltia CMS
Authenticator, commit `9b51c2d61a35fac2e432cda4414ea4d9159f06ea`:
https://github.com/sveltia/sveltia-cms-auth

Deploy the actual authenticator directly with Wrangler; no placeholder Worker or
new GitHub repository is needed. The existing Tradition Archives authenticator
and its credentials remain separate.

## Deployment status · 2026-12-18

The authenticator is deployed at:
https://digitalhumanities-cms-auth.odd-band-83ae.workers.dev

- Allowed origin hostname: `digitalhumanities.lv`.
- GitHub App: https://github.com/apps/sveltia-cms-digitalhumanities-lv
- App owner: `sanitareins`; App ID: `6283857`.
- Installed only on `ul-dhc/digitalhumanities.lv` (installation `194492422`).
- Contents and Pull requests: read/write; Metadata: read-only; Workflows: no access.
- Callback: `https://digitalhumanities-cms-auth.odd-band-83ae.workers.dev/callback`.
- Public Client ID is recorded in `wrangler.toml`.
- The account owner entered `GITHUB_CLIENT_SECRET` directly into Cloudflare as
  an encrypted production secret. Its value is not held in this repository.
- A real login from the published `/admin/` remains to be verified after deployment.

For future code/configuration updates, run `pnpm dlx wrangler@4.171.1 deploy`
from this directory. Keep the existing Cloudflare encrypted secret. To rotate it,
the account owner creates a new GitHub Client Secret and enters it directly into
Cloudflare; never commit it or paste it in chat. No GitHub App private key is
needed for this user OAuth flow.

Editors use their own GitHub accounts and need write access to the site repository.
The GitHub App cannot give them more access than their own repository permissions.
For enforced approval, configure branch protection/rulesets on `main` and require
the `content-check` check and a reviewer. Merely choosing the editorial workflow
in the CMS does not enforce separate author and publisher permissions.

Official setup instructions:
https://github.com/sveltia/sveltia-cms-auth#how-to-use-it
