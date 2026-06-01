# Deployment & CI/CD

This repo deploys to **Vercel** via **GitHub Actions** — no manual deploys.

| Trigger | Workflow | Result |
| --- | --- | --- |
| Every push & PR | `.github/workflows/ci.yml` | Type-checks + builds (quality gate) |
| Pull request | `.github/workflows/vercel-preview.yml` | Unique **preview** URL |
| Push to `main` | `.github/workflows/vercel-production.yml` | **Production** deploy |

The Actions are the *only* deploy path: `vercel.json` sets
`git.deploymentEnabled: false` so Vercel's own Git auto-deploy can't run a
second, duplicate deployment.

## One-time setup

### 1. Push this repo to GitHub
```bash
git remote add origin git@github.com:<you>/<repo>.git
git push -u origin main
```

### 2. Create the Vercel project & grab its IDs
Install the CLI and link the project (run from the repo root):
```bash
npm i -g vercel
vercel link        # creates .vercel/project.json (git-ignored)
```
`.vercel/project.json` now contains your **`orgId`** and **`projectId`**.

Create a token at **https://vercel.com/account/tokens**.

### 3. Add the three GitHub Actions secrets
Via the GitHub UI (Settings → Secrets and variables → Actions) **or** the CLI:
```bash
gh secret set VERCEL_TOKEN       # paste the token from step 2
gh secret set VERCEL_ORG_ID      # "orgId" from .vercel/project.json
gh secret set VERCEL_PROJECT_ID  # "projectId" from .vercel/project.json
```

### 4. Set your production domain
Edit `lib/site.ts` → `SITE_URL` to your real domain (drives `metadataBase`,
canonical URLs, the Open Graph image URL, the sitemap, and robots).

## After that

- Open a PR → a preview is deployed and linked in the workflow summary.
- Merge to `main` → production deploys automatically.

## Alternative: Vercel's native Git integration

If you'd rather not manage tokens, you can instead import the repo at
**vercel.com/new** and let Vercel build on every push — then delete the two
`vercel-*.yml` workflows and set `git.deploymentEnabled` back to `true` (or
remove that key) in `vercel.json`. Keep `ci.yml` as your test gate.
