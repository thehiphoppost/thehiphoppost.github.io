// THE HIP HOP POST: written articles (features, reviews, retro, artists to watch).
// Add a new article by copying a block to the TOP. "yt" is an official YouTube video used for the cover/embed.
// score: our own Post Score, 0 to 10 in half points (10 Certified Classic, 8+ Essential, 6+ Solid, 4+ Mixed, below 4 Skip).
// Crime & Politics: type "Crime & Politics", art = short text for the type-led cover (no photos), sources = [[title,url],...] listed at the bottom.
// explicit: true = uncensored editorial (strong language). Shows an "Explicit" label and lists it under Uncensored.
// body: array of paragraphs. Use "## " at the start of a paragraph for a subheading.

const ARTICLES = [
  { id:"lyrics-are-not-confessions", type:"Crime & Politics", kicker:"EDITORIAL", art:"LYRICS ≠ CONFESSIONS", date:"Dec 18, 2026", read:"5 min",
    head:"Lyrics Are Not Confessions. The Law Should Say So Everywhere.",
    dek:"California put limits on rap lyrics as courtroom evidence four years ago. The YSL case showed why the rest of the country needs to catch up.",
    body:[
      "## What we know",
      "On September 30, 2022, California Gov. Gavin Newsom signed AB 2799, the Decriminalizing Artistic Expression Act, after it passed both houses of the Legislature unanimously. The law covers creative expression broadly, not only rap, and requires a hearing outside the jury's presence before prosecutors can use an artist's work as evidence against them. [1] [2] [3]",
      "In Atlanta, Fulton County prosecutors built their racketeering case against Young Thug (Jeffery Williams) and other YSL defendants partly on lyrics, social media posts and images, which they described as overt acts in furtherance of a conspiracy. [4]",
      "On October 31, 2024, Williams entered a non-negotiated plea of guilty and no contest to several charges. Judge Paige Reese Whitaker sentenced him to time served and 15 years of probation, and barred him from metro Atlanta for the first 10 years, with some exceptions. [4] [5] Because he pleaded, no jury ever ruled on whether his songs proved anything.",
      "At the federal level, Reps. Hank Johnson and Jamaal Bowman introduced the Restoring Artistic Protection (RAP) Act in 2022, and it was reintroduced in 2023. It would limit the use of an artist's creative work as evidence in federal cases. [6] [7] We could find no record of it passing either chamber of Congress.",
      "## Our take",
      "Opinion. Rap is the only genre where the audience is routinely told the artist must mean every word literally. Nobody reads a crime novelist's books into the record as a confession. Nobody calls a country singer's murder ballad a signed statement. When the same logic lands only on Black and brown artists making rap, it isn't a neutral rule of evidence. It's a stereotype with a gavel.",
      "That doesn't mean a lyric can never matter. If a verse describes a specific, non-public detail of a specific crime, a judge should be allowed to weigh it. California's law gets the order of operations right: a judge decides first, away from the jury, whether the words are literal and actually relevant, before twelve strangers hear a beat played as a threat.",
      "The YSL case ended without a verdict on any of this, and that's the problem. The question of whether songs are evidence was argued in public for nearly two years, chilled a generation of artists, and was never answered. Every state should adopt California's standard, and Congress should stop sitting on the RAP Act. Artists deserve to know the rules before they write the next verse."
    ],
    sources:[
      ["Grammy.com: Gov. Newsom signs AB 2799","https://www.grammy.com/news/rap-act-signing-gavin-newsom-decriminalizing-artistic-expression-ab-2799-creators/"],
      ["Rolling Stone: California bill limiting rap lyrics as evidence signed into law","https://www.rollingstone.com/music/music-news/california-bill-banning-rap-lyrics-as-evidence-heads-to-governor-1234579851/"],
      ["FIRE: California law restricts use of artistic expression as evidence","https://thefire.org/news/music-our-ears-california-law-restricts-use-artistic-expression-evidence-criminal-trials"],
      ["NPR: Young Thug pleads guilty in YSL trial","https://www.npr.org/2024/10/31/nx-s1-5174207/young-thug-guilty-plea-ysl-trial"],
      ["NBC News: Young Thug released after changing plea","https://www.nbcnews.com/news/us-news/young-thug-changes-plea-guilty-georgias-longest-running-criminal-trial-rcna177873"],
      ["Rolling Stone: Democrats propose the RAP Act","https://www.rollingstone.com/music/music-news/law-bans-lyrics-as-evidence-1389042/"],
      ["The Fader: RAP Act returns to the House floor","https://www.thefader.com/2023/04/27/rap-act-returns-to-house-floor"]
    ]},
  { id:"takeoff-four-years-waiting", type:"Crime & Politics", kicker:"HOUSTON", art:"11.01.22", date:"Dec 18, 2026", read:"4 min",
    head:"Four Years Later, Takeoff's Family Is Still Waiting",
    dek:"The murder trial in the Houston shooting that killed the Migos rapper has been pushed to April 2027. Justice delayed is still justice owed, to everyone in that courtroom.",
    body:[
      "## What we know",
      "Kirsnick Khari Ball, known to the world as Takeoff of Migos, was 28 when he was shot and killed at about 2:40 a.m. on November 1, 2022, at a private party at a Houston bowling alley. Police said the shooting followed an argument after a dice game, and described Takeoff as a bystander who was not part of it. [1] [2]",
      "Patrick Xavier Clark is charged with murder. He has pleaded not guilty, and his attorneys say he did not fire the fatal shots. He has been free on a $1 million bond. [1] [2]",
      "Jury selection had been set for November 5, 2026. Harris County court records now show the trial reset to April 15, 2027. Defense attorney Kent Schaffer cited scheduling conflicts on both sides and a large amount of evidence recently turned over by the state that Clark's previous lawyer had not reviewed. [1] [3]",
      "## Our take",
      "Opinion. Delays happen, and a man accused of murder has every right to a lawyer who has actually read the evidence. The presumption of innocence isn't a technicality. It's the whole point. We aren't here to try Patrick Clark in a headline, and nobody else should either.",
      "But four and a half years is a long time for a family to wait for answers in a killing that happened in front of a room full of people. Every reset is another holiday, another anniversary, another round of strangers online turning a man's death into content.",
      "Houston should treat this like what it is: one of the most significant cases in the city's music history. That means the court holding April 15 unless there's a reason that serious, and the rest of us remembering Takeoff as the artist he was, not as a case number. Rest easy, Take."
    ],
    sources:[
      ["Complex: Takeoff murder trial pushed to April 2027","https://www.complex.com/music/a/treyalston/takeoff-murder-trial-patrick-xavier-clark-2027"],
      ["Vice: Major twist in Takeoff murder case days before trial","https://www.vice.com/en/article/major-twist-in-takeoff-murder-case-just-days-before-trial-was-set-to-begin/"],
      ["Rolling Out: Takeoff trial delay, what changed","https://rollingout.com/2026/11/09/takeoff-trial-new-date/"]
    ]},
  { id:"megan-verdict-stop-the-jokes", type:"Crime & Politics", kicker:"EDITORIAL", art:"BELIEVE THE VERDICT", date:"Dec 17, 2026", read:"4 min",
    head:"A Jury and an Appeals Court Agreed. Stop Making Megan the Punchline.",
    dek:"Tory Lanez was convicted in the shooting of Megan Thee Stallion, and his appeal was rejected. The culture still owes her better than conspiracy theories.",
    body:[
      "## What we know",
      "On December 23, 2022, a Los Angeles jury convicted Tory Lanez (Daystar Peterson) of three felonies in the July 2020 shooting that injured Megan Thee Stallion: assault with a semiautomatic firearm, having a loaded, unregistered firearm in a vehicle, and discharging a firearm with gross negligence. [1]",
      "On August 8, 2023, Los Angeles County Superior Court Judge David Herriford sentenced him to 10 years in state prison. His request for bail while he appealed was denied. [2]",
      "On November 12, 2025, the California Court of Appeal affirmed his convictions and his 10-year sentence, rejecting the defense's claims of trial error. [3] [4]",
      "## Our take",
      "Opinion. This case has been through a jury, a sentencing judge and an appeals court. At some point, \"I'm just asking questions\" stops being curiosity and becomes a choice to disbelieve a woman who was shot.",
      "The way parts of hip-hop treated Megan through all of this was ugly: jokes, memes, whole comment sections built on the idea that she must be lying. Black women in this culture are too often asked to prove they were hurt, and then punished for saying so. That pattern is older than this case, and it will outlast it unless people call it out.",
      "You can like Tory Lanez's music. You can believe in redemption, and that people who serve their time deserve a path back. What you can't do, honestly, is pretend the record says something it doesn't. The courts have spoken twice. The least the culture can do is stop making the victim the punchline."
    ],
    sources:[
      ["PBS NewsHour (AP): Jury finds Tory Lanez guilty in Megan Thee Stallion's shooting","https://www.pbs.org/newshour/arts/jury-finds-tory-lanez-guilty-in-megan-thee-stallions-shooting"],
      ["Rolling Stone: Tory Lanez denied bail in Megan Thee Stallion shooting","https://www.rollingstone.com/music/music-news/tory-lanez-denied-bail-megan-thee-stallion-shooting-1234823511/"],
      ["News4Jax (AP): Court denies Tory Lanez's appeal","https://www.news4jax.com/entertainment/2025/11/12/court-denies-rapper-tory-lanezs-appeal-of-his-conviction-in-megan-thee-stallion-shooting/"],
      ["Complex: Tory Lanez's appeal denied","https://www.complex.com/music/a/alex-ocho/tory-lanezs-appeal-denied-in-megan-thee-stallion-shooting-case"]
    ]},
  {"id": "new-albums-week-dec-18-2026", "type": "Album Review", "kicker": "NEW THIS WEEK", "yt": "kucLcpuwcY4", "vdate": "2026-12-07T02:00:36-08:00", "dur": "PT29M38S", "date": "Dec 18, 2026", "read": "3 min", "head": "New Rap & R&B Albums This Week: Erykah Badu & The Alchemist, Roc Marciano, Chase Shakur", "dek": "The projects worth your time this week. Full scored reviews land after we've lived with them.", "body": ["Every week we round up the rap and R&B projects that matter. Here's what dropped. Full scored reviews come after we've given each one real time, not a first-listen hot take.", "## Erykah Badu & The Alchemist: Before The World Blows", "The Queen of neo-soul over one of the most respected producers alive. Soul, jazz and underground rap in one package. If you only press play on one thing this week, make it this one. Their NPR Tiny Desk set is up top.", "## Roc Marciano: Mount Marci II", "Roc Marciano has been the blueprint for the luxury-grime lane for over a decade. Another chapter of dense, coke-rap poetry from the Long Island veteran.", "## Chase Shakur: Katerpillaaa", "The Atlanta R&B singer's Def Jam project. Moody, melodic and built for late nights.", "## Also out", "AMXXR & Pete Rock's DopeBoySoul, Thato Saul's BODESE, and Scarface's live Tiny Desk album: a career-spanning set from the Houston legend.", "Think we missed something? Hit the Submit Music page."]},
  {"id": "retro-illmatic", "type": "Retro Review", "kicker": "QUEENSBRIDGE", "yt": "e5PnuIRnJW8", "vdate": "2009-10-25T02:20:16-07:00", "dur": "PT4M8S", "date": "Dec 18, 2026", "read": "4 min", "score": "10", "verdict": "Ten tracks, no filler, and every beat matches the writing. As close to a flawless rap album as exists.", "head": "Retro Review: Nas, Illmatic (1994)", "dek": "Why Illmatic still sets the standard.", "body": ["Thirty-plus years later, Illmatic is still the measuring stick. Ten tracks, under forty minutes, no skits worth skipping, and a 20-year-old Nas writing like a veteran novelist.", "## The Production", "DJ Premier, Pete Rock, Large Professor, Q-Tip and L.E.S. Five of the best producers of the era, and somehow it sounds like one vision: dusty jazz loops, hard drums, Queensbridge at night.", "## The Pen", "\"N.Y. State of Mind\" drops you on the block in the first bar. \"The World Is Yours\" turns hustle into philosophy. \"Memory Lane\" and \"One Love\" show a storyteller who sees everything and wastes nothing.", "## The Verdict", "No fat, no filler, no misses. The rare album that earns every bit of its legend."]},
  {"id": "retro-ready-to-die", "type": "Retro Review", "kicker": "BROOKLYN", "yt": "_JZom_gVfuw", "vdate": "2011-09-06T13:35:35-07:00", "dur": "PT4M13S", "date": "Dec 18, 2026", "read": "4 min", "score": "9", "verdict": "Big's storytelling and flow are untouchable. The skits and a couple of dated, raunchy cuts keep it just short of perfect.", "head": "Retro Review: The Notorious B.I.G., Ready to Die (1994)", "dek": "Why Ready to Die still sets the standard.", "body": ["Ready to Die is a life story told in order: born, hustling, paranoid, rich, haunted. Biggie made it sound effortless.", "## The Flow", "Nobody rode a beat like Big. Conversational, heavy, funny and terrifying in the same verse. \"Gimme the Loot\" has him playing two characters so well you forget it's one man.", "## The Balance", "Puff brought the radio records, \"Juicy\" and \"Big Poppa\"; Easy Mo Bee and the street records kept it grimy. That push and pull is why it worked on the block and on the charts.", "## The Verdict", "A couple of skits drag, but the highs are as high as rap gets. A cornerstone."]},
  {"id": "retro-aquemini-outkast", "type": "Retro Review", "kicker": "ATLANTA", "yt": "drsQLEU0N1Y", "vdate": "2013-04-27T10:51:57-07:00", "dur": "PT4M27S", "date": "Dec 18, 2026", "read": "4 min", "score": "10", "verdict": "Live instruments, Southern storytelling and two MCs at their peak. It sprawls, but every detour pays off.", "head": "Retro Review: OutKast, Aquemini (1998)", "dek": "Why Aquemini still sets the standard.", "body": ["Aquemini is the moment OutKast stopped being a great Southern group and became one of the greatest groups, period.", "## Two Sides", "André is the dreamer, Big Boi the hustler, and on this album they meet in the middle perfectly. \"Da Art of Storytellin' (Pt. 1)\" and the title track show two MCs at their peak, side by side.", "## The Risks", "Harmonica on \"Rosa Parks.\" A live band. Raekwon on \"Skew It on the Bar-B.\" A nine-minute \"Liberation.\" Every risk lands.", "## The Verdict", "Southern, spacey, soulful, and still ahead of its time."]},
  {"id": "retro-voodoo-dangelo", "type": "Retro Review", "kicker": "R&B CLASSIC", "yt": "SxVNOnPyvIU", "vdate": "2009-02-26T03:26:44-08:00", "dur": "PT4M23S", "date": "Dec 18, 2026", "read": "4 min", "score": "9.5", "verdict": "A slow-cooked, groove-first masterpiece. The long, hazy middle stretch will test anyone who isn't fully in.", "head": "Retro Review: D'Angelo, Voodoo (2000)", "dek": "Why Voodoo still sets the standard.", "body": ["Voodoo sounds like a jam session caught on tape, and that's the point. D'Angelo, Questlove, J Dilla's influence: grooves that sit behind the beat and pull you in.", "## The Feel", "Nothing is quantized to death. The drums drag, the bass lags, the vocals float. It's the most human-sounding R&B record of its era.", "## The Songs", "\"Untitled (How Does It Feel)\" is the famous one, but \"Spanish Joint\", \"The Root\" and \"Send It On\" are the reason fans call it a masterpiece.", "## The Verdict", "Slow-burning, deep, and endlessly replayable. Neo-soul's high-water mark."]},
  { id:"artists-to-watch-december-2026", type:"Artists to Watch", kicker:"ON OUR RADAR", yt:"gXQh7ZxmbEM", vdate:"2026-12-16T15:00:14-08:00", dur:"PT2M33S", date:"Dec 18, 2026", read:"4 min",
    head:"3 Artists to Watch Heading Into 2026's Final Stretch",
    dek:"A Houston rapper riding a legend's co-sign, an independent breakout with no label, and an R&B voice on the rise.",
    body:[
      "Every month we pick the artists we think are about to step up. These aren't the names already all over your timeline. They're the ones putting in the work right now.",
      "## Quiet Money Dot (Houston)",
      "If you caught Lil' Keke's \"Can't Stop Swangin\" video this month, you already heard him. Quiet Money Dot holds his own next to a Screwed Up Click original, and he didn't wait around: days later he dropped his own official video, \"Sermons and Parades.\" Landing a feature next to a Houston legend and following it with solo work is how you turn a co-sign into a career.",
      "## Johnny Slime",
      "\"The Real Slime\" is an independent release: no major-label machine, no huge rollout, just a record and a video that people kept sharing. That kind of organic run is exactly what labels watch for, and it's why he's on this list.",
      "## Kerina Alex",
      "On the R&B side, Kerina Alex's \"All Night\" is a clean, confident record with a visual to match. R&B is in a moment where new voices can break through fast, and she has the polish to do it.",
      "Independent and want to be considered for next month's list? Submit your official video through our submit page. Every pick on this list comes from artists we found ourselves or who sent their music in."
    ]},
  { id:"retro-ugk-ridin-dirty", type:"Retro Review", score:"9.5", verdict:"The blueprint for Southern rap. The interludes slow the momentum, but the songs themselves don't miss.", kicker:"CLASSIC ALBUM", yt:"eZmoYKEflD0", vdate:"2015-05-02T05:51:06-07:00", dur:"PT5M33S", date:"Dec 17, 2026", read:"5 min",
    head:"Retro Review: UGK's \"Ridin' Dirty\" Is Still the Blueprint for Southern Rap",
    dek:"Pimp C and Bun B made a slow, soulful, street-level masterpiece in 1996, and the South has been building on it ever since.",
    body:[
      "Some albums are popular. Some albums are influential. Then there are the albums that quietly set the rules for an entire region. UGK's \"Ridin' Dirty\" is the third kind.",
      "## Port Arthur to the world",
      "Released in 1996, \"Ridin' Dirty\" came from two Port Arthur, Texas natives: Pimp C, the producer and the voice with all the attitude, and Bun B, one of the most precise rappers the South has ever produced. It got almost no radio push, and it didn't need it. The album moved hand to hand, car to car, and became one of the most respected records in Southern hip-hop.",
      "## The sound",
      "What makes it hold up is Pimp C's production. Instead of copying what New York or Los Angeles were doing, he leaned into live instruments, soul and blues, and a slow, heavy bounce built for riding. It sounds like Texas: hot, patient and a little dangerous.",
      "## The writing",
      "Bun B and Pimp C rap about the street without glamorizing it. There's hustle on this album, but there's also paranoia, loyalty, loss and survival. \"One Day,\" built around a soulful sample, is one of the most honest songs about losing people that rap has ever produced.",
      "## Why it still matters",
      "You can hear \"Ridin' Dirty\" in generations of Southern artists who came after it, in the soulful samples, the slowed-down bounce and the way Texas rappers talk about home. Nearly thirty years later, it still sounds like the future of the South, because in a lot of ways it was.",
      "**Verdict:** Essential. If you only know UGK from features, start here."
    ]},
  { id:"dj-screw-houston-sound", type:"Feature", kicker:"HOUSTON HISTORY", yt:"kg7cThO_vgo", vdate:"2017-11-27T09:57:31-08:00", dur:"PT4M50S", date:"Dec 16, 2026", read:"5 min",
    head:"Slowed Down, Never Stopped: How DJ Screw Built the Houston Sound",
    dek:"From gray tapes sold out of a South Houston house to a sound the whole world borrows, the story of screwed and chopped.",
    body:[
      "Before \"slowed and reverb\" was a TikTok trend, there was DJ Screw.",
      "## The gray tapes",
      "In the early 1990s, Robert Earl Davis Jr., known as DJ Screw, started making mixtapes in South Houston that sounded like nothing else. He slowed records way down, repeated and \"chopped\" lines, and let the beats crawl. The tapes, many of them the now-famous gray tapes, spread across the city, and people lined up at his house to buy them.",
      "## The Screwed Up Click",
      "Screw didn't just remix records. He built a whole movement. The Screwed Up Click (SUC) was the circle of Houston rappers who freestyled on his tapes, including names like Lil' Keke, Big Hawk, Fat Pat, Big Moe, E.S.G. and Z-Ro. Many of their careers started on those tapes.",
      "## Gone too soon",
      "DJ Screw died in 2000, at just 29 years old. But the sound didn't die with him. It became the official sound of Houston: candy paint, slabs, swangas and syrup-slow beats.",
      "## The legacy, live in 2026",
      "Just this month, Lil' Keke, one of the original SUC voices, dropped \"Can't Stop Swangin\" with Quiet Money Dot, and Paul Wall pulled up to the video shoot. Thirty years later, Houston is still swangin', and every slowed-down remix on your feed owes something to a DJ from the Southside.",
      "Screw's influence is everywhere. The least we can do is say his name."
    ]},
  { id:"retro-scarface-the-diary", type:"Retro Review", score:"9", verdict:"Scarface's sharpest, darkest writing on a lean tracklist. A couple of beats feel more functional than inspired.", kicker:"CLASSIC ALBUM", yt:"cGwUE0V9Gqw", vdate:"2022-06-09T03:07:19-07:00", dur:"PT4M0S", date:"Dec 15, 2026", read:"4 min",
    head:"Retro Review: Scarface's \"The Diary\" Is Hip-Hop's Darkest Classic",
    dek:"In 1994, Houston's Scarface made an album about death, guilt and the streets that still sounds like no one else.",
    body:[
      "When people list the greatest rappers ever, Scarface's name comes up for one reason: nobody tells the truth about the dark side quite like him. \"The Diary,\" released in 1994 on Houston's Rap-A-Lot Records, is the best proof.",
      "## Who Scarface is",
      "Before going solo, Scarface was the standout voice of the Geto Boys, Houston's most controversial group. On his own, he went somewhere deeper: less shock value, more confession.",
      "## \"I Seen a Man Die\"",
      "The centerpiece is \"I Seen a Man Die,\" a story about a man coming home from prison, trying to change, and not making it. It's not a song that glorifies anything. It's a song that sits with you.",
      "## Why it hits",
      "\"The Diary\" is short, focused and heavy. The production is dark and soulful, and Scarface raps like someone who has thought too long about the things most people try to forget: paranoia, regret and mortality.",
      "**Verdict:** A Houston classic and one of the most important albums in Southern rap. Required listening."
    ]},
  { id:"retro-miseducation-lauryn-hill", type:"Retro Review", score:"9.5", verdict:"Rap and soul fused with real conviction. The classroom interludes and a long back half are the only things holding it back.", kicker:"GOAT TALK", yt:"T6QKqFPRZSA", vdate:"2010-06-23T16:21:30-07:00", dur:"PT3M58S", date:"Dec 14, 2026", read:"4 min",
    head:"Retro Review: \"The Miseducation of Lauryn Hill\" Still Has No Equal",
    dek:"One solo album, five Grammys, and a record that rap and R&B have been chasing ever since.",
    body:[
      "Some artists spend whole careers trying to make one perfect album. Lauryn Hill did it on her first solo try.",
      "## Rap and R&B, no compromise",
      "Released in 1998, after her run with the Fugees, \"The Miseducation of Lauryn Hill\" did something most albums can't: it's a great rap album and a great R&B album at the same time. She raps like a top-tier MC on one song and sings like a soul legend on the next.",
      "## \"Doo Wop (That Thing)\"",
      "The lead single went to No. 1 on the Billboard Hot 100 and became an anthem about self-respect, delivered with a split-screen video that put '60s and '90s Harlem side by side.",
      "## History made",
      "At the 1999 Grammys, Lauryn Hill took home five awards, including Album of the Year. That made it the first hip-hop album ever to win the top prize.",
      "**Verdict:** A perfect album. If R&B and rap had to send one record into space, it might be this one."
    ]},
];
