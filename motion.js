// Scroll motion: reveal on enter + hero parallax. Respects reduced motion.
(function(){
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");
  function arm(){
    var els = document.querySelectorAll(".sec-h, .vgrid > *, .ed > *, .cp-list > *, .leadstrip > *, .gear .item, .doors > a, .page-hero h1, .article h1, .marq");
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(function(e){e.classList.add("rv","on")}); return; }
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("on"); io.unobserve(e.target); } }); }, {rootMargin:"0px 0px -8% 0px"});
    els.forEach(function(e,i){ if(e.classList.contains("rv")) return; e.classList.add("rv"); e.style.transitionDelay = (i%4)*50+"ms"; io.observe(e); });
  }
  function para(){
    var bg = document.querySelector(".hero .bg"); if(!bg || reduce) return;
    var t = false;
    addEventListener("scroll", function(){ if(t) return; t = true; requestAnimationFrame(function(){ var y = Math.min(scrollY, innerHeight); bg.style.setProperty("--py", (y*0.28)+"px"); t = false; }); }, {passive:true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(arm,0); para(); });
  else { setTimeout(arm,0); para(); }
  window.armReveal = arm;
})();
// 2028 kinetic extras: split hero headline, scroll progress, velocity marquee, cursor dot.
(function(){
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function go(){
    var h = document.querySelector(".hero h1 a");
    if (h && !reduce && !h.dataset.split){ h.dataset.split = 1; var words = h.textContent.split(/\s+/); h.setAttribute("aria-label", h.textContent); h.innerHTML = words.map(function(w,i){ return '<span class="w" aria-hidden="true"><span style="--i:'+i+'">'+w.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</span></span>'; }).join(" "); }
    var bar = document.createElement("div"); bar.className = "progress"; document.body.appendChild(bar);
    var marqs = document.querySelectorAll(".marq div"), last = scrollY, v = 0, tick = false;
    addEventListener("scroll", function(){
      if (tick) return; tick = true;
      requestAnimationFrame(function(){
        var max = document.documentElement.scrollHeight - innerHeight;
        bar.style.setProperty("--p", max > 0 ? (scrollY/max).toFixed(4) : 0);
        if (!reduce){ v = Math.min(Math.abs(scrollY - last), 80); last = scrollY; marqs.forEach(function(m){ m.style.setProperty("--md", (38 - v*0.35).toFixed(1)+"s"); }); }
        tick = false;
      });
    }, {passive:true});
    if (!reduce && matchMedia("(hover:hover) and (pointer:fine)").matches){
      var d = document.createElement("div"); d.className = "cdot"; d.style.opacity = 0; document.body.appendChild(d);
      addEventListener("mousemove", function(e){ d.style.opacity = 1; d.style.transform = "translate("+e.clientX+"px,"+e.clientY+"px)"; }, {passive:true});
      document.addEventListener("mouseover", function(e){ d.classList.toggle("big", !!e.target.closest("a .thumb, .hero, .tcover")); });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
