// THE HIP HOP POST: content file
// To add a post, copy one block to the TOP of POSTS and change the fields.
//   id: unique slug | yt: ID after watch?v= (OFFICIAL uploads only)
//   cat: "New Heat" | "R&B" | "H-Town" | "Indie Spotlight" | "Global"
//   featured: true puts it in the homepage lead | sponsored: true = paid feature ("Promoted")

const POSTS = [
  { id:"kodak-picture-me", kicker:"KODAK'S BACK", yt:"NtvF_KPUU-Y", cat:"New Heat", featured:true, date:"Dec 18, 2026", artist:"Kodak Black", title:"Picture Me",
    head:"Kodak Black Drops the Official Video for “Picture Me”", dek:"Kodak keeps the run going with a new visual that's already climbing fast in its first hours." },
  { id:"usher-on-me", kicker:"THE KING RETURNS", yt:"opKbWjsSgNU", cat:"R&B", featured:true, date:"Dec 12, 2026", artist:"USHER", title:"On Me",
    head:"USHER Returns With the “On Me” Video", dek:"The R&B king delivers a polished new visual, passing a million views in under a week." },
  { id:"nba-youngboy-exit", kicker:"NUMBERS DON'T LIE", yt:"mSeXTKI8Dzs", cat:"New Heat", featured:true, date:"Dec 15, 2026", artist:"YoungBoy Never Broke Again", title:"Exit",
    head:"YoungBoy Never Broke Again Shares “Exit” Visual", dek:"YoungBoy's latest official video pulled in millions of views within days." },
  { id:"busta-dilla", kicker:"LEGENDS ONLY", yt:"_JAlxI0YylI", cat:"New Heat", featured:true, date:"Dec 11, 2026", artist:"Busta Rhymes x J Dilla", title:"How The Boss Will Deliver Dirty",
    head:"Busta Rhymes Links With J Dilla's Sound on New Release", dek:"A legend-on-legend moment: Busta rides a J Dilla production on his latest upload." },
  { id:"lil-keke-cant-stop-swangin", kicker:"H-TOWN STAND UP", yt:"rCwH6Ix83ik", cat:"H-Town", featured:true, date:"Dec 12, 2026", artist:"Lil' Keke", title:"Can't Stop Swangin",
    head:"Lil' Keke Keeps Houston Swangin With New Video", dek:"The Screwed Up Click veteran taps Quiet Money Dot for a slab-heavy H-Town visual." },
  { id:"coi-leray-milk-n-cookies", kicker:"HOLIDAY HEAT", yt:"xA7po2VU4IU", cat:"New Heat", date:"Dec 17, 2026", artist:"Coi Leray", title:"Milk N Cookies",
    head:"Coi Leray Serves “Milk N Cookies”", dek:"Coi Leray's newest official video lands just in time for the holidays." },
  { id:"jacquees-spend-the-night", kicker:"LATE NIGHT VIBES", yt:"2P6ua2QPnzM", cat:"R&B", date:"Dec 17, 2026", artist:"Jacquees", title:"Spend The Night",
    head:"Jacquees Wants You to “Spend The Night”", dek:"Jacquees drops a smooth new official video." },
  { id:"fergie-baby-dave-east", kicker:"EAST COAST GRIT", yt:"2kUpXV6E7EE", cat:"New Heat", date:"Dec 13, 2026", artist:"Fergie Baby & Dave East", title:"Devil Around The Corner",
    head:"Fergie Baby and Dave East Team Up on “Devil Around The Corner”", dek:"A gritty East Coast collab with a cinematic visual." },
  { id:"paul-wall-swangin-bts", kicker:"ON SET", yt:"0wYNP3Od-jc", cat:"H-Town", date:"Dec 13, 2026", artist:"Paul Wall", title:"On Set: Can't Stop Swangin",
    head:"Paul Wall Pulls Up to Lil' Keke's Video Shoot", dek:"Go behind the scenes as Houston legends link up on set." },
  { id:"quiet-money-dot-sermons", kicker:"ONE TO WATCH", yt:"gXQh7ZxmbEM", cat:"H-Town", date:"Dec 17, 2026", artist:"Quiet Money Dot", title:"Sermons and Parades",
    head:"Quiet Money Dot Drops “Sermons and Parades”", dek:"The Houston rapper follows his Keke feature with a new solo visual." },
  { id:"sada-baby-z26", kicker:"DETROIT IN THE BUILDING", yt:"L7aX2ovV40A", cat:"New Heat", date:"Dec 12, 2026", artist:"Sada Baby", title:"Z26",
    head:"Sada Baby Is Back With “Z26”", dek:"Detroit's Sada Baby returns with high-energy bars and a new video." },
  { id:"chuckyy-gang-unit", kicker:"NEW VISUAL", yt:"JuuWiHwUi8Q", cat:"New Heat", date:"Dec 16, 2026", artist:"Chuckyy", title:"Gang Unit",
    head:"Chuckyy Shares “Gang Unit” Visual", dek:"Chuckyy's new official video is picking up fast." },
  { id:"johnny-slime-real-slime", kicker:"NO LABEL NEEDED", yt:"73lDwiXYuvA", cat:"Indie Spotlight", date:"Dec 13, 2026", artist:"Johnny Slime", title:"The Real Slime",
    head:"Johnny Slime Breaks Out With “The Real Slime”", dek:"An independent run that crossed 300K views in under a week." },
  { id:"taji-million-dollar-baby", kicker:"CINEMATIC", yt:"XjEdQoSpnZQ", cat:"Indie Spotlight", date:"Dec 16, 2026", artist:"TAJI", title:"Million Dollar Baby",
    head:"TAJI Gets Cinematic on “Million Dollar Baby”", dek:"Houston's TAJI blends alternative R&B with hip-hop on a record about ambition and knowing your worth." },
  { id:"superstar-pride-proof", kicker:"FRESH DROP", yt:"XPvhoJLAplo", cat:"Indie Spotlight", date:"Dec 17, 2026", artist:"Superstar Pride", title:"Proof in the Puddin",
    head:"Superstar Pride Shows “Proof in the Puddin”", dek:"The independent rapper drops a fresh official video." },
  { id:"kerina-alex-all-night", kicker:"R&B ON THE RISE", yt:"dHIjzOSkuts", cat:"R&B", date:"Dec 15, 2026", artist:"Kerina Alex", title:"All Night",
    head:"Kerina Alex Goes “All Night” on New R&B Cut", dek:"A rising R&B voice with a sleek new official video." },
  { id:"step4mine-runnin-man", kicker:"JUST DROPPED", yt:"90kK5TK8v4E", cat:"Indie Spotlight", date:"Dec 18, 2026", artist:"Step4Mine", title:"Runnin Man",
    head:"Step4Mine Drops “Runnin Man”", dek:"The new independent release comes with an official video." },
  { id:"asake-wa", kicker:"GLOBAL SMASH", yt:"-vjrBqk-dNo", cat:"Global", date:"Dec 14, 2026", artist:"Asake", title:"Wa",
    head:"Asake Crosses a Million Views With “Wa”", dek:"The Afrobeats star's latest video went global in days." },
];
