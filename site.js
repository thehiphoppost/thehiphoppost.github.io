// Shared header, footer and helpers for every page.
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const thumb = (yt, q="hqdefault") => `https://i.ytimg.com/vi/${esc(yt)}/${q}.jpg`;
const url = p => `article.html?id=${encodeURIComponent(p.id)}`;
const promo = p => p.sponsored ? '<span class="promo">Promoted</span>' : "";
const thumbHTML = (p, q) => `<div class="thumb"><img src="${thumb(p.yt,q)}" alt="${esc(p.artist)} – ${esc(p.title)}" loading="lazy"><span class="play"></span></div>`;
const hype = p => p.kicker ? `<span class="hype">${esc(p.kicker)}</span>` : "";
const kick = p => `<span class="kick${p.cat==="Indie Spotlight"?" gold":""}">${esc(p.cat)}</span>${promo(p)}`;

const NAV = [["index.html","Home"],["category.html?c=New%20Heat","New Heat"],["category.html?c=R%26B","R&B"],["category.html?c=NY","NY"],["category.html?c=West%20Coast","West Coast"],["category.html?c=Midwest","Midwest"],["category.html?c=South","South"],["category.html?c=H-Town","H-Town"],["category.html?c=Indie%20Spotlight","Indie Spotlight"],["category.html?c=Latino","Latino"],["category.html?c=Global","Global"],["category.html?c=Beef","Beef"],["category.html?c=Features","Features"],["category.html?c=Reviews","Reviews"],["category.html?c=Retro","Retro"],["show.html","The Paradigm Shift"],["shop.html","Shop"],["advertise.html","Advertise"]];
const MAIN = ["Home","New Heat","R&B","Features","Reviews","Retro","The Paradigm Shift","Shop"];
const SUB = ["NY","West Coast","Midwest","South","H-Town","Latino","Global","Indie Spotlight","Beef"];

function renderChrome(active){
  const today = new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"});
  const tick = POSTS.slice(0,10).map(p=>`<a href="${url(p)}"><span>●</span>${esc(p.artist)}: ${esc(p.title)}</a>`).join("");
  document.getElementById("chrome-top").innerHTML = `
  <div class="ticker"><b>Just Dropped</b><div class="track">${tick}${tick}</div></div>
  <div class="mast"><div class="wrap top">
    <div class="date">${today}</div>
    <a class="brand" href="index.html">The Hip Hop <i>Post</i></a>
    <div class="social"><a href="#" aria-label="YouTube">YT</a><a href="#" aria-label="Instagram">IG</a><a href="#" aria-label="X">X</a><a href="#" aria-label="TikTok">TT</a></div>
  </div></div>
  <div class="navbar"><div class="wrap">
    <nav>${NAV.filter(([h,t])=>MAIN.includes(t)).map(([h,t])=>`<a href="${h}" class="${t===active?"on":""}">${esc(t)}</a>`).join("")}</nav>
    <a class="btn gold" href="submit.html">Submit Music</a>
  </div></div>
  <div class="subnav"><div class="wrap"><span>Regions</span><nav>${NAV.filter(([h,t])=>SUB.includes(t)).map(([h,t])=>`<a href="${h}" class="${t===active?"on":""}">${esc(t)}</a>`).join("")}</nav><a class="adv" href="advertise.html">Advertise</a></div></div>`;
  document.getElementById("chrome-bottom").innerHTML = `
  <section class="news"><div class="wrap">
    <div><h3>The Post, in your inbox.</h3><p>The week's biggest drops and the artists to watch. Every Friday.</p></div>
    <form onsubmit="event.preventDefault();this.innerHTML='<b>You\\'re in. See you Friday.</b>'"><input type="email" placeholder="Your email" required><button class="btn">Subscribe</button></form>
  </div></section>
  <footer><div class="wrap">
    <div class="cols">
      <div><a class="brand" href="index.html">The Hip Hop <i>Post</i></a><p style="max-width:340px;margin-top:14px">New hip-hop and R&B, the biggest drops, and the independent artists who deserve the same spotlight. Official videos only.</p></div>
      <div><h5>Sections</h5>${NAV.slice(1,12).map(([h,t])=>`<a href="${h}">${esc(t)}</a>`).join("")}</div>
      <div><h5>Artists</h5><a href="submit.html">Submit Music</a><a href="advertise.html">Get Featured</a><a href="advertise.html#ads">Advertise</a></div>
      <div><h5>The Post</h5><a href="about.html">About</a><a href="show.html">The Paradigm Shift</a><a href="shop.html">Shop</a><a href="about.html#contact">Contact</a></div>
    </div>
    <div class="legal"><span>© ${new Date().getFullYear()} The Hip Hop Post. All rights reserved.</span><span>All videos are embedded from their official sources. Paid features are labeled "Promoted."</span></div>
  </div></footer>`;
}
