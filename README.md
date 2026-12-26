# Duckfall

A text-only, single-player life sim for adults, set in a ten-storey apartment building. It is a plain web page with no build step: open `index.html` in a browser, or serve the folder.

## Where things are

| File | What it holds |
| --- | --- |
| `js/names.js` | Name pools and countries (who lives there, currency, rent) |
| `js/people.js` | The 20 women's and 11 men's personalities, their lines and the topics |
| `js/gen.js` | Setup options, body sliders, preferences, and the generator for the building |
| `js/sim.js` | Routines, meters, suspicion, rent and the passing of time |
| `js/play.js` | Everything the player can do |
| `js/scenes.js` | Scene slots and their default text |
| `js/store.js` | Saves, on the device and in private Claude storage |
| `js/ui.js`, `css/style.css` | Screens |

Run the checks with `node test/run.js`. They cover the generator in every country and play 24 random games.

## Fixed rules

- Every character is 18 or older. The generator, cheats, sliders and imports can't go below that. Under-18s are only a line in a parent's profile and never join the cast, however much time passes.
- Grown-up sons and daughters who live at home are ordinary adult residents. Relatives are never paired with each other (`isKin()` in `js/gen.js`).
- Intimate scenes play only when `wants()` in `js/sim.js` says yes. Arousal never replaces attraction and trust, cheats don't skip the check, and a no lasts until the next day.
- Rent is never traded for sex.
- Personality is generated independently of nationality.

## Writing scenes

The scene editor is hidden for now. Set `SCENE_EDITOR` to `true` in `js/ui.js` to bring it back. A scene can be for any woman, one personality, or one character. Put `---` on its own line to start a new page, and use tags such as `{name}`, `{you}` and `{partner}`. Your scenes are stored with your saves, not in this repository, unless you add them to `js/scenes.js`.
