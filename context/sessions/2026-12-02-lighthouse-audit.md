# Lighthouse audit and agentic browsing

**Date:** 2026-12-02

## Goal
Run the `/lighthouse` audit on a production build, fix what fails, and add the Agentic Browsing checks (including `llms.txt`) that PageSpeed Insights now reports.

## What changed
- [src/components/SocialMedia.tsx](../../src/components/SocialMedia.tsx): `aria-label` on the icon-only social links.
- [src/components/MobileNav.tsx](../../src/components/MobileNav.tsx): `aria-label="Open menu"` on the menu trigger.
- [src/components/MainProject.tsx](../../src/components/MainProject.tsx): `aria-label` on the live-site icon link. The image is only wrapped in `<a>` when `liveUrl` exists (Lighthouse flagged an `<a>` with no `href`). Added `sizes="(min-width: 1024px) 600px, 100vw"`.
- [src/app/page.tsx](../../src/app/page.tsx): `generateMetadata` builds the title, description and Open Graph tags from the Sanity hero. [src/app/layout.tsx](../../src/app/layout.tsx): removed the placeholder description.
- [src/app/icon.tsx](../../src/app/icon.tsx): new generated 32px "S" icon in navy and teal, which fixes the `/favicon.ico` 404.
- [src/components/sections/Hero.tsx](../../src/components/sections/Hero.tsx): moved from Framer Motion to a CSS `animate-fade-up` with the same delays. It is now a Server Component and respects reduced motion. The keyframe is in [src/app/globals.css](../../src/app/globals.css).
- [src/app/llms.txt/route.ts](../../src/app/llms.txt/route.ts): new static route that generates `/llms.txt` from Sanity content and is revalidated by the `sanity` tag.
- Deleted `src/hooks/useBreakPoint.ts`, which nothing uses any more. Updated the example in [context/coding-standard.md](../coding-standard.md).
- Committed as `c9a2312` on `main` (not pushed).

## Results

| | Mobile before | Mobile after | Desktop before | Desktop after |
|---|---|---|---|---|
| Performance | 92 | 94 | 100 | 100 |
| Accessibility | 91 | 100 | 96 | 100 |
| Best practices | 96 | 100 | 96 | 100 |
| SEO | 91 | 100 | 91 | 100 |
| Agentic browsing | not run | 100 | not run | 2/2 before llms.txt; not re-run after |

## Decisions
- **Hero animation in CSS (option 2):** the hero description is the mobile LCP. With Framer Motion it waited for hydration. The text now appears at 0.78s instead of 2.05s without throttling. The simulated mobile LCP (Lantern) stays at about 3.1s because JS requests that start before the text appears are still counted, so the score stayed at 94. The change was kept because real users benefit, and field data should show it.
- **Metadata and `llms.txt` come from Sanity**, so the copy stays editable in Studio rather than hardcoded.
- **The Lighthouse 13.6 `agentic-browsing` category** must be requested explicitly in `--only-categories`. The WebMCP and ARD checks are not applicable to this site.
- **Left alone:** render-blocking CSS, about 12 KiB of legacy polyfills and about 48 KiB of unused JS in shared chunks. These are framework-level and not worth tuning at these scores.

## Follow-ups
- Fix content in Studio: the Sila Mobile App description has a double period and "Supabasa" instead of "Supabase", and its App Store URL has a mojibake slug. The freelance entry reads "Freelance Developer at Freelance". "mantine" is lowercase in the skills list.
- Consider updating the `/lighthouse` skill to include `agentic-browsing` in `--only-categories`.
- Push `c9a2312` and check PageSpeed Insights on the deployed site.
