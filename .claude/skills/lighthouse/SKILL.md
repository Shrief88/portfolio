---
name: lighthouse
description: Audit the portfolio for performance, accessibility, SEO and best practices with Lighthouse, then fix what fails and re-measure. Use when the user asks to audit, speed up, check accessibility or SEO, or improve Lighthouse scores.
---

# Lighthouse audit

Always audit a production build. `npm run dev` gives misleading scores.

## 1. Measure (baseline)

1. Build and serve in the background: `npm run build && npm run start`
   (http://localhost:3000). If the build fails, stop and report it.
2. Run Lighthouse for mobile and desktop. It is not a project dependency, so
   use `npx`. Chrome is at `/Applications/Google Chrome.app`.

   ```
   npx lighthouse http://localhost:3000 \
     --only-categories=performance,accessibility,best-practices,seo \
     --output=json --output-path=<scratchpad>/lh-mobile.json \
     --chrome-flags="--headless=new"
   npx lighthouse http://localhost:3000 --preset=desktop \
     --only-categories=performance,accessibility,best-practices,seo \
     --output=json --output-path=<scratchpad>/lh-desktop.json \
     --chrome-flags="--headless=new"
   ```

   Write reports to the scratchpad directory, never into the repo.
3. Summarize: four scores per form factor, Core Web Vitals (LCP, CLS, TBT),
   and the top failing audits with the element or file each one points to.

## 2. Look at the page (Playwright MCP, if available)

Lighthouse can't see everything. With the Playwright tools:
- Screenshot at mobile (390px) and desktop (1440px) widths.
- Tab through the page and check focus is visible and the order is sensible
  (navbar, mobile nav, side links, section CTAs).
- Check the console for runtime errors and warnings.
- Scroll through the sections: do the `AnimatedSectionWrapper` fade-ins cause
  layout shift or hide content that never appears?

## 3. Fix, using specialists where available

Map each finding to source (`src/components/sections/`, `src/app/layout.tsx`,
`next.config.ts`), then use the matching helper:
- Performance (images, fonts, bundle, rendering): load the
  `vercel:react-best-practices` skill, or use the `vercel:performance-optimizer`
  agent for a deeper pass.
- SEO (metadata, Open Graph, sitemap, robots, JSON-LD such as a `Person`
  schema): load the `sanity:seo-aeo-best-practices` skill.
- Accessibility: fix contrast, labels, `alt`, heading order and focus directly.
- Content problems (for example an image with no alt text) live in Sanity.
  Don't hardcode copy to work around them. Tell the user what to change in
  Studio, or add a required field in `src/sanity/schemaTypes/` if appropriate.

These helpers are optional. If one isn't available, apply the fix yourself.

## 4. Re-measure

Rebuild, re-run both audits, and report a before and after table of the four
scores per form factor. Say plainly if a score didn't improve or got worse.

## Rules

- Make one category of change at a time so a regression is easy to trace.
- Don't game the audit (hiding content, removing animations just for the
  score) without asking.
- Lighthouse scores vary by a few points between runs. Treat changes under
  about 3 points as noise.
- Optional: for a deployed check, audit a Vercel preview URL with the same
  commands. If it is protected, load `vercel:access-protected-vercel-deployment`.
- Stop the background server when finished. Don't commit unless asked.
