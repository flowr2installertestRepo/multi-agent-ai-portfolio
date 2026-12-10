# Agent Workshop — Portfolio V2

English, responsive, dependency-free static production site. The public workshop remains on Render; this portfolio does not run agents or call its API. The architecture diagram is interactive and the technical details are collapsible.

## Local preview

Node.js 20+ (22 recommended):

```sh
node scripts/build.mjs
python -m http.server 8080 --directory dist
```

Open http://localhost:8080. Alternatively `npm ci && npm run dev` for Vite development (the production build does not need Vite). `npm run build` also uses the dependency-free builder.

## Replace V1 and keep the existing Vercel URL

Use the existing portfolio Git repository and existing Vercel project. Do not create a new Vercel project. Save V1 in Git history or tag it first.

1. In your existing local repository, create `feat/portfolio-v2` from the production branch.
2. Copy the contents of this archive into the repository root, including `.gitignore`. Do not replace `.git`. Remove the obsolete `public/reports/` and `public/screenshots/` directories from the working tree; they are not needed in V2. Retain any unrelated project settings you manage separately.
3. Run `node scripts/build.mjs` and preview locally.
4. Commit and push the branch; review the Vercel preview deployment if enabled.
5. Merge into the existing Vercel production branch (often `main`). The existing production domain/alias remains attached to the same Vercel project.

Configuration (unchanged from V1):
- Framework preset: Other
- Build command: `node scripts/build.mjs`
- Output directory: `dist`
- Install command: `echo No dependencies required`
- Root directory: repository root (or retain existing root if monorepo)
- No environment variables or secrets required.

Demo URL: https://multi-agent-workshop-demo.onrender.com/ (external tab, not iframe). Vercel project access and actual deployment have not been verified. Check the production URL and demo availability after deployment. Rollback: redeploy the previous production deployment from the existing Vercel project, or revert the merge.

## Scope

Source basis: supplied portfolio archive and workshop archive (feat-add-isolation-session-demo). Public demo uses real orchestration, simulated tickets and agent responses. Private real mode supports actual integrations and host verification; no claim that every real-mode scenario was independently tested. Public SQLite is ephemeral, worker is sequential, quotas are not distributed. Human checkpoint resume is not arbitrary crash recovery. IT incident and data pipeline use cases are proposed adaptations, not delivered features.

No original screenshots, reports, workshop source, credentials, personal contact links or runtime data are included. Add verified contact links in `index.html` if desired.

## Validation performed during generation

Static build completed. Chromium rendering and interaction checks passed at 1440, 390 and 320 px widths using built HTML/CSS/JS loaded inline because browser navigation was blocked by the environment. Checks covered overflow, architecture buttons, expandable details, anchors, demo link targets and JavaScript errors. External Render availability and actual Vercel deployment were not tested.
