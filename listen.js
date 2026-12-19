(function(){
  if(!('speechSynthesis' in window))return;
  function add(){
    var dek=document.querySelector('.dek');
    if(!dek||document.getElementById('listenBtn'))return !!dek;
    var b=document.createElement('button');b.id='listenBtn';b.textContent='▶ Listen';
    b.type='button';
    dek.after(b);
    b.onclick=function(){
      var s=speechSynthesis;
      if(s.speaking){s.cancel();b.textContent='▶ Listen';return}
      var main=document.querySelector('main')||document.body;
      var t=[...main.querySelectorAll('h1,.dek,p')].map(e=>e.innerText).join('. ');
      var parts=t.match(/[^.!?]+[.!?]*/g)||[t];
      var v=s.getVoices().find(v=>/en-US/.test(v.lang)&&/Natural|Google|Aria|Guy/.test(v.name))||s.getVoices().find(v=>/en/.test(v.lang));
      parts.forEach(function(p,i){var u=new SpeechSynthesisUtterance(p.trim());if(v)u.voice=v;u.rate=1;if(i==parts.length-1)u.onend=function(){b.textContent='▶ Listen'};s.speak(u)});
      b.textContent='■ Stop';
    };
    return true;
  }
  var n=0,iv=setInterval(function(){if(add()||++n>40)clearInterval(iv)},250);
})();
