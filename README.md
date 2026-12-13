<p align="center"><img src="assets/icon.png" width="128" alt="Widgdows logo"></p>

# Widgdows

**Widgdows** = widgets + Windows. An open source (MIT) desktop app for Windows that gives you a macOS-style **notch**, a **dock** that replaces the taskbar, a wide **start menu** with app folders, and a desktop full of **widgets** in frosted glass, all designed and edited in one app.

## Install
Download `Widgdows-Windows.zip`, unzip it and double-click **`Install.cmd`**. It installs Widgdows in your user folder, adds shortcuts to the desktop and Start menu, and starts the app. No zip juggling or commands needed after that.
Windows may say "Windows protected your PC" because the app is not signed: click **More info**, then **Run anyway**.

## Open the editor
Widgdows is a normal app with a **window, and the window is the editor**: a live preview of your screen on the left (drag, resize and rotate widgets) and tabs on the right. Your desktop updates instantly.
Open it by starting **Widgdows** from the Start menu or desktop (also when it is already running), by clicking the **tray icon**, or with **Ctrl+Alt+E**. Closing the window keeps everything running; **Quit** is in the window and the tray menu.

## Add widgets: the widget gallery
Click **+ Add widget** at the top. The **widget gallery** shows every widget as a big **live preview**, sorted into Featured, Clocks, System, Music, Photos, More and My widgets, with search. Click a widget to add it; the gallery stays open so you can add more.
**New widgets automatically match your layout:** they get the same colors, glass, corners and font as your other widgets, the size of your grid, and are placed in a free spot next to them. You can turn this off under Settings.

## Widgets
Digital and analog clock (optionally with the date), countdown, battery, processor, memory, now playing, **record player** (spins while music plays), **music player** (cover, timeline, controls), **photos** (your own pictures, built-in pictures or a **slideshow from a folder**, with fit, filters and a caption), text, **app shortcuts**, dynamic island, dock, and **custom HTML widgets** with live variables.
Every widget can have its own shape, angle, colors, gradient, **frosted glass**, border, font and text size. Select several with Shift and **combine them into one widget**.

### Frosted glass
Glass widgets show a blurred copy of your background. Under **Colors → Frosted glass** choose the Windows wallpaper, a **snapshot of your screen** (use this with Wallpaper Engine) or any picture.

### Mosaic layout
On first start pick **Mosaic (glass tiles)** for a ready-made layout of glass tiles: record player, clocks, battery card, photos, app shortcuts, countdown and a dock.

## Notch (like macOS)
A black notch sits on the top edge of the screen, **on top of all apps**, and hides itself. Touch the top of the screen in the middle and it unfolds with music (cover, timeline, controls), a week strip and status icons. The **Tray** tab holds shortcuts and files you drop on it. Size, position, mode and content are set under the **Notch** tab.

## Dock and taskbar
- **Taskbar → Remove the Windows taskbar completely** hides the old taskbar on all screens (it comes back when Widgdows closes).
- The **dock** sits on top of apps, shows all open apps with a dot, a start button, album cover and mini widgets, and **grows and shrinks with the number of open apps**.
- **Replace with Widgdows dock** does both with one click.

## Start menu (Windows key)
The Windows key opens Widgdows' own wide, frosted start menu: your apps in **folders** (Pinned plus one folder per Start menu folder, which you can change under **Start menu**), a list view, search, and buttons for File Explorer, Downloads, Settings and Power.
It works through a small helper script (`winkey.ps1`) that only listens for the Windows key on its own; it does not log other keys, and Win+E, Win+D etc. work as usual. **Ctrl+Alt+Space** is a fallback. Antivirus software may react to a keyboard hook; the feature can be turned off.

## More
- **Presets:** style presets, saving your own widgets, import/export.
- **Colors:** theme colors from your wallpaper, the screen or Windows' accent color.
- **Gallery:** share and download widgets inside the app (needs a one-time GitHub setup, see `gallery-template/README.md`).
- **Help:** shows what is working and how to fix things, with commands you can copy.
- **Settings:** language (English by default), time format, start with Windows, matching new widgets.
- Multiple screens: each screen has its own layout.

## Build it yourself
`npm install`, then `npm start`. To build the MSI installer on Windows: `npm run dist`, or push a tag (`git tag v1.0.0 && git push --tags`) and `.github/workflows/build.yml` builds it on GitHub. The `docs/` folder is a small download page for GitHub Pages.

## Known limitations
- Frosted glass shows a snapshot, not a live view of an animated wallpaper.
- Running apps are shown as one icon per program. The system tray and notification center can't be replaced.
- The notch is not shown in the editor preview (it is its own window).
- Taskbar effects, the Windows key and album covers use Windows features that may behave differently between Windows versions.

License: MIT. Contributions welcome, see `CONTRIBUTING.md`.
