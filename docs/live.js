// The 3D view is the desk's own design, running live and view-only inside this page.
// Phones, small screens and low-memory devices get a lighter hall, framed for a tall screen: the desk, a person for scale, plain walls and a sofa.
const FULL='https://claude.ai/artifact/3LpeFkuakosAQ4hDSGyLZJ#tab-try-it',LIGHT='https://claude.ai/artifact/TtsSCkpQSiDRn8p1AuYrfW#tab-try-it';
const n=navigator,small=document.documentElement.classList.contains('phone');
const light=small||(n.deviceMemory&&n.deviceMemory<=4)||(n.hardwareConcurrency&&n.hardwareConcurrency<=2)||(n.connection&&n.connection.saveData);
const link=light?LIGHT:FULL,box=document.getElementById('live');
const a=box.querySelector('a');if(a)a.href=link;
const show=async()=>{const embed=await self.claude?.use?.('embed');
 if(!embed?.render)return false;
 await embed.render(box,{server:'Artifacts',tool:'render_artifact',input:{slug:link},editable:false});return true};
let loading;
const fail=()=>{loading=null;box.innerHTML='<p id="msg">The 3D view could not load here. <a style="position:static" href="'+link+'">Open it on its own</a></p>'};
self.load3d=()=>loading??=show().then(ok=>{if(!ok)fail()},fail);
if(light&&!small)document.getElementById('stage').classList.add('tall'); // the light scene is framed for a tall screen
if(!small)show().catch(()=>{});
