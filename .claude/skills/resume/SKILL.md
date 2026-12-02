---
name: resume
description: Update the resume. Edits latex/Sherif-Essam-Resume.tex, rebuilds the PDF, and verifies the output. Use when the user asks to change, add to, or rebuild the resume or CV.
---

# Resume update

The resume PDF at `public/Sherif_Essam_Resume.pdf` is a build artifact.
Never edit it directly. The source of truth is `latex/Sherif-Essam-Resume.tex`.

## Steps

1. Read `latex/Sherif-Essam-Resume.tex` before changing anything.
2. Apply the requested change to the `.tex` only. Keep the existing macros and
   section structure. Escape LaTeX special characters (`& % $ # _ { }`) in any
   new text.
3. Check XeLaTeX is available with `which xelatex`. If it's missing, stop and
   tell the user. Don't try to install TeX Live.
4. Run `npm run resume`. It runs `latexmk -xelatex -halt-on-error` in `latex/`
   and copies the PDF to `public/`.
5. Verify the build:
   - The command exited 0 (`-halt-on-error` makes LaTeX errors fail it).
   - The page count is still what it was before the change. Check with
     `grep "Output written" latex/Sherif-Essam-Resume.log`, which prints
     `(N pages, ...)`.
   - `public/Sherif_Essam_Resume.pdf` is newer than the `.tex`.
6. Report what changed. Tell the user the `.tex` and the PDF must be committed
   together. Do not commit unless asked.

## Rules

- Don't invent experience, dates, or metrics. If the request needs a fact you
  don't have, ask.
- If the change pushes the resume onto an extra page, tighten wording first.
  Don't shrink fonts or margins without asking.
- Content shown on the website (experience, skills) lives in Sanity, not here.
  If the user wants both updated, say that Sanity needs a separate edit in
  Studio.
