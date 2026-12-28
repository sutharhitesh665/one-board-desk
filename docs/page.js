{
const $=i=>document.getElementById(i);
const SIZES=[{l:1200,d:600,use:49,dr:'222 × 159 × 46 mm'},{l:1500,d:700,use:69,dr:'328 × 209 × 46 mm'},{l:1600,d:750,use:75,dr:'328 × 209 × 46 mm'},{l:1800,d:750,use:81,dr:'328 × 209 × 46 mm'}];
const COLS=[['Walnut','#75503a'],['White','#f1f0ec'],['Black','#26262a'],['Grey','#8d9196']];
const S={size:1,col:0};
// The designer's links: each one shows in the footer once it has an address.
const LINKS=[['GitHub','https://github.com/sutharhitesh665/one-board-desk'],['X','https://x.com/hitesh___suthar']];
$('links').innerHTML=LINKS.filter(l=>l[1]).map(l=>`<a href="${l[1]}">${l[0]}</a>`).join('');
const CUTS=[[[1,10,10,1198,598],[11,1212,10,159,222],[11,1375,10,159,222],[2,1212,236,698,248],[6,1538,10,320,220],[6,1862,10,320,220],[3,1212,488,100,120],[3,1316,488,100,120],[3,1420,488,100,120],[3,1524,488,100,120],[8,1628,488,284,75],[8,1916,488,284,75],[7,2204,488,220,75],[7,2186,10,75,220],[7,2265,10,75,220],[7,2344,10,75,220],[4,1914,236,100,194],[4,2018,236,100,194],[5,10,612,318,92],[5,332,612,318,92],[9,654,612,195,64],[9,853,612,195,64],[9,1052,612,195,64],[9,1251,612,195,64],[10,1450,612,222,64],[10,1676,612,222,64],[10,1902,612,222,64],[10,2128,612,222,64]],[[1,10,10,1498,698],[11,10,712,209,328],[11,223,712,209,328],[2,436,712,798,248],[6,1512,10,270,426],[6,1786,10,270,426],[5,10,1044,424,92],[5,438,1044,424,92],[3,1238,712,120,100],[3,1362,712,120,100],[3,1486,712,120,100],[3,1610,712,120,100],[7,436,964,270,75],[7,710,964,270,75],[7,984,964,270,75],[7,1258,964,270,75],[8,1532,964,390,75],[8,1926,964,390,75],[4,1734,712,194,100],[4,1932,712,194,100],[9,10,1140,245,64],[9,259,1140,245,64],[9,508,1140,245,64],[9,757,1140,245,64],[10,1006,1140,328,64],[10,1338,1140,328,64],[10,1670,1140,328,64],[10,2002,1140,328,64]],[[1,10,10,1598,748],[2,10,762,898,248],[11,912,762,328,209],[11,1244,762,328,209],[6,1612,10,270,426],[6,1886,10,270,426],[3,10,1014,120,100],[3,134,1014,120,100],[3,258,1014,120,100],[3,382,1014,120,100],[4,506,1014,194,100],[4,704,1014,194,100],[10,10,1118,328,64],[10,342,1118,328,64],[10,674,1118,328,64],[10,1006,1118,328,64],[9,1338,1118,245,64],[9,1587,1118,245,64],[9,1836,1118,245,64],[9,2085,1118,245,64],[7,902,1014,270,75],[7,1176,1014,270,75],[7,1450,1014,270,75],[7,1724,1014,270,75],[8,1998,1014,390,75],[8,2160,10,75,390],[5,1576,762,424,92],[5,2004,762,424,92]],[[1,10,10,1798,748],[11,10,762,209,328],[11,223,762,209,328],[2,436,762,998,248],[6,1812,10,270,426],[6,2086,10,270,426],[7,436,1014,270,75],[7,710,1014,270,75],[7,984,1014,270,75],[7,1258,1014,270,75],[8,1532,1014,390,75],[8,1926,1014,390,75],[10,10,1094,328,64],[10,342,1094,328,64],[10,674,1094,328,64],[10,1006,1094,328,64],[9,1338,1094,245,64],[9,1587,1094,245,64],[9,1836,1094,245,64],[9,2085,1094,245,64],[5,1438,762,424,92],[5,1866,762,424,92],[3,1438,858,120,100],[3,1562,858,120,100],[3,1686,858,120,100],[3,1810,858,120,100],[4,1934,858,194,100],[4,2132,858,194,100]]];
const NAMES=['','Desktop','Platform','Leg face','Leg side','Drawer front','Case top','Case side','Case back','Drawer side','Drawer end','Drawer floor'];
// Exports: ready-made files for each size and colour
const VIEWS=[['iso','Isometric'],['front','Front'],['side','Side'],['top','Top']];
const tag=()=>`${SIZES[S.size].l}x${SIZES[S.size].d}`,hue=()=>COLS[S.col][0].toLowerCase(),src=v=>`files/${v}-${S.size}-${S.col}.jpg`;
function files(){$('views').innerHTML=VIEWS.map(([v,t],j)=>`<button data-v="${v}" aria-label="Save the ${t.toLowerCase()} view"><i style="background-image:url(th/${S.size}${S.col}.webp);background-position:${j%2*100}% ${(j>>1)*100}%"></i><span>${t}</span></button>`).join('');
 $('views').onclick=e=>{const b=e.target.closest('button');if(b)save(src(b.dataset.v),`one-board-desk-${b.dataset.v}-${tag()}-${hue()}.jpg`)};$('xim').src=src('exploded')}
let dl;const use=self.claude&&self.claude.use?self.claude.use('downloads').then(d=>dl=d,()=>{}):Promise.resolve();
let sayT;const say=t=>{$('note').textContent=t;clearTimeout(sayT);if(t)sayT=setTimeout(()=>$('note').textContent='',6000)};
async function give(name,data){if(!dl){say('Preparing the download…');await use}if(!dl){if(self.claude)return say('Downloads are not available in this view. Open the page on claude.ai to save files.');const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);return say('Saved '+name)}
 try{await dl.save({filename:name,data});say('Saved '+name)}catch(e){say(e&&e.code==='declined'?'':e&&e.code==='rate_limited'?'One download at a time. Try again in a moment.':'That file could not be saved here.')}}
async function get(u){const r=await fetch(u);if(!r.ok)throw 0;return r.blob()}
async function save(u,name){say('Getting the file…');try{give(name,await get(u))}catch(e){say('That file could not be loaded. Check your connection and try again.')}}
// a plain, uncompressed zip: the pictures are already compressed
const crcT=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
function zip(list){const out=[],dir=[];let at=0,size=0;for(const[name,u]of list){let c=-1;for(let i=0;i<u.length;i++)c=crcT[(c^u[i])&255]^(c>>>8);c=~c>>>0;const n=new TextEncoder().encode(name),head=(sig,extra)=>{const b=new DataView(new ArrayBuffer(extra?46:30));b.setUint32(0,sig,true);const o=extra?2:0;if(extra)b.setUint16(4,20,true);b.setUint16(4+o,20,true);b.setUint16(12+o,0x5b9c,true);b.setUint32(14+o,c,true);b.setUint32(18+o,u.length,true);b.setUint32(22+o,u.length,true);b.setUint16(26+o,n.length,true);if(extra)b.setUint32(42,at,true);return b.buffer};
  out.push(head(0x04034b50,false),n,u);dir.push(head(0x02014b50,true),n);size+=46+n.length;at+=30+n.length+u.length}
 const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,list.length,true);e.setUint16(10,list.length,true);e.setUint32(12,size,true);e.setUint32(16,at,true);return new Blob([...out,...dir,e.buffer],{type:'application/zip'})}
$('all').onclick=async()=>{say('Getting the four images…');const g=tag(),h=hue();try{const l=await Promise.all(VIEWS.map(async([v])=>[`one-board-desk-${v}-${g}-${h}.jpg`,new Uint8Array(await(await get(src(v))).arrayBuffer())]));give(`one-board-desk-images-${g}-${h}.zip`,zip(l))}catch(e){say('The images could not be loaded. Check your connection and try again.')}};
$('xdl').onclick=()=>save(src('exploded'),`one-board-desk-exploded-${tag()}-${hue()}.jpg`);
$('pdl').onclick=()=>save(`files/one-board-desk-${tag()}.pdf`,`one-board-desk-carpenter-${tag()}.pdf`);
// The desk picture: a sharp still for each choice, and a strip of 25 in-between frames for the change of size
const cv=$('desk').getContext('2d'),pics={},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pic=u=>pics[u]??=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{delete pics[u];no()};i.src=u});
let at=null,job=0;
const step=f=>new Promise(r=>requestAnimationFrame(t=>{f(t);r(t)}));
const cell=(s,n,a)=>{cv.globalAlpha=a;cv.drawImage(s,n%5*600,(n/5|0)*400,600,400,0,0,1200,800);cv.globalAlpha=1};
async function show(){const me=++job,to={u:S.size,c:S.col};try{
  const still=pic(`pk/${to.u}${to.c}.webp`);
  if(at&&!calm&&at.c===to.c&&at.u!==to.u){const s=await pic(`pk/s${to.c}.webp`);if(me!==job)return;const from=at.u,ms=450+150*Math.abs(to.u-from);let t0,k=0;
   while(k<1){await step(t=>{t0??=t;k=Math.min(1,(t-t0)/ms);if(me!==job)return;const e=k<.5?4*k*k*k:1-Math.pow(2-2*k,3)/2,x=(from+(to.u-from)*e)*8,n=Math.floor(x);at.u=x/8;cell(s,Math.min(24,n),1);if(x>n&&n<24)cell(s,n+1,x-n)});if(me!==job)return}}
  const i=await still;if(me!==job)return;
  if(at&&!calm){const b=document.createElement('canvas');b.width=1200;b.height=800;b.getContext('2d').drawImage($('desk'),0,0);const ms=at.c===to.c?120:320;let t0,k=0;at={u:to.u,c:to.c};
   while(k<1){await step(t=>{t0??=t;k=Math.min(1,(t-t0)/ms);if(me!==job)return;cv.drawImage(b,0,0);cv.globalAlpha=k;cv.drawImage(i,0,0,1200,800);cv.globalAlpha=1});if(me!==job)return}}
  cv.drawImage(i,0,0,1200,800);at=to;if(near)pic(`pk/s${to.c}.webp`).catch(()=>{})}catch(e){}}
let near=false;new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){near=true;o.disconnect();pic(`pk/s${S.col}.webp`).catch(()=>{});COLS.forEach((_,c)=>pic(`pk/${S.size}${c}.webp`).catch(()=>{}))}},{rootMargin:'300px'}).observe($('desk'));
function draw(){if(hero){panel();push()}const z=SIZES[S.size],c=COLS[S.col];
 $('size').innerHTML=SIZES.map((s,i)=>`<button id="z${i}" aria-pressed="${i===S.size}">${s.l} × ${s.d}</button>`).join('');
 $('col').innerHTML=COLS.map((c,i)=>`<button id="c${i}" aria-pressed="${i===S.col}"><i style="background:${c[1]}"></i>${c[0]}</button>`).join('');
 SIZES.forEach((_,i)=>$('z'+i).onclick=()=>{S.size=i;draw();$('z'+i).focus()});
 COLS.forEach((_,i)=>$('c'+i).onclick=()=>{S.col=i;draw();$('c'+i).focus()});
 const two=S.size>1;$('cap1').textContent=`${z.l} × ${z.d} mm, ${c[0].toLowerCase()}`;$('cap2').textContent=two?'Two 27 inch screens':'One 27 inch screen';
 const W=[1160,1380,1480,1680][S.size],e=(W-1080)/2;$('fl').style.transform=`translateX(${-e}px)`;$('fg').style.transform=`translateX(${e}px)`;$('fw').textContent=`Frame set to ${W} mm wide.`;$('desk').setAttribute('aria-label',`${c[0]} desk, ${z.l} × ${z.d} mm, with ${two?'two 27 inch screens':'one 27 inch screen'}`);show();
 const up=innerWidth<=700,box=up?([n,x,y,w,h])=>[n,1220-y-h,x,h,w]:r=>r; // on phones the sheet stands on its end, so the numbers stay readable
 $('sheet').setAttribute('viewBox',up?'0 0 1220 2440':'0 0 2440 1220');
 $('sheet').innerHTML=`<rect class="s" x="2" y="2" width="${up?1216:2436}" height="${up?2436:1216}"/>`+CUTS[S.size].map(box).map(([n,x,y,w,h])=>`<g><title>${n} ${NAMES[n]}</title><rect class="${n===1?'m':'p'}" x="${x}" y="${y}" width="${w}" height="${h}"/><text class="${n===1?'n':''}" x="${x+w/2}" y="${y+h/2+(up?17:13)}">${n===1?'1 Desktop':n===2&&!up?'2 Platform':n}</text></g>`).join('');
 $('use').textContent=`28 pieces, ${z.use}% of the sheet, for a ${z.l} × ${z.d} mm desk. Numbers match the exploded view and the PDF.`;$('dr').textContent=z.dr;files();$('dt').textContent=`${z.l} × ${z.d} mm`;const m=document.querySelector('#sheet .m');m.style.fill=c[1];document.querySelector('#sheet .n').style.fill=S.col===1||S.col===3?'#161615':'#fff';m.style.stroke='var(--ink)';m.style.strokeWidth=3}
$('copy').onclick=async()=>{const z=SIZES[S.size],t=`One-board height-adjustable desk\nSize: ${z.l} × ${z.d} mm\nColour: ${COLS[S.col][0]} laminate (Sunmica), 1 mm, plus a plain backing sheet\nBoard: one 8 × 4 ft sheet, 18 mm BWR ply (IS 303)\nIncludes: top, monitor platform, 2 drawers (inside ${z.dr})\nBuy separately: dual-motor steel frame, feet 600 mm or longer, 100 kg or more, anti-collision stop, button lock\nMeasure the frame before cutting the drawer parts.\nPlease quote for cutting, laminating, edge banding and assembly.`;
 try{await navigator.clipboard.writeText(t);$('said').textContent='Copied. Paste it into a message to your carpenter.'}catch(e){$('said').textContent=t}};
const rest=()=>document.querySelectorAll('header,main>:not(#stage),footer');
const fs=on=>{$('stage').classList.toggle('fs',on);document.documentElement.style.overflow=on?'hidden':'';rest().forEach(e=>e.inert=on);$('full').textContent=on?'Close':'Full screen';if(!on)$('live').classList.remove('on')};
const phone=document.documentElement.classList.contains('phone');
const open=async on=>{fs(on);try{if(on)await $('stage').requestFullscreen();else if(document.fullscreenElement)await document.exitFullscreen()}catch(e){}};
$('full').onclick=()=>open(!$('stage').classList.contains('fs'));
// The hall: the same places and actions as the 3D editor, each on a button that is always in view. It loads only when opened.
let hall,back;const HS={place:'hall',h:0,open:false};
const ROWS=[['View','place',[['hall','Hall'],['room','Room'],['apart','Take apart']]],['Height','h',[[0,'75 cm'],[1,'90'],[2,'108'],[3,'123']]],['Size','size',SIZES.map((s,i)=>[i,String(s.l)])],['Colour','col',COLS.map((c,i)=>[i,c[0],c[1]])],['Drawers','open',[[false,'Closed'],[true,'Open']]]];
const panel=()=>{const at=k=>k in HS?HS[k]:S[k];$('hp').innerHTML=ROWS.map(([t,k,o])=>`<div${k==='place'||k==='h'?' class="main"':''}><span class="k2" id="k-${k}">${t}</span><div class="seg" role="group" aria-labelledby="k-${k}">${o.map(([v,n,c],i)=>`<button data-k="${k}" data-i="${i}" aria-pressed="${at(k)===v}"${HS.place==='apart'&&(k==='h'||k==='open')?' disabled':''}>${c?`<i style="background:${c}"></i><span class="cn">${n}</span>`:n}</button>`).join('')}</div></div>`).join('')};
$('hp').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const k=b.dataset.k,i=+b.dataset.i,v=ROWS.find(r=>r[1]===k)[2][i][0];if(k in HS)HS[k]=v;else S[k]=v;draw();$('hp').querySelector(`[data-k=${k}][data-i="${i}"]`).focus({preventScroll:true});begin()};
let hero=document.documentElement.classList.contains('hero');const box=$('hall');
const push=()=>hall&&hall.set({...HS,size:S.size,col:S.col});
// The hero shows the hall itself. "All options" grows the same view to the whole screen.
const wide=on=>{if(box.classList.contains('in')===!on)return;box.classList.toggle('in',!on);if(on){box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','The desk in 3D')}else['role','aria-modal','aria-label'].forEach(a=>box.removeAttribute(a));document.documentElement.style.overflow=on?'hidden':'';rest().forEach(e=>e.inert=on);$('hx').textContent=on?'Close':'All options';$('hx').setAttribute('aria-expanded',on);$('hx').focus({preventScroll:true});if(hall)hall.full(on)};
let going;const begin=()=>going||=(async()=>{const clear=()=>{hall=null;box.classList.remove('on');$('h3').querySelectorAll('canvas,.tags').forEach(x=>x.remove())};
 try{const m=await import('./hall.js');hall=m.open($('h3'),S,{phone,act(k,v){if(k in HS)HS[k]=v;else S[k]=v;draw();if(k==='size'&&hall)hall.set({front:true})},pad:()=>box.classList.contains('in')?[phone&&innerHeight>520?120:8,innerWidth<700?172:76]:[0,0],lost(){clear();going=null;$('hm').textContent='The 3D view stopped. Pick any option to start it again.'}});await hall.ready;push();hall.full(!box.classList.contains('in'));$('hm').textContent='';box.classList.add('on');if(!seen)hall.stop()}
 catch(x){clear();$('hm').textContent='The 3D view could not start on this device. The pictures and files on the page still work.'}})();
let seen=true;
const startHall=()=>{box.hidden=false;panel();$('hx').onclick=()=>{begin();wide(box.classList.contains('in'))};addEventListener('keydown',e=>{if(e.key==='Escape')wide(false)});
 $('acts').innerHTML='Swipe or drag sideways to look around. Tap the labels, or a colour sample on the wall. <a href="https://claude.ai/artifact/3LpeFkuakosAQ4hDSGyLZJ#tab-try-it" target="_blank" rel="noopener" style="color:inherit;text-underline-offset:4px;display:inline-block;padding-block:10px">Open the full 3D model in Claude</a>';
 new IntersectionObserver(e=>{const now=e[e.length-1].isIntersecting;if(now===seen)return;seen=now;if(hall)seen?hall.wake():hall.stop()}).observe($('stage'));
 // Data saver and very small memory: show the picture, and start on the first tap
 const n=navigator,wait=(n.connection&&n.connection.saveData)||(n.deviceMemory&&n.deviceMemory<=2);if(wait)$('hm').textContent='Pick an option below to start the 3D view.';else if(document.readyState==='complete')begin();else addEventListener('load',begin)};
if(hero)startHall();
// Inside Claude the page shows the design's own live set. If a visitor cannot have that, the hall takes its place.
self.useHall=()=>{if(hero)return;hero=true;document.documentElement.classList.add('hero');startHall()};
let wasUp=innerWidth<=700;addEventListener('resize',()=>{const u=innerWidth<=700;if(u!==wasUp){wasUp=u;draw()}});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)fs(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('stage').classList.contains('fs')){fs(false);if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});$('full').focus()}});
const hot=self.claude&&self.claude.hot,start=s=>{if(s&&s.size!==undefined){S.size=s.size;S.col=s.col}draw()};
if(hot&&hot.snapshot)hot.snapshot(()=>({size:S.size,col:S.col}));
if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data);
}
