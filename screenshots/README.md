# Screenshots

Every picture taken of FSM for this site, used or not, so a different one can be swapped in later. The
site doesn't serve this folder; the pictures it uses are copies in `src/assets/`.

- `site/`: framed for the site's text column. Most of the pictures in use come from here.
- `cropped/`: one part of a screen, with FSM at its full width.
- `full-page/`: the whole 1920×1080 screen.
- `modded-planets/`: map previews of planets added by mods, drawn by FSM.
- `earlier/`: pictures from earlier versions of the site.
- `tools/`: the scripts that took them. `seed.mjs` fills a throwaway FSM, `stage.mjs` holds the example
  data, and the `g*.mjs` scripts take the pictures.

All were taken on FSM 2.4.0 in a throwaway install. The servers and worlds are real ones made for the
pictures. These parts are example data put on top: players, hours played, up time, sizes, times of saves,
addresses, and the Big Mod Pack template's mods and updates.

The scripts need Playwright, and these in the environment: `ADMIN_PASSWORD` for the throwaway FSM,
`FSM_DATA_DIR` (its data folder, shown as the default one) and `HIDE_NAME` (a name that must never
appear, such as your username). They refuse to take most pictures if that name or a real address is on
the page. Run them only against a throwaway FSM, because they create and delete servers.
