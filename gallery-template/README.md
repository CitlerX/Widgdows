# Widgdows gallery

This repository is the "server" for the Widgdows widget gallery. No server of your own is needed: GitHub stores the widgets and reviews uploads.

## Setup (once, about 5 minutes)
1. Create a **public** GitHub repository, e.g. `widgdows-gallery`, and put the contents of this folder in it.
2. Go to *Settings → Developer settings → OAuth Apps → New OAuth App*. Enter a name and any URL, and **turn on "Enable Device Flow"**. Copy the **Client ID** (no secret is needed).
3. Create the label `approved` in the repository (*Issues → Labels*).
4. Put `owner`, `repo` and `clientId` in `gallery.json` in the Widgdows app and build a new installer. A user can also put a `gallery.json` in `%APPDATA%\Widgdows`.

## How it works
- **Download:** the app reads `index.json` and `widgets/<id>.json` straight from the repository.
- **Upload:** the user signs in to GitHub from the app with a code. The app opens an issue titled `[widget] …` with the widget as JSON.
- **Review:** you look at the issue. Add the `approved` label and `publish.yml` runs: it checks the widget (no scripts, no app paths), adds it to `widgets/` and `index.json` and closes the issue. Without your label nothing happens.
