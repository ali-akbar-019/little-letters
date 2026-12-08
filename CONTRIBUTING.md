# Contributing to Little Letters

Thank you for helping. Small, kind improvements are very welcome.

## Getting set up

```bash
npm install
npm run dev
npm test
```

## Good first contributions

- Typos, tone and clarity in letters and dialogue (`src/content/`)
- Accessibility fixes: focus order, labels, contrast, screen-reader wording
- Better transparent versions of the art sprites
- New letters, villagers or places (see below)

## Adding story content

1. Add data in `src/content/` (villager, letter, dialogue, location or collectible).
2. Letters must go to the home place of their recipient, and every unlock condition must refer to a real letter or flag.
3. Run `npm test`. It fails on broken references and checks that the story can be played to the end.

Keep the tone warm and gentle. No time pressure, no punishing mechanics, and nothing that blames the player for missing a day.

## Code guidelines

- TypeScript strict mode. Keep `npm run build` clean.
- Use real buttons and links, visible focus, and text labels. Never rely on colour alone.
- Respect reduced motion. Animations are short and decorative.
- Keep dependencies minimal. Explain any new one in your pull request.
- Anything stored from user input (imports, saves) must be validated. See `src/lib/storage/saveService.ts`.

## Pull requests

- One topic per pull request, with a short description of what changed and why.
- Include tests for logic changes.
- Say how you checked the change, including keyboard and small-screen behaviour for UI work.
- One-line commit messages in the style `feat(scope): what changed`.

## Reporting problems

Open an issue with what you expected, what happened, your browser, and steps to reproduce. If a save will not load, attach the exported file if you can.
