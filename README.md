# Little Letters

*Small letters. Big little stories.*

A cozy, offline-first web game about running a tiny village post office. Read letters, carry them to the right door, and slowly discover how the villagers' lives are tied together. There is no clock, no score and no penalty for leaving.

## Features

- An illustrated village map with keyboard-accessible hotspots and a matching list of places
- A post office desk: read letters, take them, deliver them to the right person at the right place, with a quiet marker when a letter is waiting
- Five villagers with their own profiles and conversations that change as the story moves
- Eight letters in two connected story arcs, each with a reply and a keepsake
- A story journal (stories, characters, archive of delivered letters)
- A collection shelf: eight keepsakes, plus a postage stamp for each villager you deliver to. Up to three keepsakes can be displayed on the post office shelf
- Automatic local saving, plus export, import and reset
- Reduced-motion support and an optional ambient sound toggle (off by default)
- Responsive layout (top bar on desktop, bottom bar on phones)

## Screenshots

| Title | Village |
| --- | --- |
| ![Title screen](docs/screenshots/title.jpg) | ![Village map](docs/screenshots/village.jpg) |

| Post office | Keepsakes |
| --- | --- |
| ![Post office letter desk](docs/screenshots/post-office.jpg) | ![Keepsake shelf](docs/screenshots/keepsakes.jpg) |

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open the address Vite prints. The game saves automatically in your browser's local storage.

## Development

```bash
npm run dev        # start the dev server (also logs broken story references)
npm test           # run the unit tests with Vitest
npm run build      # type-check and build to dist/
npm run preview    # serve the production build
```

The build uses relative paths and hash-based routing, so `dist/` can be hosted from any static host or sub-folder.

## Project structure

```
public/assets/         processed illustrations (WebP) and manifest.json
src/app/               app shell, routes, navigation
src/pages/             one component per screen
src/features/          village, letters, dialogue, journal, keepsakes, save
src/content/           villagers, letters, dialogue, stories, locations, collectibles
src/lib/               game store, unlock rules, delivery rules, save service, settings, ambient audio
src/styles/            design tokens and global styles
tests/                 Vitest tests
tools_prep_assets.py   re-runs the art slicing and cleanup from the original sheets
```

Story content lives in `src/content/` as plain data. `npm test` checks that every letter, flag, reward and dialogue condition points at something that exists, and plays the whole story through.

## Asset credits

- **Code:** MIT, see `LICENSE`.
- **Illustrations:** supplied with the project specification by the project author. The licence and attribution for the art have not been confirmed yet, so confirm them before publishing the repository publicly.
- **Fonts:** [Fraunces](https://github.com/undercasetype/Fraunces) and [Nunito Sans](https://github.com/googlefonts/nunito), both under the SIL Open Font License 1.1, bundled via Fontsource.
- **Audio:** none. Ambient sound is synthesized in the browser with the Web Audio API.
- **Story text:** written for this project and covered by the project's licence unless stated otherwise.

## Known limitations

- The source illustration sheets had a fake checkerboard baked in instead of real transparency. Sprites were cleaned automatically, and a few (mainly the marble and shell) keep a faint grey fringe. Regenerating them with true transparency would fix that.
- Stamps are drawn in code from the villager portraits, not from dedicated stamp illustrations.
- Ambient sound has not been tuned by ear.
- English only. Urdu and Roman Urdu are planned but not started.

## Contributing

See `CONTRIBUTING.md`. Everyone taking part is expected to follow `CODE_OF_CONDUCT.md`.

## License

MIT for the code. See "Asset credits" for everything else.
