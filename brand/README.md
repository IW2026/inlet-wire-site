# brand/

Inlet Wire's brand source files. Owned by Inlet Wire.

- `tokens.json`: colours, fonts, logo files, standard output sizes. Read this first.
- `fonts/`: Montserrat (Black, ExtraBold, Bold) and Inter (Regular, Medium, SemiBold, Bold), static TTFs. Both are under the SIL Open Font License (`OFL-*.txt`), which allows bundling them here. Scripts and graphics templates load fonts from this folder, never from system fonts, so output looks the same on every machine.
- `logo/`: logo masters. `logo.svg` is the vector master. PNGs are the same files served from `public/`.

Rules for using all of this are in `docs/brand.md`. The website loads fonts from Google Fonts and mirrors the colour tokens in `src/styles/global.css`.
