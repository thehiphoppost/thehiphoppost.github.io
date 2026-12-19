// Shared header, footer and helpers for every page.
const SITE = "https://thehiphoppost.com";
const SITE_NAME = "The Hip Hop Post";
const YT_CHANNEL = "https://www.youtube.com/@TheHipHopPost";
// Newest first everywhere. Same-day items keep their order in the data file.
const _ts = d => { const n = Date.parse(d); return isNaN(n) ? 0 : n; };
const newestFirst = arr => { const s = arr.map((x,i)=>[x,i]).sort((a,b)=>_ts(b[0].date)-_ts(a[0].date)||a[1]-b[1]).map(p=>p[0]); arr.splice(0,arr.length,...s); return arr; };
if (typeof POSTS !== "undefined") newestFirst(POSTS);
if (typeof ARTICLES !== "undefined") newestFirst(ARTICLES);

// The Post Score: our own 0-10 scale, in half points.
const SCORE_TIERS = [[10,"Certified Classic"],[8,"Essential"],[6,"Solid"],[4,"Mixed"],[0,"Skip"]];
const scoreTier = s => (SCORE_TIERS.find(([min])=>+s>=min)||SCORE_TIERS[4])[1];
const scoreBadge = (a, big) => a && a.score != null && a.score !== "" ? `<span class="pscore${big?" big":""}" title="Post Score: ${esc(a.score)} out of 10"><b>${esc(a.score)}</b><small>/10</small><i>${esc(scoreTier(a.score))}</i></span>` : "";

// Regions, built from the section each post is filed under.
const REGIONS = {"East":["NY"],"West":["West Coast"],"South":["South","H-Town"],"Midwest":["Midwest"],"Houston":["H-Town"]};
const inRegion = (p, r) => (REGIONS[r]||[]).includes(p.cat);

// Per-page SEO: title, description, canonical, Open Graph, Twitter and JSON-LD.
const OG_DEFAULT = "https://thehiphoppost.com/img/og-default.jpg";
function setMeta({title, desc, path, image, type="website", jsonld}){
  image = image || OG_DEFAULT;
  const full = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Hip-Hop & R&B Videos, Reviews and Culture`;
  const href = SITE + "/" + (path||"");
  document.title = full;
  const set = (sel, attr, key, val) => { if(val==null) return; let m = document.head.querySelector(sel); if(!m){ m = document.createElement(sel.startsWith("link")?"link":"meta"); m.setAttribute(attr,key); document.head.appendChild(m); } m.setAttribute(sel.startsWith("link")?"href":"content", val); };
  set('meta[name="description"]',"name","description",desc);
  set('link[rel="canonical"]',"rel","canonical",href);
  set('meta[property="og:site_name"]',"property","og:site_name",SITE_NAME);
  set('meta[property="og:type"]',"property","og:type",type);
  set('meta[property="og:title"]',"property","og:title",full);
  set('meta[property="og:description"]',"property","og:description",desc);
  set('meta[property="og:url"]',"property","og:url",href);
  set('meta[property="og:image"]',"property","og:image",image);
  set('meta[name="twitter:card"]',"name","twitter:card",image?"summary_large_image":"summary");
  set('meta[name="twitter:title"]',"name","twitter:title",full);
  set('meta[name="twitter:description"]',"name","twitter:description",desc);
  set('meta[name="twitter:image"]',"name","twitter:image",image);
  if (jsonld && !document.querySelector("#ld[data-static]")){ let s = document.getElementById("ld"); if(!s){ s = document.createElement("script"); s.type="application/ld+json"; s.id="ld"; document.head.appendChild(s); } s.textContent = JSON.stringify(jsonld); }
}
const isoDate = d => { const n = _ts(d); return n ? new Date(n).toISOString().slice(0,10) : undefined; };
const PUBLISHER = {"@type":"NewsMediaOrganization","name":SITE_NAME,"url":SITE+"/","logo":{"@type":"ImageObject","url":SITE+"/img/logo.png","width":600,"height":60},"sameAs":[YT_CHANNEL]};
// Accessibility: where a card heading skips a level (h2 -> h4), expose the correct level to assistive tech without changing the visual style.
function fixHeadings(){ let last=0; document.querySelectorAll("h1,h2,h3,h4,h5,[role=heading]").forEach(h=>{ if(h.closest("[hidden]")) return; const own=+(h.tagName[1]||h.getAttribute("aria-level")); let l=own; if(h.dataset.lv) l=own; if(last && own>last+1){ l=last+1; h.setAttribute("role","heading"); h.setAttribute("aria-level",l); } else if(h.getAttribute("role")==="heading" && /^H\d$/.test(h.tagName)){ h.removeAttribute("role"); h.removeAttribute("aria-level"); } last = l; }); }
window.addEventListener("load",()=>{ fixHeadings(); setTimeout(fixHeadings,800); });

// Client-side search over posts.js and articles.js.
function searchAll(q){
  const words = String(q||"").toLowerCase().split(/\s+/).filter(Boolean);
  if(!words.length) return [];
  const hay = x => [x.artist,x.title,x.head,x.dek,x.cat,x.type,x.kicker,(x.body||[]).join(" ")].join(" ").toLowerCase();
  const all = (typeof POSTS!=="undefined"?POSTS.map(p=>({k:"post",x:p})):[]).concat(typeof ARTICLES!=="undefined"?ARTICLES.map(a=>({k:"story",x:a})):[]);
  return all.map(r=>{ const h = hay(r.x), head = String(r.x.head||"").toLowerCase(); let s = 0; for(const w of words){ if(!h.includes(w)) return null; s += head.includes(w)?3:1; } return {...r, s}; })
    .filter(Boolean).sort((a,b)=>b.s-a.s||_ts(b.x.date)-_ts(a.x.date));
}
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const thumb = (yt, q="hqdefault") => `https://i.ytimg.com/vi/${esc(yt)}/${q}.jpg`;
const url = p => `v/${encodeURIComponent(p.id)}/`;
const surl = url;
// Bylines: a real byline field when an item has one, otherwise the staff desk.
const STAFF = "The Hip Hop Post Staff";
const slugify = s => String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const byName = x => (x && x.byline) || STAFF;
const byLink = x => `<a href="writer/${slugify(byName(x))}/">${esc(byName(x))}</a>`;
const artistLinks = p => (p.artists||[]).map(a=>`<a href="artist/${slugify(a)}/">${esc(a)}</a>`).join(", ");
// Times: published is ISO 8601 with the Chicago offset; shown as "Dec 14, 2026 · 3:59 PM CT".
const TZ = "America/Chicago";
const ctDay = d => new Date(d).toLocaleDateString("en-CA",{timeZone:TZ});
const when = x => x.published ? `${esc(x.date)} · ${new Date(x.published).toLocaleTimeString("en-US",{timeZone:TZ,hour:"numeric",minute:"2-digit"})} CT` : esc(x.date);
// Click-to-load YouTube player: a poster until pressed, then the privacy-enhanced embed.
// Discovery embeds: Instagram and TikTok load their official embed only when pressed.
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest(".embed-load"); if(!b) return; const u = b.dataset.url, box = b.parentElement;
  if (b.dataset.platform === "instagram") { box.innerHTML = `<blockquote class="instagram-media" data-instgrm-permalink="${esc(u)}" data-instgrm-version="14"><a href="${esc(u)}">View on Instagram</a></blockquote>`; if (window.instgrm) instgrm.Embeds.process(); else { const s = document.createElement("script"); s.src = "https://www.instagram.com/embed.js"; s.async = true; document.body.appendChild(s); } }
  else { box.innerHTML = `<blockquote class="tiktok-embed" cite="${esc(u)}" data-video-id="${esc(b.dataset.id||"")}"><section><a href="${esc(u)}">View on TikTok</a></section></blockquote>`; const s = document.createElement("script"); s.src = "https://www.tiktok.com/embed.js"; s.async = true; document.body.appendChild(s); } });
const playerHTML = (yt, title) => `<div class="player yt-lite"><button type="button" class="yt-poster" data-yt="${esc(yt)}" data-title="${esc(title)}" aria-label="Play video: ${esc(title)}"><img src="${thumb(yt,"hqdefault")}" alt="" width="480" height="360"><span class="yt-play" aria-hidden="true"></span></button></div>`;
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest(".yt-poster"); if(!b) return; const f = document.createElement("iframe"); f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.yt)}?autoplay=1&rel=0`; f.title = b.dataset.title; f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"; f.allowFullscreen = true; b.replaceWith(f); f.focus(); });
const promo = p => p.sponsored ? '<span class="promo">Promoted</span>' : "";
const xbadge = p => p && p.explicit ? '<span class="xbadge" title="Explicit content">E · Explicit</span>' : "";
const thumbHTML = (p, q) => `<div class="thumb">${xbadge(p)}<img src="${thumb(p.yt,q)}" alt="${esc(p.artist)} – ${esc(p.title)}" width="480" height="360" loading="lazy"><span class="play"></span></div>`;
// Article cover: the YouTube still, or type-led art (Crime & Politics never uses photos).
const isCP = a => a && a.type === "Crime & Politics";
// Designed fallback art: never a blank box. Varies by section (Gossip, Interview, Review, Style, News, C&P, music).
const fbKey = x => { const t = String((x && (x.type||x.cat)) || ""); return isCP(x) ? "cp" : t==="Gossip" ? "gossip" : /^Interview/.test(t) ? "iv" : /Review/.test(t) ? "review" : t==="Style" ? "style" : t==="News" ? "news" : "music"; };
const FB_MIC = '<svg class="fb-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11z"/></svg>';
const FB_NOTE = '<svg class="fb-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3v10.55A4 4 0 1 0 11 17V7h6V3H9z"/></svg>';
const fbArt = (x, cls="") => { x = x || {}; const k = fbKey(x);
  const label = k==="gossip" ? "Rumor Mill" : k==="cp" ? "Editorial" : (x.kicker || x.type || x.cat || "The Post");
  const big = x.art || x.artist || String(x.head||"The Hip Hop Post").split(/\s+/).slice(0,4).join(" ");
  const sc = k==="review" && x.score!=null && x.score!=="" ? `<span class="fb-score"><b>${esc(x.score)}</b><small>/10</small></span>` : "";
  return `<span class="fb fb-${k}${cls?" "+cls:""}" role="img" aria-label="${esc(x.head||big)}"><span class="fb-band"></span>${k==="iv"?FB_MIC:k==="music"?FB_NOTE:""}${sc}<span class="fb-mark">THP<i>.</i></span><small class="fb-k">${esc(label)}</small><b class="fb-t">${esc(big)}</b></span>`; };
// Broken or placeholder YouTube stills (maxres 404s come back as a 120px grey frame): try hq, then swap in fallback art.
const _fbImg = img => { if (img.dataset.fbd) return; const s = img.currentSrc || img.src || "";
  if (/\/maxresdefault\.jpg/.test(s)) { img.src = s.replace("maxresdefault","hqdefault"); return; }
  img.dataset.fbd = "1"; const alt = img.alt || "", parts = alt.split(" – "), host = img.parentElement;
  const x = {artist: parts[1] ? parts[0] : "", head: parts[1] || alt || "The Hip Hop Post", cat: "Video"};
  if (host && host.matches(".thumb,.tc-art,.pk-art,.trk-art")) { img.style.visibility = "hidden"; host.insertAdjacentHTML("beforeend", fbArt(x)); }
  else { const r = img.getBoundingClientRect(), d = document.createElement("span"); d.innerHTML = fbArt(x); const f = d.firstChild; f.style.width = (r.width||img.width||96)+"px"; f.style.height = (r.height||img.height||54)+"px"; f.style.flex = "none"; f.classList.add("fb-sm"); img.replaceWith(f); } };
document.addEventListener("error", e => { const t = e.target; if (t && t.tagName === "IMG") _fbImg(t); }, true);
document.addEventListener("load", e => { const t = e.target; if (t && t.tagName === "IMG" && /ytimg\.com/.test(t.src) && t.naturalWidth > 0 && t.naturalWidth <= 120) _fbImg(t); }, true);
// Site-original reviews and features get the gold Exclusive tag.
const isOriginal = a => a && /^(Album Review|Retro Review|Feature|Artists to Watch)$/.test(a.type||"");
const exTag = a => isOriginal(a) ? '<span class="excl">Exclusive</span>' : "";
// Story picture: an explicit img (official YouTube still or free-licensed photo), else the video still.
const artImg = (a, q="hqdefault") => a ? (a.img ? (q!=="hqdefault" && /ytimg\.com/.test(a.img) ? a.img.replace("hqdefault", q) : a.img) : (a.yt && !isCP(a) ? thumb(a.yt, q) : "")) : "";
const coverHTML = a => artImg(a) ? `<div class="thumb">${xbadge(a)}<img src="${artImg(a)}" alt="${esc(a.head)}" width="480" height="360" loading="lazy"></div>` : `<div class="thumb">${xbadge(a)}${fbArt(a)}</div>`;
const typeClass = a => isCP(a) ? "cp" : a.type.startsWith("Retro") ? "retro" : "";
const hype = p => p.kicker ? `<span class="hype">${esc(p.kicker)}</span>` : "";
const kick = p => `<span class="kick${p.cat==="Indie Spotlight"?" gold":""}">${esc(p.cat)}</span>${promo(p)}`;

const NAV = [["index.html","Home"],["category.html?c=New%20Heat","New Heat"],["category.html?c=R%26B","R&B"],["discover/","Discover"],["category.html?c=NY","NY"],["category.html?c=West%20Coast","West Coast"],["category.html?c=Midwest","Midwest"],["category.html?c=South","South"],["category.html?c=H-Town","H-Town"],["category.html?c=Indie%20Spotlight","Indie Spotlight"],["category.html?c=Latino","Latino"],["category.html?c=Global","Global"],["category.html?c=Beef","Beef"],["category.html?c=Uncensored","Uncensored"],["category.html?c=News","News"],["category.html?c=Gossip","Gossip"],["category.html?c=Interviews","Interviews"],["category.html?c=Style","Style"],["category.html?c=Culture","Culture"],["category.html?c=Sports","Sports"],["category.html?c=Features","Features"],["category.html?c=Reviews","Reviews"],["category.html?c=Retro","Retro"],["category.html?c=Crime%20%26%20Politics","Crime & Politics"],["show.html","The Paradigm Shift"],["chart/","Charts"],["shop.html","Shop"],["gear.html","Gear"],["advertise.html","Advertise"]];
// Main row: News, Gossip, Music, Albums, Videos, Charts, Interviews, Reviews, Regions (dropdown), More (dropdown).
const MAINNAV = [["category.html?c=News","News"],["category.html?c=Gossip","Gossip"],["category.html?c=Music","Music"],["category.html?c=Albums","Albums"],["category.html?c=Videos","Videos"],["chart/","Charts"],["category.html?c=Interviews","Interviews"],["category.html?c=Reviews","Reviews"],["REGIONS","Regions"],["MORE","More"]];
const MORENAV = [["show.html","The Show"],["category.html?c=New%20Heat","New Heat"],["category.html?c=R%26B","R&B"],["category.html?c=Style","Style"],["category.html?c=Culture","Culture"],["category.html?c=Sports","Sports"],["category.html?c=Features","Features"],["category.html?c=Crime%20%26%20Politics","Crime & Politics"],["category.html?c=Retro","Retro"],["discover/","Discover"],["shop.html","Shop"],["gear.html","Gear"]];
const SUB = ["NY","West Coast","South","Midwest","H-Town","Latino","Global","Indie Spotlight","Beef","Uncensored"];
const MORE = ["Home","Advertise"];
// Which main item lights up for a section that is not on the main row.
const NAV_ALIAS = {"The Paradigm Shift":"The Show","New Heat":"Music","R&B":"Music","Features":"News","Crime & Politics":"News","Retro":"Reviews","Album Review":"Albums","Discover":"Music"};
const HAS_EXPLICIT = (typeof POSTS!=="undefined" && POSTS.some(p=>p.explicit)) || (typeof ARTICLES!=="undefined" && ARTICLES.some(a=>a.explicit));
const ICON_SEARCH = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15zm5.4-2.1L21 21"/></svg>';
function renderChrome(active){
  const subs = NAV.filter(([h,t])=>SUB.includes(t) && (t!=="Uncensored" || HAS_EXPLICIT));
  const mainOn = NAV_ALIAS[active] || active, regOn = SUB.includes(active), moreOn = !MAINNAV.some(n=>n[1]===mainOn) && MORENAV.some(n=>n[1]===active||n[1]===mainOn);
  const link = ([h,t], on) => `<a href="${h}"${on?' class="on" aria-current="page"':""}>${esc(t)}</a>`;
  const latest = newestFirst(POSTS.slice()).slice(0,8).map(p=>`<a href="${url(p)}">${esc(p.artist)}: “${esc(p.title)}”</a>`).join("");
  document.getElementById("chrome-top").innerHTML = `
  <a class="skip" href="#main">Skip to content</a>
  <header class="hdr"><div class="wrap hdr-in">
    <a class="brand" href="index.html" aria-label="The Hip Hop Post, home">The Hip Hop<i>Post</i></a>
    <form class="nav-search" action="search.html" role="search">${ICON_SEARCH}<input type="search" name="q" placeholder="Search artists, songs, stories" aria-label="Search The Hip Hop Post"><button type="submit" class="ns-go">Search</button></form>
    <div class="hdr-end">
      <button class="s-btn" type="button" aria-expanded="false" aria-controls="m-sbar" aria-label="Open search">${ICON_SEARCH}</button>
      <a class="btn" href="advertise.html">Get Featured</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span><span></span><span></span></button>
    </div>
  </div>
  <form class="m-sbar" id="m-sbar" action="search.html" role="search" hidden><div class="wrap"><input type="search" name="q" placeholder="Search artists, songs, stories" aria-label="Search The Hip Hop Post"><button class="btn">Go</button></div></form>
  <nav class="mainnav" aria-label="Main"><div class="wrap"><ul>${MAINNAV.map(([h,t])=> h==="REGIONS"
      ? `<li class="dd"><button type="button" class="${regOn?"on":""}" aria-expanded="false" aria-controls="dd-reg">Regions <span aria-hidden="true">▾</span></button><div class="dd-menu" id="dd-reg">${subs.map(n=>link(n, n[1]===active)).join("")}</div></li>`
      : h==="MORE" ? `<li class="dd dd-r"><button type="button" class="${moreOn?"on":""}" aria-expanded="false" aria-controls="dd-more">More <span aria-hidden="true">▾</span></button><div class="dd-menu" id="dd-more">${MORENAV.map(n=>link(n, n[1]===active||n[1]===mainOn)).join("")}</div></li>`
      : `<li>${link([h,t], t===mainOn)}</li>`).join("")}</ul></div></nav>
  </header>
  <div class="p25bar" aria-label="The Post 25 chart"><div class="wrap"><a class="p25-lbl" href="chart/">The Post 25</a><ol class="p25-items" id="p25-items"></ol><a class="p25-all" href="chart/">Full chart <span aria-hidden="true">→</span></a></div></div>
  <div class="latest"><div class="wrap"><b>Latest</b><div class="latest-items" id="latest-items">${latest}</div></div></div>
  <div class="mnav" id="mnav" hidden>
    <form class="m-search" action="search.html" role="search"><input type="search" name="q" placeholder="Search artists, songs, reviews" aria-label="Search The Hip Hop Post"></form>
    <div class="m-cols">
      <div><h2>Sections</h2>${MAINNAV.filter(([h])=>h!=="REGIONS"&&h!=="MORE").concat(MORENAV).map(([h,t])=>link([h,t], t===mainOn||t===active)).join("")}${NAV.filter(([h,t])=>MORE.includes(t)).map(n=>link(n, n[1]===active)).join("")}</div>
      <div><h2>Regions</h2>${subs.map(n=>link(n, n[1]===active)).join("")}</div>
    </div>
    <div class="m-foot"><a class="btn" href="submit.html">Submit Music</a><a class="btn line" href="advertise.html">Advertise</a><a class="btn line" href="${YT_CHANNEL}" target="_blank" rel="noopener">YouTube</a></div>
  </div>`;
  const mb = document.querySelector(".menu-btn"), mn = document.getElementById("mnav");
  const setMenu = open => { mn.hidden = !open; mb.setAttribute("aria-expanded", String(open)); mb.setAttribute("aria-label", open ? "Close menu" : "Open menu"); document.documentElement.classList.toggle("menu-open", open); };
  mb.addEventListener("click", () => setMenu(mn.hidden));
  const dds = [...document.querySelectorAll(".mainnav .dd")];
  const setDD = (dd, open) => { dd.classList.toggle("open", open); dd.querySelector("button").setAttribute("aria-expanded", String(open)); };
  dds.forEach(dd => { const b = dd.querySelector("button");
    b.addEventListener("click", () => { const o = !dd.classList.contains("open"); dds.forEach(x=>setDD(x,false)); setDD(dd, o); });
    dd.addEventListener("focusout", e => { if (!dd.contains(e.relatedTarget)) setDD(dd, false); }); });
  document.addEventListener("click", e => dds.forEach(dd => { if (!dd.contains(e.target)) setDD(dd, false); }));
  const sb = document.querySelector(".s-btn"), sf = document.getElementById("m-sbar");
  const setS = open => { sf.hidden = !open; sb.setAttribute("aria-expanded", String(open)); sb.setAttribute("aria-label", open ? "Close search" : "Open search"); if (open) sf.querySelector("input").focus(); };
  sb.addEventListener("click", () => { if (!mn.hidden) setMenu(false); setS(sf.hidden); });
  document.addEventListener("keydown", e => { if (e.key !== "Escape") return; if (!mn.hidden) { setMenu(false); mb.focus(); } if (!sf.hidden) { setS(false); sb.focus(); } dds.forEach(dd => { if (dd.classList.contains("open")) { setDD(dd, false); dd.querySelector("button").focus(); } }); });
  // The Post 25 strip: top 10 from chart.json, each to its video page.
  chartPosts().then(rows => { const el = document.getElementById("p25-items"); if (!el) return;
    el.innerHTML = rows.slice(0,10).map((r,i)=>`<li><a href="${url(r.p)}"><b>${i+1}</b>${esc(r.p.artist)} – ${esc(r.p.title)} ${r.last==null?'<span class="mv new">New</span>':r.last>i+1?'<span class="mv up" aria-label="up">▲</span>':r.last<i+1?'<span class="mv dn" aria-label="down">▼</span>':'<span class="mv eq">=</span>'}</a></li>`).join(""); });
  const main = document.querySelector("main") || document.getElementById("chrome-top").nextElementSibling;
  if (main && !document.getElementById("main")) { if (main.id) document.querySelector(".skip").href = "#" + main.id; else main.id = "main"; }
  document.getElementById("chrome-bottom").innerHTML = `
  <section class="nl" aria-labelledby="nlh"><div class="wrap">
    <div><h2 id="nlh">The Post, in your inbox.</h2><p>The week's biggest drops and the artists to watch. Every Friday.</p></div>
    <form onsubmit="event.preventDefault();const f=this;fetch('https://formspree.io/f/mnpvbvvo',{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)}).then(r=>{f.innerHTML=r.ok?'<b>You\\'re in. See you Friday.</b>':'<b>Something went wrong. Try again.</b>'}).catch(()=>{f.innerHTML='<b>Something went wrong. Try again.</b>'})"><input type="hidden" name="_subject" value="Newsletter signup"><input type="email" name="email" placeholder="Your email" aria-label="Your email" required><button class="btn">Subscribe</button></form>
  </div></section>
  <footer class="ftr"><div class="wrap">
    <div class="cols">
      <div><a class="brand" href="index.html">The Hip Hop<i>Post</i></a><p class="about">New hip-hop and R&amp;B, the biggest drops, and the independent artists who deserve the same spotlight. Official videos only.</p><div class="social"><a class="btn line" href="${YT_CHANNEL}" target="_blank" rel="noopener" style="color:#fff;border-color:#444">YouTube</a><a class="btn" href="submit.html">Submit Music</a></div></div>
      <div><h2>Sections</h2>${NAV.slice(1,12).map(([h,t])=>`<a href="${h}">${esc(t)}</a>`).join("")}</div>
      <div><h2>Artists</h2><a href="submit.html">Submit Music</a><a href="free-promo/">Get Featured Free</a><a href="artists/">Artist Directory</a><a href="vote/">Vote: THP Top 10</a><a href="discover/">Discover</a><a href="advertise.html">Get Featured</a><a href="advertise.html#ads">Advertise</a></div>
      <div><h2>The Post</h2><a href="about.html">About</a><a href="show.html">The Paradigm Shift</a><a href="shop.html">Shop</a><a href="gear.html">Gear</a><a href="about.html#contact">Contact</a><a href="search.html">Search</a><a href="chart/">The Post 25</a><a href="releases/">Release Friday</a><a href="feed.xml">RSS</a></div>
    </div>
    <div class="legal"><span>© ${new Date().getFullYear()} The Hip Hop Post. All rights reserved.</span><span>All videos are embedded from their official sources. Paid features are labeled "Promoted."</span><span class="legal-links"><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms of Use</a></span></div>
  </div></footer>
  <a class="totop" href="#top" aria-label="Back to top">↑</a>`;
  if (!document.getElementById("top")) document.body.id = document.body.id || "top";
  const tt = document.querySelector(".totop");
  tt.addEventListener("click", e => { e.preventDefault(); window.scrollTo({top:0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); });
  const onScroll = () => tt.classList.toggle("show", scrollY > 1200);
  addEventListener("scroll", onScroll, {passive:true}); onScroll();
}
// Card family, shared by every page: standard card, list row with thumb, numbered row (trendLI below).
const postCard = (p, h="h3") => `<a class="card" href="${url(p)}">${thumbHTML(p)}<span class="kick">${esc(p.cat)}</span>${promo(p)}<${h}>${esc(p.head)}</${h}><span class="meta">${esc(p.date)}</span></a>`;
const storyCard = (a, h="h3", dek=true) => `<a class="card" href="${surl(a)}">${coverHTML(a)}${exTag(a)}<span class="type ${typeClass(a)}">${esc(a.type)}</span><${h}>${esc(a.head)}</${h}>${scoreBadge(a)}${dek?`<p>${esc(a.dek)}</p>`:""}<span class="meta">${esc(a.date)}${a.read?` · ${esc(a.read)} read`:""}</span></a>`;
const rowItem = p => `<li class="row-item"><a href="${url(p)}"><img src="${thumb(p.yt,"mqdefault")}" alt="" width="112" height="63" loading="lazy"><span><span class="kick">${esc(p.cat)}</span><b>${esc(p.head)}</b><span class="meta">${esc(p.date)}</span></span></a></li>`;
// ---- Round 7 helpers: chart-ordered trending, carousels, share bar, related stories, get-featured box ----
let _chartP;
// The Post 25 order from chart.json, mapped to posts. Falls back to posts flagged trending, then newest.
const chartPosts = () => _chartP || (_chartP = fetch("chart.json").then(r=>r.ok?r.json():null).catch(()=>null).then(c=>{
  const rows = ((c&&c.entries)||[]).map(e=>({p:(typeof POSTS!=="undefined"?POSTS:[]).find(p=>p.id===e.id),last:e.last})).filter(r=>r.p);
  if (rows.length) return rows;
  const ps = typeof POSTS!=="undefined" ? POSTS : [];
  return [...new Set(ps.filter(p=>p.trending).concat(ps))].slice(0,25).map(p=>({p,last:null}));
}));
const moveBadge = (last, rank) => last==null ? '<span class="mv new">New</span>' : last>rank ? `<span class="mv up">▲ ${last-rank}</span>` : last<rank ? `<span class="mv dn">▼ ${rank-last}</span>` : '<span class="mv eq">=</span>';
const trendLI = (r, i, mv) => `<li><a href="${url(r.p)}"><span class="tn">${i+1}</span><img src="${thumb(r.p.yt,"mqdefault")}" alt="" width="88" height="50" loading="lazy"><span><b>${esc(r.p.artist)}</b><i>“${esc(r.p.title)}”</i>${mv?moveBadge(r.last,i+1):""}</span></a></li>`;
function fillTrending(el, n, mv){ if(!el) return; chartPosts().then(rows=>{ el.innerHTML = rows.slice(0,n).map((r,i)=>trendLI(r,i,mv)).join(""); }); }
const carouselHTML = (label, html) => `<div class="carousel"><button type="button" class="cz prev" aria-label="Scroll ${esc(label)} back">‹</button><div class="track" role="region" aria-label="${esc(label)}" tabindex="0">${html}</div><button type="button" class="cz next" aria-label="Scroll ${esc(label)} forward">›</button></div>`;
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest(".cz"); if(!b) return; const t = b.parentElement.querySelector(".track"); t.scrollBy({left:(b.classList.contains("next")?1:-1)*t.clientWidth*.85, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); });
const shareBar = title => { const u = encodeURIComponent(location.href), t = encodeURIComponent(title); return `<div class="share"><a class="btn line" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${t}&url=${u}">Share on X</a><a class="btn line" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${u}">Facebook</a><button type="button" class="btn line copy-link">Copy link</button></div>`; };
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest(".copy-link"); if(!b) return; const done = ok => { b.textContent = ok ? "Link copied" : "Copy failed"; setTimeout(()=>{ b.textContent = "Copy link"; }, 2000); };
  if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(()=>done(true), ()=>done(false)); else done(false); });
const relCard = x => `<a class="card" href="${url(x)}">${x.cat ? thumbHTML(x) : coverHTML(x)}<span class="kick">${esc(x.cat||x.type)}</span><h3>${esc(x.head)}</h3><span class="meta">${esc(x.date)}</span></a>`;
const relatedHTML = items => items.length ? `<section class="related" aria-labelledby="relh"><div class="sec-h"><h2 id="relh">Related Stories</h2></div><div class="grid3 vgrid">${items.map(relCard).join("")}</div></section>` : "";
const featureBox = () => `<aside class="feat-cta" aria-labelledby="fch"><div><h2 id="fch">Get Featured on The Post</h2><p>Independent rap and R&amp;B artists: send us your official video.</p></div><div class="share"><a class="btn" href="submit.html">Submit Music</a><a class="btn alt" href="free-promo/">Free Promo Guide</a></div></aside>`;
const trendRailHTML = () => `<section class="fr-trend" aria-labelledby="trh"><h2 class="bar red" id="trh">Trending Now</h2><ol class="tlist" id="rail-trend"></ol></section>`;

// ---- Round 8: story sections, signature buttons, shop placements ----
// Written-story sections: category name -> article type.
const ART_CATS = {"News":"News","Gossip":"Gossip","Interviews":"Interview","Style":"Style","Culture":"Culture","Sports":"Sports"};
const artSection = a => ({"News":"News","Gossip":"Gossip","Interview":"Interviews","Style":"Style","Culture":"Culture","Sports":"Sports"})[a.type] || (isCP(a)?"Crime & Politics":a.type.startsWith("Retro")?"Retro":/Review/.test(a.type)?"Reviews":"Features");
const pill = (href, label, cls="", ext="") => `<a class="pill${cls?" "+cls:""}" href="${href}"${ext}>${esc(label)} <span aria-hidden="true">→</span></a>`;
// Gear and shop picks. Only real products from gear.js and the shop doors; no prices, no invented items.
const SHOP_ITEMS = [{kind:"The Shop · Menswear",name:"SHIFT, Winter 2026",img:"img/shop-shift.webp",link:"shop.html"},{kind:"The Shop · Womenswear",name:"PARADIGM, Winter 2026",img:"img/shop-paradigm.webp",link:"shop.html"}];
const gearAll = () => (typeof GEAR!=="undefined" ? GEAR.flat() : []).filter(g=>g.link);
const gearWeek = () => { const w = Math.floor((Date.now()-Date.UTC(2026,0,5))/6048e5), all = gearAll(); return all.length ? all[((w%all.length)+all.length)%all.length] : null; };
const COMMISSION = '<p class="earn">We may earn a commission from some links.</p>';
const shopItem = (g, own) => `<a class="buy-item" href="${esc(g.link)}"${own?"":' target="_blank" rel="sponsored noopener"'}><span class="buy-ph">${g.img?`<img src="${esc(g.img)}" alt="" width="160" height="160" loading="lazy">`:`<span>${esc(g.kind)}</span>`}</span><span class="buy-t"><small>${esc(g.kind)}</small><b>${esc(g.name)}</b><span class="pill sm">${own?"Shop":"Check price"} <span aria-hidden="true">→</span></span></span></a>`;
function gearStripHTML(seed){
  const all = gearAll(); if(!all.length) return "";
  let h = 0; for (const c of String(seed||"")) h = (h*31 + c.charCodeAt(0)) >>> 0;
  const picks = [0,1].map(i=>all[(h+i*3)%all.length]).filter((g,i,a)=>a.indexOf(g)===i);
  const shop = SHOP_ITEMS[h%SHOP_ITEMS.length];
  // Hook for a future "Courses" item: add {kind:"Course", name, img, link} here once a real course exists.
  return `<aside class="buy-strip" aria-labelledby="gu-${h}"><div class="buy-h"><h2 id="gu-${h}">Gear Up</h2><a href="gear.html">All gear →</a></div><div class="buy-row">${picks.map(g=>shopItem(g,false)).join("")}${shopItem(shop,true)}</div>${COMMISSION}</aside>`;
}
function gearWeekHTML(){ const g = gearWeek(); if(!g) return ""; return `<section class="gotw" aria-labelledby="gotwh"><h2 class="bar" id="gotwh">Gear of the Week</h2>${shopItem(g,false)}<p class="gotw-blurb">${esc(g.blurb)}</p>${COMMISSION}</section>`; }
const musicPromoHTML = () => `<aside class="music-promo"><div><small>For artists</small><b>Get your music on The Post</b><span>Guaranteed features, premieres and Paradigm Shift spots.</span></div>${pill("advertise.html","See options")}</aside>`;
