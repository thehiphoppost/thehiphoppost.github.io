(function(){
  if(!('speechSynthesis' in window))return;
  function add(){
    var dek=document.querySelector('.dek');
    if(!dek||document.getElementById('listenBtn'))return !!dek;
    var b=document.createElement('button');b.id='listenBtn';b.textContent='🔊 LISTEN';
    b.style.cssText='font:700 14px Anton,Impact,sans-serif;letter-spacing:1.5px;background:#e10600;color:#fff;border:0;padding:10px 18px;margin:10px 0;cursor:pointer';
    dek.after(b);
    b.onclick=function(){
      var s=speechSynthesis;
      if(s.speaking){s.cancel();b.textContent='🔊 LISTEN';return}
      var main=document.querySelector('main')||document.body;
      var t=[...main.querySelectorAll('h1,.dek,p')].map(e=>e.innerText).join('. ');
      var parts=t.match(/[^.!?]+[.!?]*/g)||[t];
      var v=s.getVoices().find(v=>/en-US/.test(v.lang)&&/Natural|Google|Aria|Guy/.test(v.name))||s.getVoices().find(v=>/en/.test(v.lang));
      parts.forEach(function(p,i){var u=new SpeechSynthesisUtterance(p.trim());if(v)u.voice=v;u.rate=1;if(i==parts.length-1)u.onend=function(){b.textContent='🔊 LISTEN'};s.speak(u)});
      b.textContent='■ STOP';
    };
    return true;
  }
  var n=0,iv=setInterval(function(){if(add()||++n>40)clearInterval(iv)},250);
})();
