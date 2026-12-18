# GitHub authentication for digitalhumanities.lv

`worker.mjs` is an unmodified copy of the official MIT-licensed Sveltia CMS
Authenticator, commit `9b51c2d61a35fac2e432cda4414ea4d9159f06ea`:
https://github.com/sveltia/sveltia-cms-auth

Deploy the actual authenticator directly with Wrangler; no placeholder Worker or
new GitHub repository is needed. The existing Tradition Archives authenticator
and its credentials remain separate.

1. Authenticate Wrangler with the site's Cloudflare account.
2. From this directory, run `wrangler deploy` (tested version: 4.171.1).
3. Register a GitHub App for this site, with callback
   `https://digitalhumanities-cms-auth.odd-band-83ae.workers.dev/callback`.
   Keep token expiration enabled and webhooks disabled. Grant Contents and Pull
   requests read/write, Metadata read-only, and no Workflows permissions.
4. Install the App only on `ul-dhc/digitalhumanities.lv`.
5. Add its public Client ID as `GITHUB_CLIENT_ID` in `wrangler.toml`, then redeploy.
   The account owner creates the Client Secret and enters it directly into the
   Cloudflare encrypted secret `GITHUB_CLIENT_SECRET`; do not commit it or paste
   it in chat.
6. Confirm `ALLOWED_DOMAINS=digitalhumanities.lv`, then test sign-in at `/admin/`.

The Worker URL in `public/admin/config.yml` must match the deployed service.
An initial deployment without GitHub credentials cannot complete authentication.
Do not announce sign-in as working until a real GitHub login is verified.

Editors use their own GitHub accounts and need write access to the site repository.
The GitHub App cannot give them more access than their own repository permissions.
For enforced approval, configure branch protection/rulesets on `main` and require
the `content-check` check and a reviewer. Merely choosing the editorial workflow
in the CMS does not enforce separate author and publisher permissions.

Official setup instructions:
https://github.com/sveltia/sveltia-cms-auth#how-to-use-it
