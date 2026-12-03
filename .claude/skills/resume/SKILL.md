---
name: resume
description: Update the resume. Edits latex/Sherif-Essam-Resume.tex, rebuilds the PDF, and verifies the output. Use when the user asks to change, add to, or rebuild the resume or CV.
---

# Resume update

The resume PDF at `public/Sherif_Essam_Resume.pdf` is a build artifact.
Never edit it directly. The source of truth is `latex/Sherif-Essam-Resume.tex`.

## Steps

1. Before changing anything, read `latex/Sherif-Essam-Resume.tex`, and read
   `public/Sherif_Essam_Resume.pdf` with the Read tool. Note the page count and
   layout; the build overwrites the PDF, so this is your only "before" copy.
2. Apply the requested change to the `.tex` only. Keep the existing macros and
   section structure. Escape LaTeX special characters in any new text:
   `& % $ # _ { }` take a backslash, while `~`, `^` and `\` need
   `\textasciitilde{}`, `\textasciicircum{}` and `\textbackslash{}`. An
   unescaped `%` or `~` still builds, but silently drops or changes text.
3. Check XeLaTeX is available with `which xelatex`. If it's missing, stop and
   tell the user. Don't try to install TeX Live.
4. Run `npm run resume`. It runs `latexmk -xelatex -halt-on-error` in `latex/`
   and copies the PDF to `public/`.
5. Verify the build:
   - The command exited 0 (`-halt-on-error` makes LaTeX errors fail it).
   - `public/Sherif_Essam_Resume.pdf` is newer than the `.tex`.
   - `grep "Overfull" latex/Sherif-Essam-Resume.log` shows no new lines that
     run into the margin.
   - Read the new PDF with the Read tool. A successful build doesn't mean it
     looks right, so check that the page count matches step 1, the new text
     appears exactly as intended, and spacing and section breaks look clean.
     Fix problems in your own change and rebuild. For an extra page, follow
     the rule below.
6. Report what changed. Tell the user the `.tex` and the PDF must be committed
   together. Do not commit unless asked.

## Rules

- Don't invent experience, dates, or metrics. If the request needs a fact you
  don't have, ask.
- Change only what the user asked for. Ask before rewording or removing any
  other text, or changing fonts, margins or spacing, even to save a page. The
  resume speaks for the user, so those choices are theirs.
- If the change pushes the resume onto an extra page, leave the rest as it is,
  say that it now runs over, propose specific cuts (old and new wording), and
  wait for the user to choose.
- Content shown on the website (experience, skills) lives in Sanity, not here.
  If the user wants both updated, say that Sanity needs a separate edit in
  Studio.
