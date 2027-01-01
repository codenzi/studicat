document.querySelectorAll('[data-js=studicat-timer]').forEach(r=>{const tr=r.dataset.lang==='tr',q=s=>r.querySelector(s),B=r.querySelectorAll('[data-m]'),title=document.title,key='sc-'+new Date().toDateString();
let min=25,left=1500,end=0,id=0,ac;const store={get:()=>{try{return+localStorage[key]||0}catch{return 0}},set:n=>{try{localStorage[key]=n}catch{}}};
const show=()=>{const s=String(left%60).padStart(2,'0'),m=Math.floor(left/60);q('[data-clock]').textContent=m+':'+s;document.title=id?`${m}:${s} | StudiCat`:title};
const stop=()=>{clearInterval(id);id=0;q('[data-go]').textContent=tr?'Başlat':'Start'};
const beep=()=>{if(!ac)return;[0,.25,.5].forEach(t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=720;g.gain.value=.15;o.connect(g).connect(ac.destination);o.start(ac.currentTime+t);o.stop(ac.currentTime+t+.14)})};
const tick=()=>{left=Math.max(0,Math.round((end-Date.now())/1e3));if(!left){stop();beep();const f=min>=25;if(f){store.set(store.get()+1);q('[data-count]').textContent=store.get()}q('[data-msg]').textContent=f?(tr?'Bitti. Ayağa kalk, 5 dakika mola ver.':'Done. Stand up and take five.'):(tr?'Mola bitti. Sıradaki işe geç.':'Break over. On to the next task.');left=min*60}show()};
q('[data-go]').onclick=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(id){stop();show();return}end=Date.now()+left*1e3;id=setInterval(tick,250);q('[data-go]').textContent=tr?'Duraklat':'Pause';q('[data-msg]').textContent=tr?'Sayaç çalışıyor.':'Timer running.';show()};
q('[data-reset]').onclick=()=>{stop();left=min*60;show()};
B.forEach(b=>b.onclick=()=>{stop();min=+b.dataset.m;left=min*60;B.forEach(x=>x.setAttribute('aria-pressed',x===b));show()});q('[data-count]').textContent=store.get();show()});
