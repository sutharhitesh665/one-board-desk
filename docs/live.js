// The 3D view is the desk's own design, running live and view-only inside this page.
// Phones, small screens and low-memory devices get a lighter hall: the desk, a person for scale, plain walls and a sofa.
const FULL='https://claude.ai/artifact/3LpeFkuakosAQ4hDSGyLZJ#tab-try-it',LIGHT='https://claude.ai/artifact/TtsSCkpQSiDRn8p1AuYrfW#tab-try-it';
const n=navigator,small=matchMedia('(pointer:coarse) and (hover:none)').matches||Math.min(screen.width,screen.height)<700;
const light=small||(n.deviceMemory&&n.deviceMemory<=4)||(n.hardwareConcurrency&&n.hardwareConcurrency<=2)||(n.connection&&n.connection.saveData);
const link=light?LIGHT:FULL,box=document.getElementById('live');
const a=box.querySelector('a');if(a)a.href=link;
const embed=await self.claude?.use?.('embed');
await embed?.render?.(box,{server:'Artifacts',tool:'render_artifact',input:{slug:link},editable:false});
