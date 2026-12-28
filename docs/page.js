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
function draw(){const z=SIZES[S.size],c=COLS[S.col];
 $('size').innerHTML=SIZES.map((s,i)=>`<button id="z${i}" aria-pressed="${i===S.size}">${s.l} × ${s.d}</button>`).join('');
 $('col').innerHTML=COLS.map((c,i)=>`<button id="c${i}" aria-pressed="${i===S.col}"><i style="background:${c[1]}"></i>${c[0]}</button>`).join('');
 SIZES.forEach((_,i)=>$('z'+i).onclick=()=>{S.size=i;draw();$('z'+i).focus()});
 COLS.forEach((_,i)=>$('c'+i).onclick=()=>{S.col=i;draw();$('c'+i).focus()});
 $('fim').src=`fin${S.col}.webp`;$('fim').alt=`Cut-open sample: ${c[0].toLowerCase()} laminate over plywood layers`;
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
// Phones: the 3D view loads only when asked for, and opens full screen, so the page scrolls freely
$('go').onclick=e=>{if(!self.claude||!self.load3d)return;e.preventDefault();$('live').classList.add('on');open(true);self.load3d();$('full').focus()};
let wasUp=innerWidth<=700;addEventListener('resize',()=>{const u=innerWidth<=700;if(u!==wasUp){wasUp=u;draw()}});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)fs(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('stage').classList.contains('fs')){fs(false);if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});$(phone?'go':'full').focus()}});
const hot=self.claude&&self.claude.hot,start=s=>{if(s&&s.size!==undefined){S.size=s.size;S.col=s.col}draw()};
if(hot&&hot.snapshot)hot.snapshot(()=>({size:S.size,col:S.col}));
if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data);
}
