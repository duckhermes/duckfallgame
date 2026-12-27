// Personalities. Independent of nationality by design.
// st: any | partnered | single | open. lib = libido, loy = starting loyalty, sus = how fast they notice things.
const P = {};
const person = (g, id, name, blurb, d) => { P[id] = { id, g, name, blurb, sus: 1, st: 'any', ...d }; };
const T = s => s.split(' ');

person('f', 'overachiever', 'Overachiever', 'Perfect on paper, craves chaos', { age: [21, 29], lib: 60, loy: 55, vibe: 'confident', spots: T('gym cafe'), topics: T('work books travel'), style: 'neat blazers and very expensive trainers',
  hi: ['“You have four minutes before my next call. Make them good.”', '“Ah, the new tenant. You were on my list of things to find out about.”', 'She closes her laptop halfway, which from her is practically a hug.'],
  talk: ['“I have a five-year plan. Lately I keep wanting to spill coffee on it.”', '“Do you ever just… not reply to an email? What does that feel like?”', '“I came top of my year, and nobody has ever asked me what I do for fun.”'],
  yes: ['“That was a terrible line.” She is writing it down anyway.', '“This is not in my calendar.” She doesn’t move away.'], no: '“I’m going to stop you there. Nicely.”', secret: 'She has a resignation letter saved as a draft. It’s two years old.' });
person('f', 'party', 'Party girl', 'Loud, generous, secretly lonely', { pace: 1.3, age: [21, 29], lib: 75, loy: 40, vibe: 'funny', spots: T('bar rooftop'), topics: T('nightlife music food'), style: 'sequins at noon and somebody else’s jacket',
  hi: ['“You! You look like a person who needs a drink and a nickname.”', '“Shh. Not so loud. Actually, no, be loud, I’m awake now.”', 'She hugs you as if you’ve been friends since school.'],
  talk: ['“Everyone comes to my parties. Nobody ever stays to help with the glasses.”', '“Last night I taught a bus driver to salsa. He was a natural.”', '“Sundays are the worst. Too quiet. You can hear yourself think.”'],
  yes: ['“Oh, you’re trouble.” She says it like a compliment.', 'She laughs, and leaves her hand on your arm a beat too long.'], no: '“Aw. No, babe. But you’re sweet.”', secret: 'She invites the whole building because she’s afraid of an empty room.' });
person('f', 'artist', 'Shy artist', 'Bold only in her sketchbook', { pace: 0.8, age: [21, 29], lib: 55, loy: 60, vibe: 'gentle', spots: T('garden cafe rooftop'), topics: T('art music books'), style: 'an oversized sweater with paint on the cuffs',
  hi: ['“Oh! Hi. I was just… drawing the stairs. Not you. The stairs.”', 'She waves with a hand that still has a pencil in it.', '“You walk loudly. I mean, I can tell it’s you. It’s nice.”'],
  talk: ['“People hold still when they don’t know they’re being looked at.”', '“I sold a painting once. I missed it so much I nearly asked for it back.”', '“I can say anything on paper. Out loud it all falls over.”'],
  yes: ['She goes pink to the ears and doesn’t look away.', '“Can I… would you sit for me? For a drawing. Mostly.”'], no: '“I… no. Sorry. I’d rather just talk.”', secret: 'There’s a sketchbook she keeps under the bed. You’re starting to appear in it.' });
person('f', 'influencer', 'Influencer', 'Always performing', { age: [21, 29], lib: 55, loy: 45, vibe: 'charming', spots: T('rooftop gym cafe'), topics: T('travel fitness nightlife'), style: 'an outfit that was clearly planned around the light',
  hi: ['“Wait, stand there. No, there. God, this lobby is so beige.”', '“Hi, neighbour! That was my real voice, by the way. Well, nearly.”', 'She lowers her phone. It feels like being granted an audience.'],
  talk: ['“Forty thousand people saw my breakfast. I ate it cold.”', '“The rooftop at sunset does numbers. I’ve never just sat there.”', '“You don’t follow me? That’s… honestly quite restful.”'],
  yes: ['“That one’s staying off the feed,” she says, quietly.', 'For a second the smile isn’t the camera one.'], no: '“Cute. But no.” It’s the polite version, and she means it.', secret: 'She has a second account with eleven followers, where she posts bad poems.' });
person('f', 'newcomer', 'Homesick newcomer', 'Curious about everything', { age: [21, 29], lib: 50, loy: 65, vibe: 'gentle', spots: T('laundry garden lobby'), topics: T('food travel home'), style: 'practical layers and a scarf from home',
  hi: ['“Hello! Is it normal that the lift makes that sound?”', '“You’re new too, right? We should compare notes.”', '“I made too much soup. I always make too much soup.”'],
  talk: ['“At home everyone knows my business. Here nobody does. I can’t decide which is lonelier.”', '“Teach me a rude word. For emergencies.”', '“I walked for two hours yesterday, just turning left.”'],
  yes: ['“Is this flirting? Here? Like this?” She sounds delighted.', 'She practises your name twice, to get it right.'], no: '“Oh. No, I didn’t mean it that way. Friends?”', secret: 'She has a return ticket in the drawer and hasn’t decided whether to use it.' });
person('f', 'newlywed', 'Restless newlywed', 'Wonders if she chose too soon', { age: [28, 39], st: 'partnered', lib: 65, loy: 55, vibe: 'mysterious', spots: T('cafe garden laundry'), topics: T('love home films'), style: 'a sundress and a ring she keeps turning',
  hi: ['“Oh, it’s you. Good. I was running out of things to dust.”', '“We’ve still got wedding gifts in boxes. Do you need a fondue set?”', 'She twists her ring and smiles as though caught at it.'],
  talk: ['“Everyone asks about the wedding. No one asks about the Tuesday after.”', '“I love being married. I think. I’d like a second opinion.”', '“I had a motorbike once. Can you picture that?”'],
  yes: ['“You shouldn’t say things like that.” A pause. “Say another one.”', 'She checks the corridor first. Then she smiles.'], no: '“I’m married,” she says, gently, as if reminding you both.', secret: 'The night before the wedding, she packed a bag. She still doesn’t know why she unpacked it.' });
person('f', 'shark', 'Career shark', 'Treats flirting as negotiation', { age: [30, 39], lib: 65, loy: 45, vibe: 'confident', spots: T('gym bar cafe'), topics: T('work travel nightlife'), style: 'a charcoal suit with the top button undone',
  hi: ['“Let’s skip the weather. What do you want?”', '“You again. I’m starting to think you schedule this.”', 'She looks you over the way other people read contracts.'],
  talk: ['“I closed a deal today that will annoy three people I dislike. Ask me how I feel.”', '“Never fill a silence. The other side always does it for you.” She waits.', '“I haven’t taken a holiday since the last government.”'],
  yes: ['“Strong opening. Counter-offer: dinner.”', '“I’m listening,” she says, and for once she is.'], no: '“I’ll pass. No hard feelings, no second round.”', secret: 'She once let a rival win because she liked how he looked when he was happy.' });
person('f', 'freespirit', 'Free spirit', 'Open relationship, no filter', { pace: 1.4, age: [30, 39], st: 'open', lib: 80, loy: 35, vibe: 'funny', spots: T('rooftop garden bar'), topics: T('love music art'), style: 'bare feet, silver rings and linen',
  hi: ['“You have good shoulders for carrying secrets. Hello.”', '“I dreamt about you. You were a lighthouse. Don’t read into it.”', 'She offers you half of whatever she’s eating.'],
  talk: ['“We have two rules: tell the truth, and nobody touches the good cheese.”', '“Jealousy is only fear in a nice coat.”', '“Everyone in this building is dying to be asked a proper question.”'],
  yes: ['“Finally, somebody who says it out loud.”', '“Mm. I like where that’s going.”'], no: '“Not feeling it, love. Thank you for asking plainly.”', secret: 'She proposed the open relationship. Some nights she isn’t sure it was her idea.' });
person('f', 'gossip', 'Gossip', 'Trades in secrets', { age: [30, 39], lib: 55, loy: 50, sus: 1.6, vibe: 'charming', spots: T('laundry lobby cafe'), topics: T('neighbours love films'), style: 'big earrings and bigger sunglasses',
  hi: ['“Perfect timing. Come here. Closer. You did not hear this from me.”', '“I know which shelf your cereal is on. Thin walls. Hello!”', '“So. Everybody is asking about you, and I’ve been making things up.”'],
  talk: ['“I don’t spread rumours. I distribute them. There’s a system.”', '“You can learn everything about a marriage from its recycling.”', '“Give me one little secret and I’ll give you two.”'],
  yes: ['“Oh, now that I am keeping to myself.”', '“And who else have you said that to? I’ll find out, you know.”'], no: '“Careful. I’d have to tell people I turned you down.”', secret: 'The one person she never gossips about is her own partner, or the lack of one.' });
person('f', 'nurse', 'Night-shift nurse', 'Dry humour, odd hours', { age: [28, 39], lib: 60, loy: 60, vibe: 'gentle', spots: T('laundry cafe'), topics: T('work food films'), job: 'nurse', sched: 'night', style: 'scrubs under a long coat, hair coming loose',
  hi: ['“Good morning. Or night. I’ve stopped checking.”', '“If you’re about to faint, do it to the left. I’m off duty.”', 'She raises a coffee the size of a vase.'],
  talk: ['“A man proposed to me last night. He’d had a lot of morphine.”', '“I’ve seen everything that can get stuck in anything.”', '“The best bit of nights is walking home when the city’s still switched off.”'],
  yes: ['“Your pulse is up. Professional observation.”', '“I’m too tired to pretend I didn’t like that.”'], no: '“No. And I say that with excellent bedside manner.”', secret: 'She sits in the parked car for ten minutes after every shift, just to be nobody.' });
person('f', 'neglected', 'Neglected wife', 'Wants to be noticed', { pace: 1.2, age: [38, 49], st: 'partnered', lib: 65, loy: 32, vibe: 'gentle', spots: T('cafe garden laundry'), topics: T('home love music'), style: 'a good dress worn on an ordinary day',
  hi: ['“Oh! You remembered my name.”', '“I’ve changed my hair. You’re the first to look twice.”', 'She has set two cups out, from habit, and pushes one towards you.'],
  talk: ['“We have dinner together every night. Him, me and his phone.”', '“I used to sing, you know. Properly. In rooms with people in them.”', '“Ask me anything at all. Truly. I’m starved for a question.”'],
  yes: ['She touches her collar. “It’s been a while since anyone said that.”', '“Go on,” she says softly. “I’m not in a hurry.”'], no: '“Please don’t. I’d only believe you.”', secret: 'She wrote him a long letter. He used it as a bookmark, unread.' });
person('f', 'divorcee', 'Fresh divorcée', 'Making up for lost time', { pace: 1.3, age: [38, 49], st: 'single', lib: 80, loy: 40, vibe: 'funny', spots: T('bar gym rooftop'), topics: T('nightlife travel love'), style: 'a red lipstick she wasn’t allowed to like',
  hi: ['“Guess who got the good sofa. Go on, guess.”', '“I’m saying yes to things this year. Try me.”', '“You’re not a lawyer, are you? Thank God. Hello.”'],
  talk: ['“Nineteen years. I’ve kept the name for the cheekbones it suits.”', '“I ate dinner in the bath yesterday. There’s nobody to stop me.”', '“I’ve got a list. Skydiving, tango, and a third thing.”'],
  yes: ['“That’s the third thing,” she says, and winks.', '“Lord, I’d forgotten how fun this is.”'], no: '“Not this one, sweetheart. I’m picky now. It’s wonderful.”', secret: 'She still sleeps on the left side of the bed.' });
person('f', 'queenbee', 'Queen bee', 'Runs the residents’ committee', { age: [40, 49], lib: 50, loy: 60, sus: 1.4, vibe: 'confident', spots: T('lobby garden cafe'), topics: T('neighbours home work'), style: 'pearls, a clipboard and not a hair out of place',
  hi: ['“Your name is on my list. I haven’t decided which list.”', '“Bins go out on Thursday. I say that with affection.”', '“Ah. Walk with me.”'],
  talk: ['“If I stopped for one week, this building would be on fire by Friday.”', '“People think I like being in charge. I just can’t bear watching it done badly.”', '“No one ever asks if I need help. I see to that.”'],
  yes: ['“I’ll allow it,” she says, and the clipboard comes down an inch.', '“That was out of order. Carry on.”'], no: '“That will not be minuted. Nor repeated.”', secret: 'Every December she writes herself a complaint, then answers it kindly.' });
person('f', 'devout', 'Devout neighbour', 'Tempted and conflicted', { pace: 0.65, age: [40, 49], lib: 55, loy: 75, vibe: 'mysterious', spots: T('garden laundry lobby'), topics: T('home books food'), style: 'a high collar and a small silver pendant',
  hi: ['“Peace to you. And please wipe your shoes.”', '“I prayed for a quiet neighbour. We’ll see.”', 'She smiles, then seems to wonder whether she should have.'],
  talk: ['“Being good is easy when nobody interesting moves in.”', '“I bake for the sick. And for the merely sad.”', '“I’ve spent my life knowing the answers. The questions keep changing.”'],
  yes: ['“You mustn’t,” she says, not moving an inch.', 'Her hand goes to the pendant, and stays there. So does she.'], no: '“No. I know my own mind on this.”', secret: 'She was wild at twenty and has never confessed how much she enjoyed it.' });
person('f', 'fitness', 'Fitness fanatic', 'Competitive at everything', { age: [38, 49], lib: 75, loy: 50, vibe: 'confident', spots: T('gym garden'), topics: T('fitness food travel'), style: 'running tights and a stopwatch',
  hi: ['“Stairs or lift? Wrong answer. Race you.”', '“Resting heart rate, forty-eight. Yours?”', '“You’re late. I’ve decided we had an appointment.”'],
  talk: ['“I beat a man half my age this morning. He cried a little. It was lovely.”', '“Sleep is just training lying down.”', '“I don’t know how to do a thing gently. I’ve tried. I won.”'],
  yes: ['“Is that a challenge?” Her eyes light up.', '“My heart rate just did something. Interesting.”'], no: '“No. And that’s final, no best of three.”', secret: 'She took up running to get away from an argument, and never quite stopped.' });
person('f', 'widow', 'Glamorous widow', 'Rich and mischievous', { age: [50, 68], st: 'single', lib: 65, loy: 40, vibe: 'charming', spots: T('rooftop cafe lobby'), topics: T('travel art love'), style: 'silk, dark glasses and a very good perfume',
  hi: ['“Darling, be useful and hold this.” It’s a glass of champagne.', '“They told me the new one was handsome. They undersold it, or I’m lonely.”', '“You may kiss my hand. I’m joking. Unless.”'],
  talk: ['“My second husband collected clocks. The day he died, I stopped every one and had a nap.”', '“Money is dull. It’s what you can get away with that’s fun.”', '“At my age one no longer blushes. One reminisces.”'],
  yes: ['“Oh, very good. Do it again, slower.”', 'She lowers the dark glasses to get a proper look at you.'], no: '“No, darling. But ask me for investment advice.”', secret: 'She still sets a place for him on his birthday, and tells him the gossip.' });
person('f', 'performer', 'Retired performer', 'Endless scandalous stories', { age: [50, 68], lib: 70, loy: 45, vibe: 'funny', spots: T('bar lobby rooftop'), topics: T('music nightlife films'), style: 'a kimono, a turban and full stage lashes',
  hi: ['“An audience! At last. Sit, sit.”', '“You’ve the look of a man who’s never been thrown out of an opera house. Pity.”', 'She makes an entrance, though she was already in the room.'],
  talk: ['“So there I was, on the balcony, wearing only the understudy’s hat.”', '“Three curtain calls, two ambassadors, one very small bathtub.”', '“Applause is a dreadful habit. I’ve been trying to quit for years.”'],
  yes: ['“Ah! He improvises.” She claps, once.', '“You’d have been ruined by the second act, my dear. I’d have seen to it.”'], no: '“Not this performance, my love. Exit left.”', secret: 'About a third of the stories are true. It’s the least believable third.' });
person('f', 'matchmaker', 'Matchmaker', 'Meddles in every romance', { age: [50, 68], lib: 45, loy: 65, sus: 1.4, vibe: 'gentle', spots: T('cafe laundry garden'), topics: T('love neighbours food'), style: 'a cardigan with sweets in every pocket',
  hi: ['“Single? Never mind, I can tell from the shoes.”', '“I’ve three ideas for you, and one of them can cook.”', '“Eat something. Then tell me who you’ve got your eye on.”'],
  talk: ['“Eleven weddings, and only two disasters. Three, if you count the swans.”', '“People don’t know what they want. They know what they look at.”', '“Nobody ever thinks to match the matchmaker.”'],
  yes: ['“Me? Oh, don’t be silly.” She’s straightening her cardigan.', '“Well, well. That was not on my chart.”'], no: '“No, dear. But I know just the person.”', secret: 'She matched the love of her life with her best friend, and gave the speech.' });
person('f', 'icequeen', 'Ice queen', 'Slow to thaw, fiercely loyal', { pace: 0.5, age: [50, 68], lib: 45, loy: 85, vibe: 'mysterious', spots: T('garden rooftop'), topics: T('books art music'), style: 'a grey coat, gloves and an even greyer look',
  hi: ['She nods. You suspect that’s a warm one.', '“You’re in my chair.” A pause. “You may stay in it.”', '“Speak if you must.”'],
  talk: ['“I dislike small talk. I’ll tolerate medium.”', '“People call me cold. They’ve simply never been worth the fuel.”', '“I remember everyone who’s been kind to me. It’s a short, excellent list.”'],
  yes: ['The corner of her mouth moves. It’s a landslide.', '“Hm,” she says. She doesn’t tell you to stop.'], no: '“No.” It’s a complete sentence.', secret: 'She pays the porter’s mother’s hospital bills, and would deny it in court.' });
person('f', 'latebloomer', 'Late bloomer', 'Finally living for herself', { pace: 1.15, age: [50, 68], lib: 70, loy: 45, vibe: 'gentle', spots: T('garden rooftop gym'), topics: T('travel art fitness'), style: 'brand-new boots and a haircut she did herself',
  hi: ['“I’ve bought a tent! I’ve never been in a tent!”', '“I said no to somebody today. Ask me how it felt.”', '“You’re just in time. I’m learning to whistle.”'],
  talk: ['“I spent thirty years being sensible. It didn’t even keep.”', '“I’m told it’s late to start painting. It’s only four in the afternoon.”', '“What did you want to be, before you were careful?”'],
  yes: ['“Goodness. Is it always this easy? I’d have started sooner.”', 'She laughs, surprised at the sound of it.'], no: '“No, thank you. Look at me, saying it just like that!”', secret: 'She keeps a jar of paper slips, one for every first time. There’s plenty of room left.' });

person('m', 'workaholic', 'Workaholic', 'Never home', { age: [25, 65], lib: 35, loy: 65, sus: 0.5, vibe: 'confident', spots: T('gym cafe'), topics: T('work travel'), sched: 'long', style: 'a creased shirt and two phones',
  hi: ['“Can you walk and talk? I only do walk and talk.”', '“Sorry, on mute. Hello.”'], talk: ['“I’ll rest when the quarter’s over. There are four of them, it turns out.”', '“Do me a favour, tell me it’s not Sunday.”'], secret: 'He got the promotion a year ago and hasn’t told anyone at home why he’s still late.' });
person('m', 'charmer', 'Charmer', 'Your friendly rival', { age: [23, 50], lib: 75, loy: 35, vibe: 'charming', spots: T('bar rooftop gym'), topics: T('nightlife love travel'), style: 'an open collar and a grin',
  hi: ['“There he is! The competition.”', '“You take the left half of the bar, I’ll take the right.”'], talk: ['“The trick is to listen. Don’t tell anyone, it’d ruin me.”', '“I like you. It’s very inconvenient.”'], secret: 'He practises his lines in the lift mirror.' });
person('m', 'jealous', 'Jealous husband', 'Notices everything', { age: [28, 60], st: 'partnered', lib: 55, loy: 80, sus: 2, vibe: 'mysterious', spots: T('lobby gym garden'), topics: T('neighbours home fitness'), style: 'a pressed polo shirt, car key always in hand',
  hi: ['“You’re the one from the lift. Tuesday. Blue shirt.”', '“Seen my wife?”'], talk: ['“That’s a new aftershave. Who’s it for?”', '“I’m not suspicious. I’m thorough.”'], secret: 'He was cheated on once, long ago, and has been checking pockets ever since.' });
person('m', 'easygoing', 'Easygoing husband', 'Happily open', { age: [28, 62], st: 'open', lib: 60, loy: 40, sus: 0.3, vibe: 'funny', spots: T('rooftop garden bar'), topics: T('food music love'), style: 'sandals, whatever the weather',
  hi: ['“Beer? It’s cold somewhere.”', '“Come in, come in. Mind the hammock.”'], talk: ['“She’s out on a date. I’m doing a jigsaw. We’re both thrilled.”', '“Nobody belongs to anybody. Except this grill. The grill’s mine.”'], secret: 'He gets a pang now and then, and has decided pangs are allowed.' });
person('m', 'gymbro', 'Gym bro', 'Loyal and vain', { age: [21, 40], lib: 70, loy: 70, sus: 0.8, vibe: 'confident', spots: T('gym'), topics: T('fitness food'), style: 'a tank top several sizes too honest',
  hi: ['“Bro. Feel this. No, the other one.”', '“You lifting today? You’re lifting today.”'], talk: ['“I’d take a bullet for a mate. In the calf, though, not the chest. Chest is Monday.”', '“This mirror adds two kilos. I’ve named it.”'], secret: 'He cries at animal adoption adverts and has quietly funded three kennels.' });
person('m', 'observer', 'Quiet observer', 'Knows everyone’s routine', { age: [25, 70], lib: 45, loy: 65, sus: 1.5, vibe: 'mysterious', spots: T('lobby garden laundry'), topics: T('books neighbours'), style: 'a grey sweater that blends into any wall',
  hi: ['“You’re eleven minutes later than usual.”', 'He was already looking at you when you came in.'], talk: ['“The third floor argues on Thursdays. The seventh makes up on Fridays.”', '“People tell you everything, if you water the plants near them.”'], secret: 'He’s writing a novel about the building. You’re in chapter four.' });
person('m', 'cheat', 'Serial cheat', 'Terrible at hiding it', { age: [28, 55], lib: 85, loy: 12, sus: 0.8, vibe: 'charming', spots: T('bar lobby cafe'), topics: T('nightlife travel'), style: 'a clean shirt with yesterday’s perfume on it',
  hi: ['“If anyone asks, we were at the football.”', '“You didn’t see me. You didn’t see her either.”'], talk: ['“I have two phones and they’ve started talking to each other.”', '“I’m a very faithful man, in turns.”'], secret: 'He’s sure nobody knows. Everybody knows.' });
person('m', 'romantic', 'Old romantic', 'Gives good advice', { age: [48, 75], lib: 45, loy: 85, vibe: 'gentle', spots: T('garden cafe'), topics: T('love music books'), style: 'a waistcoat with a flower in it',
  hi: ['“Good day to you. Smell this rose, then tell me your troubles.”', '“Sit down, my boy. You’ve the walk of a man thinking of somebody.”'], talk: ['“Ask her a question, and then, this is the difficult bit, hear the answer.”', '“Flowers for no reason. That’s the whole secret.”'], secret: 'He writes his late wife a letter every Sunday and posts it.' });
person('m', 'oblivious', 'Oblivious one', 'Misses every hint', { age: [24, 65], lib: 50, loy: 70, sus: 0.12, vibe: 'gentle', spots: T('laundry cafe garden'), topics: T('food films home'), style: 'a sweater that’s inside out',
  hi: ['“Oh, hi! Is it Wednesday?”', '“Lovely day for it! Whatever it is.”'], talk: ['“She’s got so many new hobbies. Tuesdays, Thursdays, some Saturdays. Good for her!”', '“Someone left a man’s watch at ours. I’ve put a notice up.”'], secret: 'He once attended his own surprise party and asked whose it was.' });
person('m', 'goodnatured', 'Good-natured one', 'Helps everyone, trusts everyone', { age: [23, 70], lib: 50, loy: 80, sus: 0.4, vibe: 'gentle', spots: T('lobby garden laundry'), topics: T('home food neighbours'), style: 'rolled sleeves and a toolbox',
  hi: ['“Need a hand with that? With anything?”', '“I fixed your letterbox. Hope that’s all right.”'], talk: ['“People are mostly good. The rest are mostly tired.”', '“I lent someone my car in March. I’m sure they’re nearly done.”'], secret: 'He knows more than he lets on, and chooses to think well of people anyway.' });
person('m', 'idiot', 'Lovable idiot', 'Confidently wrong about everything', { age: [21, 60], lib: 60, loy: 65, sus: 0.35, vibe: 'funny', spots: T('bar gym laundry'), topics: T('food nightlife films'), style: 'odd socks, on purpose, he says',
  hi: ['“Did you know the moon’s only up at night because it’s shy?”', '“I’ve got a business idea. Soup, but dry.”'], talk: ['“I read half of that book. The outside half.”', '“You can’t get wet if you run between the drops. I’ve nearly got it.”'], secret: 'He put all his savings into dry soup, and it’s doing rather well.' });

const WOMEN = Object.values(P).filter(p => p.g === 'f'), MEN = Object.values(P).filter(p => p.g === 'm');

// How each woman shows what she feels. voice: how often she says it out loud, from 0 (never) to 1 (always); otherwise it's body language.
// flirt and kiss add to her spoken lines above, chat is for the quiet ones, yes: she welcomes you moving closer, touch: your hands on her,
// later: not in the mood, sex: during a session. Lines with “ in them count as spoken. A plain no is always spoken (`no` above).
const CLOSE = {
  overachiever: { voice: 0.5, flirt: ['Her pen stops moving. It doesn’t start again for quite some time.', 'She tidies a stack of papers that was already tidy, ears pink.'],
    kiss: ['She kisses you slowly and thoroughly, and then her tongue finds yours and she forgets to be thorough.', 'She breaks off to breathe, blinks twice, and comes straight back.'],
    yes: ['“This is a terrible idea,” she says, already pulling you in by the lapel. “I’ve been having it all week.”', 'She sets her bag down, squares her shoulders, and steps into you as if signing something.'],
    touch: ['“Don’t be careful,” she says against your ear. “I’m careful all day.”', 'Her jaw stays tight for a second longer, and then everything in her lets go at once.', 'Her nails find the back of your neck, precise even now.'],
    later: ['“Ask me when I’ve stopped thinking about work,” she says, and straightens your collar.', 'She holds up one finger, thinks about it, and steps back with visible effort.'],
    sex: ['“Don’t stop. That’s an instruction.”', '“God, I’ve wanted this all week.”', 'Her eyes squeeze shut, and the small frown she always wears disappears.', 'She sets a rhythm, loses it, and clings to you instead.'] },
  party: { voice: 0.8, flirt: ['She twirls a lock of hair round one finger and shimmies half a step nearer.', 'She bites her straw and looks at you over the top of it.'],
    kiss: ['She grabs your face in both hands and kisses you deep and hungry.', 'She sways against you, still moving to a song you can’t hear.'],
    yes: ['“Finally!” She backs up against the wall and takes you with her.', 'She hooks a leg behind yours and tips her chin up, grinning.'],
    touch: ['She laughs into your neck and pushes herself into your hands. “More. Don’t get shy now.”', 'She rolls her hips against your hands as if there’s music on.', 'Her head drops back against the wall, mouth open, glitter on her throat.'],
    later: ['“Buy me a drink first, trouble,” she says, bumping you away with her hip.', 'She dances back out of reach and blows you a kiss.'],
    sex: ['She arches hard against you, glitter on her collarbones.', 'She laughs, loses the end of it, and moans instead.'] },
  artist: { voice: 0.15, flirt: ['She looks down at her hands, then up at you, then down again, smiling.', 'Her pencil slips. She lets it roll away across the floor.'],
    kiss: ['She kisses you lightly, draws back to look at you, and then kisses you as if she means it.', 'Her fingertips stay on your jaw afterwards, smudging it with charcoal.'],
    chat: ['She draws while you talk. When you finish she turns the page round, and it’s your hands.', 'She nods along, chin on her knees, eyes on your face the whole time.', 'She answers with a shrug and a small smile, and pushes the good pencil towards you.'],
    yes: ['She doesn’t say anything. She takes your hand and puts it on her waist herself, scarlet to the ears.', 'She looks at your mouth, then your hands, and shuffles forward until her forehead rests on your chest.'],
    touch: ['Her breath catches. “I’ve drawn this,” she whispers. “It’s better.”', 'She goes very quiet. Her fingers curl slowly into your sleeve.', 'A flush climbs from her collar to her ears, and she presses her cheek against yours to hide it.'],
    later: ['“I… maybe not yet,” she says, but she’s smiling at her shoes.', 'She tucks her hair behind her ear and takes half a step back, eyes down, smiling.'],
    sex: ['Her fingers curl tight in whatever she can reach, and her lips part.', 'She trembles, very slightly, all the way through.'] },
  influencer: { voice: 0.5, flirt: ['She tucks her hair back on her good side, then forgets and turns to face you fully.', 'Her thumb hovers over her phone and then switches it off.'],
    kiss: ['She kisses you with her eyes closed and no thought at all for the angle.', 'She wipes her lipstick from your mouth with her thumb, slowly, and puts it back again.'],
    yes: ['She checks her phone is off, which you’ve never seen her do. “Come here, then.”', 'She slides the phone into her pocket without looking at it and leans back against the wall, waiting.'],
    touch: ['“You’re ruining my outfit,” she breathes, and holds your hand exactly where it is.', 'The practised smile slips, and what’s under it is much hungrier.', 'She catches her lip in her teeth and tilts her hips into your palm.'],
    later: ['“Not in this light,” she says, and winks.', 'She turns you by the shoulders to face the other way and strolls off, looking back once.'],
    sex: ['“Nobody gets to see this but you.”', '“Forget how I look. Keep going.”', 'Her hair is a mess and her lipstick is gone, and for once she doesn’t check.', 'She hides her face for a second, then decides to let you see it.'] },
  newcomer: { voice: 0.6, flirt: ['She hides her smile in her scarf. It shows in her eyes anyway.', 'She tilts her head, works it out, and turns a delighted shade of pink.'],
    kiss: ['She rises on her toes to reach you and wobbles, and holds on tighter.', 'She touches her own lips afterwards, as if to check.'],
    yes: ['“Here?” she whispers, delighted, looking both ways. “Yes. Here.”', 'She unwinds her scarf, loops it round your neck, and pulls.'],
    touch: ['She says something quick and soft in another language. You don’t need it translated.', 'Her eyes go wide, then heavy. She rises onto her toes to fit against you better.', 'She covers your hand with hers and presses it closer.'],
    later: ['“You are very bold,” she laughs, patting your chest. “Another day, maybe.”', 'She shakes her head, smiling, and squeezes your fingers before letting go.'],
    sex: ['“Yes. Like that. How do you say it here? More.”', '“I like this very much,” she says, breathless and formal.', 'She holds her breath, forgets to let it go, and then it all comes out at once.', 'Her breath comes in short, astonished little bursts.'] },
  newlywed: { voice: 0.35, flirt: ['The ring goes round her finger once, twice, and stops.', 'She looks at the door, and at you, and stays exactly where she is.'],
    kiss: ['She kisses you quickly, then slowly, and her hand closes on your shirt.', 'She rests her forehead on yours, breathing hard, eyes still shut.'],
    chat: ['She listens with her chin in her hand, looking somewhere past the window.', 'She laughs, then covers it, as if somebody might be keeping count.', 'She twists her ring while you talk, and leans in when you stop.'],
    yes: ['She looks over her shoulder, then takes hold of your shirt. “Quickly. Before I’m sensible.”', 'She turns her ring once round her finger, and then her hand goes to your chest and stays.'],
    touch: ['“I think about this,” she admits, pressing back into you. “At breakfast. It’s awful.”', 'She pushes back against you, one hand flat on the wall to steady herself.', 'Her knees soften. She lets you take her weight.'],
    later: ['She lets you stand close a moment, then slips aside. “Not today. Don’t stop trying.”', 'She stands close enough to share a breath, and then slowly isn’t.'],
    sex: ['She bites the heel of her hand to keep quiet, and doesn’t quite manage it.', 'Her ring catches the light every time she moves.'] },
  shark: { voice: 0.4, flirt: ['One eyebrow goes up. She uncrosses her arms.', 'She holds your eye until it stops being a contest.'],
    kiss: ['She takes hold of your collar and sets the terms.', 'She draws back an inch, considers you, and closes the distance again.'],
    yes: ['“I was wondering how long you’d take.” She hooks a finger in your belt and closes the gap herself.', 'She looks you up and down, undoes one more button, and waits for you to catch up.'],
    touch: ['“Lower,” she says, in the voice she uses for closing deals.', 'She takes your wrist and moves your hand exactly where she wants it.', 'Her breathing changes before her expression does.'],
    later: ['“Bad timing,” she says, checking her watch. “Good instinct.”', 'She presses two fingers to your chest and walks you back a pace, amused.'],
    sex: ['She sets her jaw, determined not to make a sound, and makes one.', 'Her composure cracks, all at once, and she lets you see it.'] },
  freespirit: { voice: 0.7, flirt: ['She leans her bare shoulder against yours and leaves it there.', 'She stretches, slow and easy, and watches you watching.'],
    kiss: ['She kisses you lazily, as if the afternoon has no end to it.', 'Her rings are cool on the back of your neck. She smiles against your mouth.'],
    yes: ['“Mm, yes please.” She loops her arms round your neck and presses her whole body up against yours.', 'She sways in until you’re touching from knee to shoulder, and shuts her eyes to enjoy it.'],
    touch: ['She moves your hand where she wants it and hums. “There. Isn’t it easy when people just say?”', 'She stretches under your hands, slow and shameless, giving you more of her.', 'Her silver rings are cold against your back. Everything else about her is warm.'],
    later: ['“Not feeling it this minute, love. Stay close, though. You’re warm.”', 'She rests her head on your shoulder for a moment, then drifts away, humming.'],
    sex: ['She moves slowly, with her whole body, smiling the entire time.', 'She hums, low in her throat, in time with you.'] },
  gossip: { voice: 0.9, flirt: ['She takes off the big sunglasses to have a better look at you.', 'She mimes locking her lips, then drops the key down her front.'],
    kiss: ['It’s the longest you’ve ever known her to be quiet.', 'She fans herself with one hand and pulls you back with the other.'],
    yes: ['“If you tell anyone about this,” she murmurs, pulling you close, “tell them I was magnificent.”', 'She glances left, glances right, and tugs you behind the nearest corner.'],
    touch: ['“Oh, I’d heard you were good with your hands,” she gasps. “I started that one.”', 'For once she has nothing to say. She just grabs a fistful of your shirt.', 'She claps a hand over her own mouth. Her eyes are enormous above it.'],
    later: ['“People would talk,” she says. “I’d make sure of it. Not today.”', 'She taps the side of her nose, wags a finger, and slips past you.'],
    sex: ['“Oh, I’m never telling anyone about this. Don’t stop.”', '“They said you were good. Oh, God, you’re so good.”', 'Her earrings swing in time, and then faster.', 'She presses her lips together to keep quiet. It doesn’t work even slightly.'] },
  nurse: { voice: 0.4, flirt: ['The corner of her mouth goes up. She drinks her coffee to cover it.', 'She lets her shoulder rest against yours and doesn’t take it back.'],
    kiss: ['She sinks into it with a groan, and lets you hold all of her weight.', 'Her hand slides to the side of your neck and stays on your pulse.'],
    yes: ['“I’ve got ten minutes and no patience.” She draws you in by the front of your shirt.', 'She rolls her neck, exhales, and lets herself fall gently against you.'],
    touch: ['She lets her head fall back. “That’s the first thing all week that’s made my shoulders drop.”', 'The tension goes out of her shoulders, one side and then the other.', 'She slides her hands up under your shirt, warm and very sure.'],
    later: ['“I’m asleep on my feet,” she says, leaning on you briefly. “Try me when I’m conscious.”', 'She leans on you for three slow breaths, pats your arm, and straightens up.'],
    sex: ['Every knot in her shoulders lets go, one after another.', 'Her back bows, and her hair finally comes all the way loose.'] },
  neglected: { voice: 0.35, flirt: ['She smooths her dress, glances up, and forgets what she was doing.', 'A smile starts, stops as if waiting for permission, and then goes all the way.'],
    kiss: ['She holds quite still at first. Then both her hands come up and hold you there.', 'She keeps her eyes closed for a while after, as though it might still be going on.'],
    chat: ['She listens with her whole body, turned towards you, tea going cold in her hands.', 'She straightens a cushion beside her, and then pats it for you to sit.', 'Her eyes stay on you a moment after you’ve finished, hoping for more.'],
    yes: ['She goes very still, then folds into you. “Yes,” she says. “God, yes. Please.”', 'She freezes, looks at you as if checking it’s real, and closes the gap in one step.'],
    touch: ['“Nobody’s touched me like that in years,” she says, and holds your hand in place with both of hers.', 'Her eyes shine. She leans into every inch of your hand.', 'A shiver runs right through her, and she pulls your arms tighter round her.'],
    later: ['She touches your cheek. “I like that you want to. Let me get used to it.”', 'She holds your hand against her collarbone a moment, then gives it back to you.'],
    sex: ['She keeps her eyes wide open, as though she might miss something.', 'Her whole body reaches for you each time you draw back.'] },
  divorcee: { voice: 0.8, flirt: ['She throws her head back and laughs, and her hand lands on your knee.', 'She reapplies the red lipstick, slowly, without a mirror, looking at you.'],
    kiss: ['She leaves red lipstick on you and looks extremely pleased about it.', 'She walks you backwards until there’s a wall, still kissing you.'],
    yes: ['“That’s going on the list,” she says, and drags you closer by the belt loops.', 'She plants a hand on the wall beside your head and boxes you in, eyebrows raised.'],
    touch: ['She laughs out loud, then covers her own mouth. “Keep going. I’m making up for nineteen years.”', 'She shimmies closer, grinning, and drags your hand lower.', 'She lets out a long, shaky breath and grips your shoulders.'],
    later: ['“Hold that thought, handsome. I’m not in the mood, and I love that I can say so.”', 'She smacks you lightly on the ass and saunters away.'],
    sex: ['“Nineteen years, and nobody ever did that.”', '“Right there, handsome. Don’t you dare move.”', 'She stretches, taking up all the room she wants.', 'She laughs, gasps, and laughs again, lipstick everywhere.'] },
  queenbee: { voice: 0.55, flirt: ['The clipboard comes up to hide her mouth. It doesn’t hide her eyes.', 'She straightens her pearls, though they were straight.'],
    kiss: ['She corrects the angle of your chin with one finger, and then it’s perfect.', 'She smooths her hair afterwards. Her hand isn’t quite steady.'],
    yes: ['She sets the clipboard down, carefully, face to the wall. “You have my full attention.”', 'She checks the corridor, checks her watch, and backs you firmly against the wall.'],
    touch: ['“This breaks at least four building rules,” she says unsteadily. “Continue.”', 'A single hair comes loose from its pin. She lets it.', 'Her pearls click softly as her breathing quickens.'],
    later: ['“There’s a time and a place,” she says. Her eyes add that she’s considering both.', 'She straightens your collar, then hers, and puts a proper distance between you.'],
    sex: ['“Left. Slower. Yes. There. Right there.”', '“Don’t stop,” she manages. “That’s an order.”', 'She shows you what she wants with small tilts of her hips, and her breath catches every time you get it right.', 'Her pearls have swung round to her back, and she hasn’t noticed.'] },
  devout: { voice: 0.2, flirt: ['Colour rises above her high collar. She doesn’t look away.', 'Her fingers close round the pendant, and she takes a small step nearer.'],
    kiss: ['She kisses you softly, eyes shut tight, and then not softly at all.', 'She lets out a long breath against your cheek and holds you where you are.'],
    chat: ['She folds her hands and listens, and the stern line of her mouth slowly gives up.', 'She pours you more tea without being asked, and turns the cup so the handle faces you.', 'She looks down to hide a smile, and takes a moment to put it away.'],
    yes: ['Her hand goes to her pendant, then to your chest, and pulls. “I’ve decided,” she says. “I want to.”', 'She closes her eyes for the length of a breath. When she opens them, she’s already moving towards you.'],
    touch: ['She buries her face in your shoulder. “Don’t stop,” she says, quite clearly. “I’m not sorry.”', 'She undoes the top button of her high collar herself, and tips her head to give you her throat.', 'Her hands, folded a moment ago, are now tight in your hair.'],
    later: ['“Not now,” she says, warm in the face. “I’d want to be sure of myself.”', 'She lays her palm against your chest, keeps it there, and gently steps back.'],
    sex: ['Her lips move without a sound. It might be a prayer, and it might not.', 'Her head falls back, the pendant bright against her flushed skin.'] },
  fitness: { voice: 0.5, flirt: ['She rolls her shoulders and plants her feet, eyes shining.', 'She checks her pulse, frowns at the number, and grins at you.'],
    kiss: ['She kisses like there’s a clock running and she intends to beat it.', 'She lifts you clean off the floor for a second, just because she can.'],
    yes: ['“About time.” She has you against the wall before you’ve finished moving.', 'She bounces once on her toes, grabs your hips, and hauls you in.'],
    touch: ['“Hundred and forty,” she pants, two fingers on her own pulse. “Push it higher.”', 'The muscles in her stomach jump under your fingers.', 'She pushes back against your hands, testing how strong you are.'],
    later: ['“I’m mid-programme,” she says, bouncing on her toes. “Rest day’s coming.”', 'She claps you on the shoulder and jogs backwards, eyes bright.'],
    sex: ['“Come on. One more. Don’t quit on me.”', '“Is that all you’ve got?” she pants, grinning.', 'Every muscle in her stomach stands out as she moves.', 'She’s shaking, and she still doesn’t slow down.'] },
  widow: { voice: 0.65, flirt: ['She turns the stem of her glass between two fingers and looks at your mouth.', 'She crosses one silk knee over the other, in no hurry whatever.'],
    kiss: ['She kisses you unhurriedly, with a great deal of experience.', 'She lays one finger on your lips, smiles, and replaces it with her mouth.'],
    yes: ['“Darling, I thought you’d never.” She takes off the dark glasses and draws you in by the tie you aren’t wearing.', 'She sets down her glass, crooks one finger, and lets you come to her.'],
    touch: ['“Slower,” she says, eyes closed. “One should never rush the good ones.”', 'She turns her face aside to offer you her neck, eyes half shut.', 'Silk slides under your palms. She sighs, and slides with it.'],
    later: ['“Patience, darling. I like to be looked forward to.”', 'She trails a fingertip down your chest, stops at the last button, and withdraws it.'],
    sex: ['“Oh, darling. There you are.”', '“Mm. Again, and take your time.”', 'She moves with maddening patience, watching what it does to you.', 'Her perfume, her breath and her fingernails all arrive at once.'] },
  performer: { voice: 0.85, flirt: ['She presses the back of her hand to her brow and peeks at you from under it.', 'She lowers her lashes, all of them, by degrees.'],
    kiss: ['She dips you. You’re not sure how. She holds it for the full four beats.', 'She forgets to make it a performance, and it’s much better.'],
    yes: ['“At last, a leading man!” She flings one arm round you and lowers her voice. “Mind the lashes.”', 'She lets the kimono slip from one shoulder and waits, chin high, for you to notice.'],
    touch: ['She gasps, beautifully, and then again, less rehearsed. “Oh. That one was real.”', 'The pose holds for a moment, and then melts against you.', 'Her lashes flutter, and this time it isn’t for effect.'],
    later: ['“The curtain isn’t up yet, my love,” she says, and turns you round by the shoulders.', 'She turns on her heel with a swirl of silk and glances back over her shoulder.'],
    sex: ['“Again,” she gasps. “Oh, again, my love.”', '“Oh, my love, don’t you dare stop!”', 'She arches, throat bare, breasts lifted, and there’s nothing staged about it.', 'Her hand flies to her throat. No sound comes out at all.'] },
  matchmaker: { voice: 0.7, flirt: ['She goes pink and hunts through her pockets for a sweet she doesn’t need.', 'She pats your arm, and the pat turns into holding on.'],
    kiss: ['She cups your face in both hands, and her lips part under yours.', 'She sighs into it, and her glasses steam up.'],
    yes: ['“Well,” she says, pink, and puts her cardigan aside. “I did say you needed somebody.”', 'She pats her hair, looks at you for a long moment, and takes both your hands.'],
    touch: ['“Oh, my,” she says, holding on to your arms. “I’ve been matching the wrong people.”', 'She goes soft against you, one hand spread over your heart.', 'Her cardigan slides off her shoulders and neither of you picks it up.'],
    later: ['“Down, dear,” she says kindly, and gives you a sweet.', 'She tucks a stray thread back into your cuff and steps away, dimpling.'],
    sex: ['“Oh, you dear, dear man.”', '“Oh, that’s good,” she breathes, and pulls you closer.', 'Her glasses are fogged, and she has no intention of wiping them.', 'She makes a small, astonished moan, and then a louder one.'] },
  icequeen: { voice: 0.1, flirt: ['She takes off one glove, looks at it, and doesn’t put it back on.', 'She doesn’t smile. She does move her chair a little closer to yours.'],
    kiss: ['Her mouth is cool, and then it isn’t.', 'She stands perfectly straight, and her fingers tighten on your sleeve, and her lips open.'],
    chat: ['She says nothing. She does turn her chair to face you.', 'She inclines her head by about a centimetre. You’ve learned that’s a lot.', 'She pours a second cup and slides it across, looking out of the window.'],
    yes: ['She takes off one glove, finger by finger, and lays the bare hand against your neck. “Come here.”', 'She doesn’t move away. Then, very slowly, she leans in until her cheek touches yours.'],
    touch: ['A sound escapes her. She looks as surprised as you are. “Again,” she says.', 'Her eyes close. Her gloved hand tightens on your arm until it almost hurts.', 'She stays perfectly upright, except for her breath, which gives her away.'],
    later: ['“No,” she says, and then, after a moment, “Not today.” It’s practically a promise.', 'She looks at you for a long while, then steps round you, her sleeve brushing yours.'],
    sex: ['Her control goes by inches: her hands, then her breath, then her eyes.', 'A flush spreads down her throat, the only part of her she can’t order about.'] },
  latebloomer: { voice: 0.7, flirt: ['She claps a hand to her cheek and finds it hot, and looks thrilled.', 'She stands a little taller and tosses the haircut she did herself.'],
    kiss: ['She kisses you, stops to grin, and kisses you again.', 'She keeps one eye open for the first second, so as not to miss it.'],
    yes: ['“Oh! Are we? Here?” She beams and pulls you in. “Yes. Absolutely yes.”', 'She looks down at how close you are, looks up, and beams. Then she closes the rest of it.'],
    touch: ['“That’s going in the jar,” she says breathlessly, and guides your hand back.', 'She watches your hand the whole way, fascinated, and shivers when it lands.', 'Goosebumps race up her arms. She holds one out to show you, delighted.'],
    later: ['“I’m going to say no today,” she says, pleased with herself. “But I liked being asked.”', 'She gives your hand a firm, happy squeeze and hands it back to you.'],
    sex: ['“Oh, that’s new. Do that again!”', '“Why did nobody tell me?”', 'She tries something new, likes it, and does it again.', 'Her toes curl. She laughs without any sound.'] },
};
// Kinks: [exhibitionist, voyeur], the centre each character is rolled around, 0 to 100. From KINKY up it changes how they behave.
const KINKY = 60;
const KINKS = {
  overachiever: [30, 45], party: [75, 45], artist: [20, 80], influencer: [85, 25], newcomer: [25, 50], newlywed: [50, 50], shark: [50, 45], freespirit: [80, 65], gossip: [35, 90], nurse: [25, 45],
  neglected: [55, 35], divorcee: [65, 45], queenbee: [30, 65], devout: [35, 60], fitness: [70, 35], widow: [55, 70], performer: [90, 40], matchmaker: [20, 75], icequeen: [25, 70], latebloomer: [60, 50],
  workaholic: [15, 30], charmer: [55, 40], jealous: [15, 45], easygoing: [60, 65], gymbro: [80, 25], observer: [10, 85], cheat: [45, 45], romantic: [20, 30], oblivious: [25, 15], goodnatured: [20, 25], idiot: [50, 35],
};
// Masochism, 0 to 100, the centre each character is rolled around; men default to 30. From KINKY up she likes it to hurt a little.
const MASO = { overachiever: 68, party: 35, artist: 62, influencer: 40, newcomer: 40, newlywed: 52, shark: 40, freespirit: 35, gossip: 35, nurse: 40, neglected: 50, divorcee: 42, queenbee: 72, devout: 76, fitness: 58, widow: 45, performer: 40, matchmaker: 60, icequeen: 72, latebloomer: 45 };
// The buttoned-up ones. A masochist among them is repressed(): she hides it, and a light touch undoes her once she's worked up.
const PRIM = ['overachiever', 'artist', 'queenbee', 'devout', 'matchmaker', 'icequeen'], masochist = n => n.g === 'f' && n.maso >= KINKY, repressed = n => masochist(n) && PRIM.includes(n.per), noSmack = n => n.noSpank && n.maso < 35;
// How easily an exhibitionist of each personality says yes to an advance, added to her openness() in sim.js. Below KINKY it does nothing.
const EASY = { overachiever: 0, party: 20, artist: -8, influencer: 4, newcomer: 0, newlywed: 0, shark: 4, freespirit: 22, gossip: 4, nurse: 2, neglected: 12, divorcee: 18, queenbee: -6, devout: -12, fitness: 10, widow: 10, performer: 16, matchmaker: -4, icequeen: -15, latebloomer: 14 };
// Dominance, 0 to 100: who likes to lead. Everyone else is around 50.
const DOM = { overachiever: 55, artist: 20, influencer: 45, newcomer: 30, newlywed: 40, shark: 85, freespirit: 55, gossip: 45, nurse: 55, neglected: 25, divorcee: 65, queenbee: 85, devout: 30, fitness: 80, widow: 70, performer: 65, matchmaker: 35, icequeen: 75, latebloomer: 40 };
// An exhibitionist choosing to show herself to you, by manner: here with you, at her window, and once you've looked.
const SHOW = {
  charming: ['She holds your eye and starts on her buttons, one at a time, waiting after each to see if you’ll stop her.', 'She sees you, smiles, and draws the curtain open instead of closed.', 'She turns once, slowly, as though you’d asked for a second opinion.'],
  funny: ['She wiggles her eyebrows, takes hold of her hem, and lifts it an inch. Then another. She’s waiting for you to say when.', 'She spots you, waves, and does a slow twirl out of her robe.', 'She takes a bow, pink in the face and thoroughly pleased.'],
  gentle: ['She takes a breath, lets one strap slide off her shoulder, and looks up to see whether you’re watching.', 'She notices you. Her hand goes to the curtain, rests there, and leaves it open.', 'She stands very still under your eyes, glowing.'],
  confident: ['She steps back to where the light is better and undoes the first button. Her chin lifts. It’s an invitation.', 'She looks straight across at you and leaves the light on.', 'She lets you look for exactly as long as she likes, and she likes it for a while.'],
  mysterious: ['Without a word she loosens her collar, and then the rest, slowly, her eyes never leaving yours.', 'She stands at the glass until she’s sure you’ve seen her. Only then does she begin to undress.', 'She lets the silence stretch, and lets you fill it by looking.'],
};
// How she takes being walked in on, by manner.
const CAUGHT = {
  charming: 'She smooths her clothes and wishes them a lovely evening.', funny: 'She gets the giggles and has to hold on to you.', gentle: 'She hides her face in your shoulder until they’ve gone.', confident: 'She holds their eye until they look away first.', mysterious: 'She’s gone before the door has finished closing.',
};

const TOPICS = {
  work: ['work', 'You compare the worst meeting you’ve each survived.', 'You ask about the job, and get the honest version.'],
  food: ['food', 'You argue about the best cheap dinner within walking distance.', 'You swap recipes that are mostly butter.'],
  music: ['music', 'You trade the songs you’d be embarrassed to be caught humming.', 'You talk about the last concert that was worth the queue.'],
  films: ['films', 'You disagree happily about an ending.', 'You try to name an actor for five minutes and fail together.'],
  travel: ['travel', 'You talk about places you’d go tomorrow, given a bag and an hour.', 'You swap stories of the worst hotel you’ve ever stayed in.'],
  fitness: ['fitness', 'You compare aches, and how you came by them.', 'You admit how long it’s been since you ran for anything but a bus.'],
  art: ['art', 'You talk about a picture neither of you understood but both remember.', 'You argue over whether the lobby mural is a horse.'],
  books: ['books', 'You confess to the classics you’ve only pretended to read.', 'You trade the last lines you’ve underlined.'],
  neighbours: ['the neighbours', 'You go through the building floor by floor, with sound effects.', 'You compare theories about the noise on six.'],
  love: ['love', 'You talk about first loves, and what they got wrong.', 'You both admit what you noticed first about the last person you fell for.'],
  home: ['home', 'You talk about the rooms you grew up in.', 'You compare what you’ve each hung on the walls, and why.'],
  nightlife: ['nightlife', 'You rank the bars nearby by how sticky the floor is.', 'You trade stories that begin “it was only going to be one drink”.'],
};
const VIBES = { charming: 'smooth charm', funny: 'a sense of humour', gentle: 'a gentle manner', confident: 'confidence', mysterious: 'a bit of mystery' };
