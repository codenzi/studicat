document.querySelectorAll('[data-js=studicat-review]').forEach(r=>{const tr=r.dataset.lang==='tr',F=k=>r.querySelector(`[data-f=${k}]`),day=864e5,iso=d=>new Date(d).toISOString().slice(0,10),t=new Date();let D=[];
F('start').value=iso(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()));
const go=()=>{const s=Date.parse(F('start').value+'T00:00:00Z'),e=Date.parse(F('exam').value+'T00:00:00Z'),o=r.querySelector('[data-out]');D=[];if(isNaN(s)){o.textContent=tr?'Bir başlangıç günü seç.':'Pick a start day.';return}
D=[1,3,7,16,35].map(n=>s+n*day).filter(d=>isNaN(e)||d<e);if(!isNaN(e)&&e-day>s&&!D.includes(e-day))D.push(e-day);
const f=new Intl.DateTimeFormat(tr?'tr-TR':'en-US',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}),ol=document.createElement('ol');
D.forEach(d=>{const l=document.createElement('li');l.textContent=f.format(d);ol.append(l)});o.replaceChildren(D.length?ol:document.createTextNode(tr?'Sınav bu konudan önce. Daha ileri bir tarih seç.':'The exam is before this topic. Pick a later date.'))};
r.addEventListener('input',go);go();
r.querySelector('[data-ics]').onclick=()=>{const c=F('topic').value.replace(/[\\;,]/g,'\\$&').replace(/[\r\n]+/g,' ')||'StudiCat',x=d=>iso(d).replace(/-/g,'');const stamp=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
const b=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Codenzi//StudiCat//EN',...D.flatMap((d,i)=>['BEGIN:VEVENT',`UID:${x(d)}-${i}-${stamp}@studicat.codenzi.com`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${x(d)}`,`DTEND;VALUE=DATE:${x(d+day)}`,`SUMMARY:${tr?'Tekrar':'Review'}: ${c}`,'END:VEVENT']),'END:VCALENDAR'].join('\r\n');
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([b],{type:'text/calendar'}));a.download='studicat-review.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3)}});
