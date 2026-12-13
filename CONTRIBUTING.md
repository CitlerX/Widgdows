# Contributing to Widgdows

Widgdows is open source (MIT) and help is very welcome.

- **New widget type:** add an entry to `TYPES` in `renderer.js` (and a name in `locales/*.json` under `t.<name>`).
- **New language:** copy `locales/en.json` to e.g. `locales/fr.json`, translate it and set `_name` and `_locale`. Missing texts fall back to English.
- **Share widgets:** publish them from the app (Gallery tab). See `gallery-template/README.md` for the setup.
- **Bugs:** open an issue with your Windows version, what you did and what happened (the Help tab shows status).

Run locally: `npm install` and `npm start`. Build the installer (Windows): `npm run dist`.
