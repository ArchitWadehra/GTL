# Desktop (Windows) version

An Electron window around the built game. `main.js` opens the window; `server.js` serves the
game to this computer only (127.0.0.1, port 47823, so saves persist between launches).

To build the Windows folder by hand:

1. `npm run build` (makes `dist/`, including your photos, songs and credits clips)
2. Download `electron-vX.Y.Z-win32-x64.zip` from the Electron releases page and unzip it
3. Rename `electron.exe` to `Grand Theft Love.exe` and delete `resources/default_app.asar`
4. Make `resources/app/` with `main.js`, `server.js`, `package.json` from this folder,
   and copy `dist/` into it as `resources/app/game/`
5. Zip the whole folder
