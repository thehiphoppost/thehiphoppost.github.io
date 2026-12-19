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
const coverHTML = a => a.yt && !isCP(a) ? `<div class="thumb">${xbadge(a)}<img src="${thumb(a.yt)}" alt="${esc(a.head)}" width="480" height="360" loading="lazy"></div>` : `<div class="thumb tcover" role="img" aria-label="${esc(a.head)}">${xbadge(a)}<span>${esc(a.art || a.kicker || a.type)}</span><small>${esc(a.type)}</small></div>`;
const typeClass = a => isCP(a) ? "cp" : a.type.startsWith("Retro") ? "retro" : "";
const hype = p => p.kicker ? `<span class="hype">${esc(p.kicker)}</span>` : "";
const kick = p => `<span class="kick${p.cat==="Indie Spotlight"?" gold":""}">${esc(p.cat)}</span>${promo(p)}`;

const NAV = [["index.html","Home"],["category.html?c=New%20Heat","New Heat"],["category.html?c=R%26B","R&B"],["discover/","Discover"],["category.html?c=NY","NY"],["category.html?c=West%20Coast","West Coast"],["category.html?c=Midwest","Midwest"],["category.html?c=South","South"],["category.html?c=H-Town","H-Town"],["category.html?c=Indie%20Spotlight","Indie Spotlight"],["category.html?c=Latino","Latino"],["category.html?c=Global","Global"],["category.html?c=Beef","Beef"],["category.html?c=Uncensored","Uncensored"],["category.html?c=Features","Features"],["category.html?c=Reviews","Reviews"],["category.html?c=Retro","Retro"],["category.html?c=Crime%20%26%20Politics","Crime & Politics"],["show.html","The Paradigm Shift"],["shop.html","Shop"],["gear.html","Gear"],["advertise.html","Advertise"]];
const MAIN = ["Home","New Heat","R&B","Discover","Reviews","Crime & Politics","Features","Retro","The Paradigm Shift","Shop","Gear"];
const SUB = ["NY","West Coast","South","Midwest","H-Town","Latino","Global","Indie Spotlight","Beef","Uncensored"];

const HAS_EXPLICIT = (typeof POSTS!=="undefined" && POSTS.some(p=>p.explicit)) || (typeof ARTICLES!=="undefined" && ARTICLES.some(a=>a.explicit));
function renderChrome(active){
  const today = new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"});
  const tick = newestFirst(POSTS.slice()).slice(0,10).map(p=>`<a href="${url(p)}"><span>●</span>${esc(p.artist)}: ${esc(p.title)}</a>`).join("");
  document.getElementById("chrome-top").innerHTML = `
  <div class="ticker"><b>Just Dropped</b><div class="track">${tick}${tick}</div></div>
  <div class="mast"><div class="wrap top">
    <div class="date">${today}</div>
    <a class="brand" href="index.html">The Hip Hop <i>Post</i></a>
    <div class="social"><a class="yt-link" href="${YT_CHANNEL}" target="_blank" rel="noopener" aria-label="The Hip Hop Post on YouTube"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1-5.8 3.1z"/></svg><span>YouTube</span></a></div>
  </div></div>
  <div class="navbar"><div class="wrap">
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span><span></span><span></span></button>
    <nav>${NAV.filter(([h,t])=>MAIN.includes(t)).map(([h,t])=>`<a href="${h}" class="${t===active?"on":""}">${esc(t)}</a>`).join("")}</nav>
    <div class="nav-end"><form class="nav-search" action="search.html" role="search"><input type="search" name="q" placeholder="Search" aria-label="Search The Hip Hop Post"></form><a class="btn gold" href="submit.html">Submit Music</a></div>
  </div></div>
  <div class="subnav"><div class="wrap"><span>Regions</span><nav>${NAV.filter(([h,t])=>SUB.includes(t) && (t!=="Uncensored" || HAS_EXPLICIT)).map(([h,t])=>`<a href="${h}" class="${t===active?"on":""}">${esc(t)}</a>`).join("")}</nav><a class="srch" href="search.html">Search</a><a class="adv" href="advertise.html">Advertise</a></div></div>
  <div class="mnav" id="mnav" hidden>
    <form class="m-search" action="search.html" role="search"><input type="search" name="q" placeholder="Search artists, songs, reviews" aria-label="Search The Hip Hop Post"></form>
    <div class="m-cols">
      <div><h5>Sections</h5>${NAV.filter(([h,t])=>MAIN.includes(t)).map(([h,t])=>`<a href="${h}" class="${t===active?"on":""}">${esc(t)}</a>`).join("")}</div>
      <div><h5>Regions</h5>${NAV.filter(([h,t])=>SUB.includes(t) && (t!=="Uncensored" || HAS_EXPLICIT)).map(([h,t])=>`<a href="${h}" class="${t===active?"on":""}">${esc(t)}</a>`).join("")}</div>
    </div>
    <div class="m-foot"><a class="btn gold" href="submit.html">Submit Music</a><a class="btn line" href="advertise.html">Advertise</a><a class="btn line" href="${YT_CHANNEL}" target="_blank" rel="noopener">YouTube</a></div>
  </div>`;
  const mb = document.querySelector(".menu-btn"), mn = document.getElementById("mnav");
  const setMenu = open => { mn.hidden = !open; mb.setAttribute("aria-expanded", String(open)); mb.setAttribute("aria-label", open ? "Close menu" : "Open menu"); document.documentElement.classList.toggle("menu-open", open); };
  mb.addEventListener("click", () => setMenu(mn.hidden));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !mn.hidden) { setMenu(false); mb.focus(); } });
  document.getElementById("chrome-bottom").innerHTML = `
  <section class="news"><div class="wrap">
    <div><h3>The Post, in your inbox.</h3><p>The week's biggest drops and the artists to watch. Every Friday.</p></div>
    <form onsubmit="event.preventDefault();const f=this;fetch('https://formspree.io/f/mnpvbvvo',{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)}).then(r=>{f.innerHTML=r.ok?'<b>You\\'re in. See you Friday.</b>':'<b>Something went wrong. Try again.</b>'}).catch(()=>{f.innerHTML='<b>Something went wrong. Try again.</b>'})"><input type="hidden" name="_subject" value="Newsletter signup"><input type="email" name="email" placeholder="Your email" aria-label="Your email" required><button class="btn">Subscribe</button></form>
  </div></section>
  <footer><div class="wrap">
    <div class="cols">
      <div><a class="brand" href="index.html">The Hip Hop <i>Post</i></a><p style="max-width:340px;margin-top:14px">New hip-hop and R&B, the biggest drops, and the independent artists who deserve the same spotlight. Official videos only.</p></div>
      <div><h5>Sections</h5>${NAV.slice(1,12).map(([h,t])=>`<a href="${h}">${esc(t)}</a>`).join("")}</div>
      <div><h5>Artists</h5><a href="submit.html">Submit Music</a><a href="free-promo/">Get Featured Free</a><a href="artists/">Artist Directory</a><a href="vote/">Vote: THP Top 10</a><a href="discover/">Discover</a><a href="advertise.html">Get Featured</a><a href="advertise.html#ads">Advertise</a></div>
      <div><h5>The Post</h5><a href="about.html">About</a><a href="show.html">The Paradigm Shift</a><a href="shop.html">Shop</a><a href="about.html#contact">Contact</a><a href="search.html">Search</a><a href="chart/">The Post 25</a><a href="releases/">Release Friday</a><a href="feed.xml">RSS</a><a href="${YT_CHANNEL}" target="_blank" rel="noopener">YouTube</a></div>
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
