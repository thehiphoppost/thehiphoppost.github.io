// THE HIP HOP POST: written articles (features, reviews, retro, artists to watch).
// Add a new article by copying a block to the TOP. "yt" is an official YouTube video used for the cover/embed.
// body: array of paragraphs. Use "## " at the start of a paragraph for a subheading.

const ARTICLES = [
  { id:"artists-to-watch-december-2026", type:"Artists to Watch", kicker:"ON OUR RADAR", yt:"gXQh7ZxmbEM", date:"Dec 18, 2026", read:"4 min",
    head:"3 Artists to Watch Heading Into 2026's Final Stretch",
    dek:"A Houston rapper riding a legend's co-sign, an independent breakout with no label, and an R&B voice on the rise.",
    body:[
      "Every month we pick the artists we think are about to step up. These aren't the names already all over your timeline. They're the ones putting in the work right now.",
      "## Quiet Money Dot (Houston)",
      "If you caught Lil' Keke's \"Can't Stop Swangin\" video this month, you already heard him. Quiet Money Dot holds his own next to a Screwed Up Click original, and he didn't wait around: days later he dropped his own official video, \"Sermons and Parades.\" Landing a feature next to a Houston legend and following it with solo work is how you turn a co-sign into a career.",
      "## Johnny Slime",
      "\"The Real Slime\" crossed 300,000 views in under a week, independently. No major-label machine, no huge rollout, just a record and a video that people kept sharing. That kind of organic run is exactly what labels watch for, and it's why he's on this list.",
      "## Kerina Alex",
      "On the R&B side, Kerina Alex's \"All Night\" is a clean, confident record with a visual to match. R&B is in a moment where new voices can break through fast, and she has the polish to do it.",
      "Independent and want to be considered for next month's list? Submit your official video through our submit page. Every pick on this list comes from artists we found ourselves or who sent their music in."
    ]},
  { id:"retro-ugk-ridin-dirty", type:"Retro Review", kicker:"CLASSIC ALBUM", yt:"eZmoYKEflD0", date:"Dec 17, 2026", read:"5 min",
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
  { id:"dj-screw-houston-sound", type:"Feature", kicker:"HOUSTON HISTORY", yt:"kg7cThO_vgo", date:"Dec 16, 2026", read:"5 min",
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
  { id:"retro-scarface-the-diary", type:"Retro Review", kicker:"CLASSIC ALBUM", yt:"cGwUE0V9Gqw", date:"Dec 15, 2026", read:"4 min",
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
  { id:"retro-miseducation-lauryn-hill", type:"Retro Review", kicker:"GOAT TALK", yt:"T6QKqFPRZSA", date:"Dec 14, 2026", read:"4 min",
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
