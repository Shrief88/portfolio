# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

**Read [context/coding-standard.md](context/coding-standard.md) before writing code.** It documents the stack and the coding, styling, and project-layout conventions this repo follows.

Old session logs in `context/sessions/` may be outdated. Don't read or rely on them unless asked.

## Commands

There is no test suite. `npm run build` is the main type-check.

## Architecture

**Content lives in Sanity.** Nearly all copy (hero text, skills, experiences, projects, reviews, social links) is stored in a Sanity dataset and edited in the embedded Studio at `/studio`. Don't hardcode that copy in components. Publishing in Studio fires a Sanity webhook to `/api/revalidate`, which verifies the signature with `SANITY_REVALIDATE_SECRET` and calls `revalidateTag("sanity")`. `scripts/seed-sanity.ts` was the one-off migration from the old `data.json`.

**Resume.** `public/Sherif_Essam_Resume.pdf` is built from `latex/Sherif-Essam-Resume.tex`. Never edit the PDF directly; use the `resume` skill.

**Version note.** `next-sanity` is pinned to v11 because v12+ requires Next 16.

`SecondaryProject.tsx` is currently unused.
