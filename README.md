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
| `js/sex.js` | Turn-by-turn sex: skills, arousal, condoms, choices and their text |
| `js/store.js` | Saves, on the device and in private Claude storage |
| `js/ui.js`, `css/style.css` | Screens |

Run the checks with `node test/run.js`. They cover the generator in every country and play 24 random games, including sex sessions.

## Fixed rules

- Every character is 18 or older. The generator, cheats, sliders and imports can't go below that. Under-18s are only a line in a parent's profile and never join the cast, however much time passes.
- Grown-up sons and daughters who live at home are ordinary adult residents. Relatives are never paired with each other (`isKin()` in `js/gen.js`).
- Intimate scenes play only when `wants()` in `js/sim.js` says yes. Arousal never replaces attraction and trust, cheats don't skip the check, and a no lasts until the next day.
- Touching follows the same rule. You move closer first, and hands only follow if `wants(…, 'touch')` says she's in the mood: high libido, high arousal, and enough attraction and trust.
- Private body details show only after intimacy, or after she has chosen to show you and you looked. Cheat mode doesn't reveal them.
- She sets the limits during sex too. Her answer about a condom stands, and anything she rules out is locked.
- Rent is never traded for sex.
- Personality is generated independently of nationality.

## How sex works

1. She says yes to going to bed, and a short scene from `js/scenes.js` leads in. Or you kiss in private, choose “Take it further”, and she wants to as well.
2. Each turn you choose what to do. Her arousal and yours fill as bars, and skills change how quickly. The condom talk has to come before penetration.
3. From 60 you can hold back, or finish and choose where. At 100 you finish whether you meant to or not. She can finish more than once.
4. The “Afterwards” scene plays, time moves on, and the skills you used go up by one. If she finished, she’s more attracted to you.

You can stop at any point. `sexOptions()` lists what's allowed each turn and `sexAction()` refuses anything else, so new actions have to be added to both. `stealth_remove` (secretly taking the condom off) is still in `sexAction()` from the first draft, but it isn't offered or reachable in the game.

## Moving closer

“Move closer” works in private, in the lift, and in the laundry, gym, garden or rooftop at quiet hours when nobody else is there (`NOOKS` in `js/play.js`). Each woman welcomes it, responds or puts it off in her own way (`CLOSE` in `js/people.js`). Her `voice` there sets how often she speaks rather than showing it physically, from the ice queen at 0.1 to the gossip at 0.9. It also covers flirting, compliments, kissing and sex, and the quietest women chat less too. A plain no is always spoken; putting you off playfully can be a gesture. Outside private places someone can walk in, which makes the building news and raises her partner's suspicion.

## Kinks

Everyone has an exhibitionist and a voyeur score from 0 to 100, rolled around their personality (`KINKS` in `js/people.js`). From 60 up it changes what they do; from 35 they're curious.

- **Exhibitionists** may offer to show you, in private, in a quiet corner or from their window in the evening. You choose to look or look away. The risk of being seen also excites them.
- **Voyeurs** may watch you work out. If one walks in on you, it stays off the building news, and they stay only if the woman you're with likes an audience.
- During sex, “Watch her touch herself” and “Let her watch you” work best with the matching kink.

You find out by seeing it happen, or by asking once they trust you.

## Writing scenes

The scene editor is hidden for now. Set `SCENE_EDITOR` to `true` in `js/ui.js` to bring it back. A scene can be for any woman, one personality, or one character. Put `---` on its own line to start a new page, and use tags such as `{name}`, `{you}` and `{partner}`. They lead into a session or follow it, rather than replacing it. Your scenes are stored with your saves, not in this repository, unless you add them to `js/scenes.js`.
