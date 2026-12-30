# Duckfall

A mostly text, single-player life sim for adults, set in a ten-storey apartment building. It is a plain web page with no build step: open `index.html` in a browser, or serve the folder.

## Where things are

| File | What it holds |
| --- | --- |
| `js/names.js` | Name pools and countries (who lives there, currency, rent) |
| `js/people.js` | The 8 women's and 11 men's personalities, their lines and the topics |
| `js/gen.js` | Setup options, body sliders, preferences, and the generator for the building |
| `js/sim.js` | Routines, meters, suspicion, rent and the passing of time |
| `js/social.js` | Life without you: friendships, couples, affairs, moves, and how many people everyone has slept with |
| `js/us.js` | Being together: sex friend, girlfriend, fiancée, wife, and women who come on to you |
| `js/nose.js` | Under his nose: touching a woman while her partner is right there |
| `js/play.js` | Everything the player can do |
| `js/scenes.js` | Scene slots and their default text |
| `js/clothes.js` | Outfits, how revealing they are, and what they leave within reach |
| `js/heat.js` | How she makes a move, how she feels about where you are, and her enjoyment |
| `js/strokes.js` | How you move inside her, each woman's reactions and size lines, and holding back at the edge |
| `js/moment.js` | What she says in the moment, how she takes it when you come, a condom failing, her partner, and who's speaking or acting |
| `js/tease.js` | The teasing battle: meters, weak spots, her moves, and what she says when nobody else is about |
| `js/glow.js` | Afterwards: tangled up together, cuddling, another round, or being pounced on |
| `js/sprites.js`, `assets/sprites/` | The picture of a woman and its caption, shown while you talk (`sprites.html` previews it) |
| `js/sex.js` | Turn-by-turn sex: body parts, positions, undressing, her moves, and the text |
| `js/mount.js` | When she puts you inside her herself, and what happens if you try to stop her |
| `js/store.js` | Saves, on the device and in private Claude storage |
| `js/ui.js`, `css/style.css` | Screens |

Ages are set as a youngest and an oldest. In cheat mode you can edit a person's meters, body, job, background and routine.

Run the checks with `node test/run.js`. They cover the generator in every country and play 24 random games, including sex sessions.

## Fixed rules

- Every character is 18 or older. The generator, cheats, sliders and imports can't go below that. Under-18s are only a line in a parent's profile and never join the cast, however much time passes.
- Grown-up sons and daughters who live at home are ordinary adult residents. Relatives are never paired with each other (`isKin()` in `js/gen.js`).
- Intimate scenes play only when `wants()` in `js/sim.js` says yes. Arousal never replaces attraction and trust for a kiss or for sex, though an exhibitionist's openness can. The “Nobody gets angry” cheat makes a no to your hands cost nothing, but she still says it. Cheats don't skip the check, and a no lasts until the next day.
- Touching follows the same rule, with one exception. Your hands land if `wants(…, 'touch')` says she's in the mood: high libido, high arousal, and enough attraction and trust. Exhibitionists need less of each, and the most open ones say yes to anybody (see “Groping”). A masochist who likes to be led (`dom` 35 or less) and is worked up (`aro` 65 or more) can be touched even when she isn't attracted. That exception is for touch only. A no still lasts until the next day.
- Private body details show only after intimacy, or after she has chosen to show you and you looked. Cheat mode doesn't reveal them.
- She sets the limits during sex too. Her answer about a condom stands, and anything she rules out is locked.
- Rent is never traded for sex.
- Most personalities can be any background. A Minah is Malay, the Chinese ABG is Chinese, and the Indonesian woman is Indonesian.

## How sex works

1. She says yes to going to bed, and a short scene from `js/scenes.js` leads in. Or you're kissing or close, choose “Take it further”, and she wants to as well. It can happen anywhere she's willing to (see “Anywhere” below).
2. Each turn you set what your left hand, right hand, mouth and penis are doing, and press “Go on”. They keep doing it until you change them. Undressing, changing position and asking her for something each take a turn of their own.
3. The text describes each part in turn with her reaction, then what she does with her hands, mouth and body.
4. Arousal fills for both of you. She comes every time hers reaches 100. From 60 you can hold back or finish. At 100 you choose: resist and carry on, or finish and where. Resisting always works, and you aren't asked again for five actions (`RESPITE`). From her second orgasm she says or shows how much she's enjoying it (`AGAIN`); past five she's euphoric (`RAPTURE`). About three women in ten squirt (`squirt` from `SQUIRTER` up). It doesn't happen every time, you learn it when it does, and each has her own reaction (`GUSH`). After the first time she's past talking: it's shown almost entirely without words, and she stays speechless for the next turn too.
5. You're still tangled up together (see “Afterglow”). Then the “Afterwards” scene plays, time moves on, and the skills you used go up by one, and your overall sex skill rises too.

**The moment.** She says at most one thing a turn before she comes, chosen by what's doing the most for her (`TALK` in `js/moment.js`). Text is coloured by who's acting: blue for you, pink for her, green for anyone else, and bold for speech. `voices()` works that out when it's drawn, so scenes need no markup. The teasing battle is coloured the same way.

**When you come.** At the edge she tells you what she wants (`wish()`): she begs for it, isn't sure, or asks you to pull out. It depends on how worked up she is, protection, libido, personality and whether she has a partner to hide it from. You can still finish inside after she asks. The buttoned-up personalities (`tai`, `church`, `polite`, `cool`, `indo`) mind a creampie they refused: they get angry, you lose trust, and she's done with you until tomorrow. If her arousal is 80 or more, she reacts and doesn't get angry, even though she asked you to cum outside. If she's a masochist (`maso` 60 or more), a creampie raises her arousal, including when she's angry. A finish in her mouth that she refused stays locked. If she wasn't sure and you do it anyway, she either forgives you or is angry, unless her arousal is already 80 or more. She may also be left wanting, or ask for another round (`goAgain()`), up to four. Each woman has her own lines (`FINALE`, `CREAM`).

**Afterglow** (`js/glow.js`). Once you've come, you stay in each other's arms, with three meters: her arousal, closeness and your strength. Tender things (hold her, stroke her hair, talk, kiss) build closeness. The rest wakes her up, and gives you your strength back faster.

- **Closeness full:** she drifts off in your arms, which earns trust and attraction. You can also choose “Just cuddle” at any point.
- **Another round:** open once you've got enough strength back and she's awake enough, or straight away if she asked for one. Four rounds is the most.
- **Her arousal full:** she pounces. Let her, fight for the lead, or tell her not yet.

She starts out hungrier if she hasn't come. Quiet talk can tell you what she likes, her past or her secret. There's no afterglow if she's angry or people are watching, and in the lift or another public place you can't stay long.

**A condom can fail** by accident, more often when you're rough (`condomFails()`), at most once a session. She always notices. She either stops you until you put on another, or is too turned on to mind.

**Changing your mind about a condom.** If you say you'd rather not and she won't have you inside her without one, you can still put one on and carry on (`wear`). You can also sneak it off without telling her (`sneak`). She may feel it (`feelsIt()`), and she always finds out if you come. `minds()` decides how she takes it, whether she notices during or after. Most often it turns her on and she lets it go on, more so the more aroused she is and the higher her libido. Less often she asks for more: she wants you to finish inside her, or go another round. Women who are `neverAngry()` never take it badly: personalities with loyalty under 50, and anyone whose loyalty has fallen under 35. That also covers coming inside when she wasn't sure. The rest may see it as a betrayal (`SNEAK`): the night ends, you lose a great deal of trust, and she won't see you for three days. From then on she's `wary`: she insists on a condom, and notices sooner.

**Her partner** comes up if she has one (`PARTNER`): guilt if she's loyal, none if she isn't, worry if he's suspicious or you're at her place. If he knows, she's relaxed about it. Once she's come more than once she may compare the two of you, which wears at her loyalty.

**What's possible** is worked out by `actLock()` from four things: the position (`POS`, by surface, with surfaces listed per place in `SURFACES`), what's still on (`coverB()` and `coverG()`), what your other hand is doing, and whether she's holding that hand. Hands can go under a skirt or dress, but not leggings or jeans.

**Dominance** (`dom`) decides who leads when you both reach for something: catching your hand, changing position, who undresses first. It never decides whether she wants it. The condom talk comes before penetration, her answer stands, anything in `x.no` stays locked, and you can stop at any point.

**Strokes** (`PACES`): deep, quick, slow and rough, or quick and rough. Each woman reacts in her own way (`THRUST`), has a favourite (`FAVE`), and has something to say about your size when you first push in (`SIZED`).

**Sex skill** (`player.sex`, 0 to 100) makes your touch work better, and makes `enjoy()` describe her enjoyment in more detail: a clumsy line for a beginner, up to four sentences from 85.

**She takes the initiative** more as her arousal and dominance rise. `herPlea()` has her ask for something, with a “Do what she wants” button; `herMove()` has her change position.

## Anywhere

`willing()` compares her nerve (`dare()`: 60% exhibitionism, 40% arousal) with how exposed the place is (`exposure()`: `EXPOSED`, plus 7 for each person who'd see, up to 36). If it's too public she says so and offers the toilets, the lift or your apartment instead (`elsewhere()`). She never does it in front of family, or a partner who doesn't know.

In the lift, the toilets, or anywhere empty, she talks as if you're alone (`ALONE`), and lines about being watched never show (`placeLine()`, `odd()`). The top bar says where you are and who else is there (`whereAmI()`).

People nearby watch, leave or pretend not to notice. It makes the building news, raises her partner's suspicion, and in the lobby, café or bar you can be thrown out.

## When she makes the first move

`forward()` is how likely she is to start something, from arousal, dominance, libido and personality. She may ask while you're talking, come over when you arrive somewhere, or knock at your door. It's always a question (`c.ask`), and “Not now” costs nothing. Each woman asks at most once a day.

## When she gets forceful

Dominant women (60 or more) who are worked up may push you against a wall or try to take over (`forceful()`). You can let her, fight back or stop her.

Fighting back is a contest over who leads, first to two rounds, using strength, teasing or nerve (`TACTICS`, with odds in `fightOdds()`). If you win, you say what you want and lead for six turns. If she wins, she does. It only starts if she wants you, and stopping is never part of the contest: it always works at once.

## Outfits

`outfitFor()` picks clothes from `WARDROBE` by personality, place and time of day, and keeps them for the day. Exhibitionists choose more revealing things and skip underwear more often. `outfitText()` describes what you'd notice, such as cleavage, thin fabric or no bra.

## Moving closer

“Move closer” works in private, in the lift, and in the laundry, gym, garden or rooftop at quiet hours when nobody else is there (`NOOKS` in `js/play.js`). Each woman welcomes it, responds or puts it off in her own way (`CLOSE` in `js/people.js`). Her `voice` there sets how often she speaks rather than showing it physically, from the ice queen at 0.1 to the gossip at 0.9. It also covers flirting, compliments, kissing and sex, and the quietest women chat less too. A plain no is always spoken; putting you off playfully can be a gesture. Outside private places someone can walk in, which makes the building news and raises her partner's suspicion.

## Groping

“Grope her” is in the Romance tab and works anywhere she'd dare, without moving closer first. You choose her ass, her breasts, between her legs or a spanking, and the text follows what she's wearing. `grope()` in `js/play.js` settles it in this order:

1. If she doesn't want it, she stops your hand. If she likes you, she's only not in the mood today. If she doesn't, it costs trust and she's done with you until tomorrow.
2. If the place is too public for her, she says so and nothing is lost. It takes less nerve than sex would (`gropeHere()`).
3. Between her legs also needs her to be worked up (`eager()`).

Other people nearby may notice. A gossip puts it on the building news and raises her partner's suspicion. Each woman has her own reactions (`GROPE` in `js/heat.js`).

**It's a small battle of its own** (`js/tease.js`), and three meters decide it. The first touch uses up one choice, and the rest are free.

| Meter | What moves it | At the top |
| --- | --- | --- |
| Her arousal | Every touch. Changing what you do builds it faster, repeating yourself wears off, and each woman has one weak spot (`weakSpot()`) that you find by trying | She's too turned on, after at least five touches. She asks for sex, there if she'd dare or somewhere else if not |
| Her embarrassment | Each touch where she could be seen (`blush()`). It rises faster if she's shy, conservative, not very worked up yet, or in a busy place. Exhibitionists don't feel it | She stops, but it isn't a no. From 80 arousal (`KEEN`) she heads somewhere more private, and you can follow. Below that she just stops, and you can take her somewhere else |
| Your arousal | Your own touches (`TOLL`), and hers: she answers back (`answersBack()`), more as she warms up. Dominant women may pin your wrist for a turn | You hold back, or finish in your clothes |

You can steady things (`STEADY`): whisper to her, shield her, or catch your breath. What you've built carries over into sex.

**Pressing up against her** (`pressOn()`) is for tight spots: the lift, a toilet, or anywhere once she's close. You choose from behind or from the front, and each woman answers each in her own way (`PRESS` in `js/heat.js`). The conservative ones say nothing. If one likes you and is at 65 arousal or more, she stays where she is and leans back (`hushed()`), even if she'd turn down a grope. The freer ones grind back. Anyone who doesn't want it slaps you, trusts you less, and is done with you until tomorrow.

**Exhibitionists are more open to advances.** `openness()` in `js/sim.js` combines exhibitionism, personality (`EASY` in `js/people.js`), libido and how loyal she is to a partner. It lowers what she needs to feel before a kiss, a grope or sex. From `ANYTIME` up she says yes to any advance, even from a stranger. That's about one woman in ten, mostly free spirits, performers, party girls and divorcées. She still picks somewhere she'd dare, and she doesn't start things with somebody she doesn't like.

## Under his nose

If a woman's partner is with her and doesn't know about you, touching her follows its own rules (`js/nose.js`). `himHere()` says whether he's there. Couples now go out together, so you'll meet them in public as well as at home.

- **Will she?** She has to want you, and to have the nerve (`nerve()`): being very worked up, liking an audience, or low loyalty all help. Otherwise she moves your hand away and tells you not here. If she doesn't want you at all, he sees you try and steps in.
- **She hides it.** Each woman shifts her body, uses whatever she's carrying, and keeps quiet in her own way (`NOSE`). She may whisper to you, or touch you back where he can't see.
- **His suspicion** replaces her embarrassment as the third meter. It depends on what you do, whether he's looking, how well she carries it off, and what he's like. A jealous man notices far more than an oblivious one. Kisses, her neck and spanking have to wait until he steps away.
- **He asks questions.** Let her answer, keep going while she does, answer for him yourself, or take your hands off her. You can also stand in the way, hold still, or keep him talking.
- **If she can't take any more,** she comes in silence, or makes an excuse to him and slips away with you. He may ring to ask where she is, and she has to go back to him after.
- **If the meter fills, he's seen** (`foundOut()`). They fight, forgive or split up (`discover()`), and he won't speak to you for some days. A man who likes to watch may let it go on. With “Nobody gets angry” on, he never works it out.

At night he may be asleep in the next room. If they have an open relationship he sees it and doesn't mind. With other people about, a woman who isn't an exhibitionist hides it from them the same way.

## Going somewhere together

“Go somewhere with her” offers your place, hers if nobody else is in, the lift, the toilets, or any open place in the building, with who's there now (`invites()` in `js/play.js`). `joins()` decides whether she comes: a public place takes a little trust, a quiet one more, and a front door more again, unless she's already in the mood. `moveTo()` takes you both there, and she stays until time moves on or you leave.

## Being together

A woman can be your sex friend, girlfriend, fiancée or wife (`n.us` in `js/us.js`). She asks when she's ready (`readyFor()`), in her own words, while you're talking or in bed afterwards. You can ask first, which takes a little less. If you say no, she won't ask again for a week or so.

- **Sex friend:** you've slept together, and she's casual, attached or has a high libido.
- **Girlfriend:** she trusts you and is falling for you. Casual types take more.
- **Fiancée, then wife:** after a week or so together, then a few days more. Only one at a time. A wife moves in with you.

**If she's already attached** she asks anyway when her loyalty is low, and her words are about him. She leaves him before she asks you to marry her.

Each stage adds ways to be close (`DEAR`), once a day each. Whoever's yours greets you differently, sends you messages, says so during sex, and needs less persuading. A no still holds. You can end it, and she takes a few days to get over it.

**When she starts it** (`comesOn()`). Each time you go somewhere or let time pass, a woman who's worked up and wants you may come over and kiss, grope or press against you. Strangers do it only if they're very aroused and you're their type, or they like being watched. Yours need much less, come looking for you, and are loving about it. You can let her, join in, or stop her, and she always stops. She does it once a day at most, and not in front of her partner.

## Life without you

People who keep ending up in the same place get closer (`mingle()` in `js/social.js`, every part of the day), and `socialDay()` settles what comes of it each night. `S.ties` holds each pair.

- **Friends** once they're close enough. Some already know each other when you move in.
- **Couples:** two single people who like each other may start dating, visit each other, move in together, and marry. Or they split up.
- **Lovers and affairs:** casual types skip the dating. Somebody with a partner strays if their loyalty is low, and it stays quiet until a gossip tells you or their partner finds out.

Big changes make the building news. Only unrelated adults pair up. A woman who's falling for you looks elsewhere less, and from 60 attraction not at all.

**How many people she's slept with** (`past`) is rolled from age, libido and personality, and goes up with everyone new, including you. Her sheet shows nothing at first, then a hint, a range and the number, as you learn more about her (`insight()`). You can also ask once she trusts you. The sheet also counts what the two of you have done: times, orgasms each, and creampies (`hist`).

## Kinks

Everyone has an exhibitionist and a voyeur score from 0 to 100, rolled around their personality (`KINKS` in `js/people.js`). Women have a masochist score too (`MASO`). From 60 up it changes what they do; from 35 they're curious.

- **Exhibitionists** may offer to show you, in private, in a quiet corner or from their window in the evening. You choose to look or look away. The risk of being seen also excites them.
- **Voyeurs** may watch you work out. If one walks in on you, it stays off the building news, and they stay only if the woman you're with likes an audience.
- **Masochists** like it to hurt a little. Spanking, a hand in her hair and rough strokes do more for them, and they may ask to be spanked. Curious women put up with a smack; anyone under 35 says no, and that stays locked.
- **Repressed masochists** are the conservative ones (`PRIM`: overachiever, shy artist, queen bee, devout neighbour, matchmaker and ice queen). They hide it. “Touch her lightly” makes them stiffen at first, but from 65 arousal (`YIELDS`) it undoes them. Until time moves on she's `pliable()`: she needs to feel less before she says yes, a partner holds her back less, and she lets you lead instead of getting forceful. She has to like you a little, and a no still stands. It works during sex too.
- During sex, “Watch her touch herself” and “Let her watch you” work best with the matching kink.

You find out by seeing it happen, or by asking once they trust you.

## Writing scenes

The scene editor is hidden for now. Set `SCENE_EDITOR` to `true` in `js/ui.js` to bring it back. A scene can be for any woman, one personality, or one character. Put `---` on its own line to start a new page, and use tags such as `{name}`, `{you}` and `{partner}`. They lead into a session or follow it, rather than replacing it. First kisses have their own default for each personality (`FIRST_KISS`). Your scenes are stored with your saves, not in this repository, unless you add them to `js/scenes.js`.
