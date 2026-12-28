// The desk in a hall, drawn in the page itself. It draws a frame only when something moves.
import * as T from 'three';
import{GLTFLoader}from'three/examples/jsm/loaders/GLTFLoader.js';
const LEN=[1200,1500,1600,1800],DEP=[600,700,750,750],COL=['#ffffff','#f0efea','#232326','#82878c'];
const ACC=[['#3c473d','#c4633c'],['#9fb0ba','#2f5f98'],['#47474c','#d79a2b'],['#4c5b6b','#b8432f']];
const H=[[75,0],[90,155],[108,335],[123,488]];
T.ColorManagement.legacyMode=false;
export function open(root,S,opts){
 const low=opts.phone,st={place:'hall',h:0,open:false,size:S.size,col:S.col};
 const R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.02;
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
 const cv=R.domElement;cv.tabIndex=0;cv.setAttribute('role','img');cv.setAttribute('aria-label','The desk in a hall. Drag to look around, pinch to zoom.');root.append(cv);
 const sc=new T.Scene();sc.background=new T.Color('#e9e2d6');const cam=new T.PerspectiveCamera(32,1,.1,40);
 sc.add(new T.HemisphereLight('#fff3e2','#a88a6c',.95));
 const sun=new T.DirectionalLight('#ffe9c8',2.1);sun.position.set(2.4,3.6,3.2);sun.target.position.set(0,.5,-.1);sun.castShadow=true;const q=low?1024:2048;sun.shadow.mapSize.set(q,q);Object.assign(sun.shadow.camera,{left:-2.4,right:2.4,top:2.3,bottom:-1.8,near:.5,far:9});sun.shadow.bias=-.0004;sun.shadow.normalBias=.012;sun.shadow.radius=5;sc.add(sun,sun.target);
 const fill=new T.DirectionalLight('#dfe8f2',.32);fill.position.set(-3,2,3);sc.add(fill);
 // materials
 let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
 const tex=(w,h,f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
 const grain=(base,dark,lite,n)=>tex(1024,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const y=rnd()*h,a=2+rnd()*6,p=rnd()*6;g.strokeStyle=rnd()<.6?dark:lite;g.globalAlpha=.05+rnd()*.14;g.lineWidth=.5+rnd()*2;g.beginPath();for(let x=0;x<=w;x+=32)g.lineTo(x,y+a*Math.sin(x/w*6.2832+p));g.stroke()}});
 const boards=tex(1024,1024,(g,w,h)=>{const c=['#b98f63','#c19a6e','#b2875a','#bd9468'];g.fillStyle='#b98f63';g.fillRect(0,0,w,h);for(let r=0;r<8;r++){const o=rnd()*w;for(let k=-1;k<3;k++){const x=(o+k*w/1.5);g.fillStyle=c[rnd()*4|0];g.fillRect(x,r*h/8,w/1.5-2,h/8-2);if(x<0)g.fillRect(x+w*2,r*h/8,w/1.5-2,h/8-2)}g.globalAlpha=.1;g.strokeStyle='#6d4a2b';for(let i=0;i<14;i++){const y=r*h/8+rnd()*h/8;g.beginPath();g.moveTo(0,y);g.lineTo(w,y+rnd()*6-3);g.stroke()}g.globalAlpha=1;g.fillStyle='#8a653f';g.fillRect(0,(r+1)*h/8-2,w,2)}},2.6,2.6);
 const M=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.8,...o});
 const wal=grain('#7a5038','#3a2114','#9d7050',380),ply=grain('#dcbb8b','#b08a58','#f0dab4',160);
 const skin=M('#fff',{roughness:.6}),raw=M('#fff',{map:ply}),mc={};
 const mat=c=>mc[c]||=/2f4a5c|14181d/.test(c)?M('#10171e',{roughness:.25}):/b9bcc0|8f929/.test(c)?M('#a9acb0',{roughness:.45}):M(c,{roughness:.55});
 const pad=M('#fff',{roughness:.95}),cup=M('#fff',{roughness:.45});
 const B=(p,w,h,d,m,x,y,z,sh=true)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=sh;p.add(o);return o};
 const round=(w,h,d,r)=>{const s=new T.Shape(),x=w/2-r,y=h/2-r;s.absarc(x,y,r,0,Math.PI/2);s.absarc(-x,y,r,Math.PI/2,Math.PI);s.absarc(-x,-y,r,Math.PI,Math.PI*1.5);s.absarc(x,-y,r,Math.PI*1.5,Math.PI*2);const g=new T.ExtrudeGeometry(s,{depth:d-2*r*.6,bevelEnabled:true,bevelSize:r*.6,bevelThickness:r*.6,bevelSegments:low?2:4,curveSegments:low?5:10});g.translate(0,0,-(d-2*r*.6)/2);return g};
 const RB=(p,w,h,d,r,m,x,y,z)=>{const o=new T.Mesh(round(w-r*1.2,h-r*1.2,d,r),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const C=(p,a,b,h,m,x,y,z)=>{const o=new T.Mesh(new T.CylinderGeometry(a,b,h,low?20:32),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 // furniture and the person: see CREDITS.txt for where they come from
 const pic=(f,flip=false)=>new Promise(k=>new T.TextureLoader().load('p/'+f+'.webp',t=>{t.flipY=flip;t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;k(t)},undefined,()=>k(null)));
 const got={},model=n=>got[n]||=(async()=>{const r=await fetch(`p/${n}.json`);if(!r.ok)throw 0;const b=atob((await r.json()).b),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return(await new GLTFLoader().parseAsync(u.buffer,'')).scene})();
 const dress=(o,f)=>{o.traverse(m=>{if(m.isMesh){m.material=f(m.material.name);m.castShadow=m.receiveShadow=true}});return o};
 const later=(n,f)=>model(n).then(f).then(()=>{R.shadowMap.needsUpdate=true;dirty()}).catch(()=>{});
 let pl;const plant=()=>(pl||=(async()=>{const[o,a,b]=await Promise.all([model('plant'),pic('plant_base'),pic('plant_leaves')]),pm=M('#fff',{map:a}),lm=M('#fff',{map:b,alphaTest:.5,side:T.DoubleSide,roughness:.7});return dress(o,n=>/leav/.test(n)?lm:pm)})()).then(o=>o.clone());
 const cushion=(w,h,d,e,bend=0)=>{const g=new T.SphereGeometry(1,low?28:44,low?18:28),a=g.attributes.position,f=(v,s)=>Math.sign(v)*Math.abs(v)**e*s/2;for(let i=0;i<a.count;i++){const x=f(a.getX(i),w);a.setXYZ(i,x,f(a.getY(i),h),f(a.getZ(i),d)-bend*x*x)}g.computeVertexNormals();return g};
 // the two places
 const plane=(p,w,h,m,x,y,z,ry=0,rx=0)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.receiveShadow=true;p.add(o);return o};
 const floorM=M('#fff',{map:boards,roughness:.7});
 const places={};
 const FW=[1160,1380,1480,1680];let dep0=DEP[S.size],dep=dep0,fw0=FW[S.size],fw=fw0,frm=null;const WZ=()=>-(dep/2+60)/1000;
 function makePlace(n){const g=new T.Group(),hall=n==='hall',x0=-5,x1=hall?2.35:1.5,d=9,wc=M(hall?'#d9c7ab':'#c3c6b6',{roughness:1}),tr=M('#f6f2ea'),h=6;
  plane(g,x1-x0,h,wc,(x0+x1)/2,h/2,0);plane(g,d,h,wc,x0,h/2,d/2,Math.PI/2);plane(g,d,h,wc,x1,h/2,d/2,-Math.PI/2);
  const f=plane(g,x1-x0,d,floorM,(x0+x1)/2,0,d/2,0,-Math.PI/2);f.position.y=.0005;B(g,x1-x0,.09,.015,tr,(x0+x1)/2,.045,.008);
  const win=(z)=>{const w=new T.Group();B(w,.06,1.5,1.5,tr,0,0,0);const gl=new T.Mesh(new T.PlaneGeometry(1.36,1.36),new T.MeshBasicMaterial({color:'#cfe3ee'}));gl.rotation.y=-Math.PI/2;gl.position.x=-.032;w.add(gl);B(w,.07,1.4,.04,tr,-.02,0,0);w.position.set(x1-.02,1.6,z);g.add(w);g.win=w;g.x1=x1};
  if(hall){const dr=new T.Group();B(dr,.98,2.12,.05,tr,0,1.06,0);B(dr,.84,2.02,.02,M('#faf8f3'),0,1.02,.03);for(const y of[.5,1.45])for(const x of[-.2,.2])B(dr,.28,y<1?.62:.8,.012,M('#efebe2'),x,y,.042);C(dr,.018,.018,.05,M('#b08d57',{roughness:.4}),.34,1,.07).rotation.x=Math.PI/2;dr.position.set(1.62,0,.02);g.add(dr);
   later('sofa',o=>{const fab=low?M('#55705d',{roughness:.9}):new T.MeshPhysicalMaterial({color:'#48624f',roughness:.85,sheen:1,sheenRoughness:.45,sheenColor:new T.Color('#9fbfa6')}),leg=M('#2a2422',{roughness:.5}),ft=M('#b08d57',{roughness:.4,metalness:.3});dress(o,n=>/fabric/.test(n)?fab:/feet/.test(n)?ft:leg);o.rotation.y=-Math.PI/2;o.position.set(1.72,0,2.5);g.add(o)});
   if(!low)plant().then(o=>{o.scale.multiplyScalar(1.15);o.position.set(1.98,0,.95);g.add(o);R.shadowMap.needsUpdate=true;dirty()}).catch(()=>{})}
  else if(!low)later('seat',async o=>{const[a,b]=await Promise.all([pic('seat_fabric_mystere_mango_velvet'),pic('seat_wood_brown')]),fa=M('#c9764a',{map:a}),wo=M('#8a5c3c',{map:b}),me=M('#8c8a86',{roughness:.4});dress(o,n=>/fabric/.test(n)?fa:/wood/.test(n)?wo:me);o.rotation.y=-1.1;o.position.set(1.0,0,2.35);g.add(o)})
  if(!low||!hall)win(hall?1.2:1.35);
  if(!low){const rug=C(g,hall?1.25:1,hall?1.25:1,.012,M(hall?'#d9cbb2':'#8b9a8c',{roughness:1}),0,.007,1.35);rug.castShadow=false;
   const lp=new T.Group();C(lp,.17,.22,.28,new T.MeshStandardMaterial({color:'#f3e3c3',emissive:'#ffd9a0',emissiveIntensity:.35}),0,1.5,0);C(lp,.012,.012,1.4,M('#6b4a30'),0,.7,0);C(lp,.14,.15,.025,M('#4a3526'),0,.013,0);lp.position.set(-1.22,0,.35);g.add(lp);
   B(g,.62,.46,.03,M('#8a6442'),0,1.92,.02);B(g,.55,.39,.032,M(hall?'#5d8089':'#b0905f'),0,1.92,.022);B(g,.55,.14,.033,M(hall?'#3f5f58':'#6d5a45'),0,1.795,.023)}
  g.visible=false;sc.add(g);return places[n]=g}
 // desk
 const desk=new T.Group();desk.scale.setScalar(.001);desk.rotation.x=-Math.PI/2;sc.add(desk);
 const props=new T.Group();sc.add(props);let parts=[],labels=[],data={},cur=null;
 const dec=(s,K)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new K(u.buffer)};
 function geo(s){const p=dec(s.p,Int16Array),n=dec(s.n,Int8Array),N=p.length/3,P=new Float32Array(N*3),Q=new Float32Array(N*3),U=new Float32Array(N*2),lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
  for(let i=0;i<N*3;i++){P[i]=p[i]/10;Q[i]=n[i]/127;lo[i%3]=Math.min(lo[i%3],P[i]);hi[i%3]=Math.max(hi[i%3],P[i])}
  const e=hi.map((v,i)=>v-lo[i]),ax=[0,1,2].sort((a,b)=>e[b]-e[a]);for(let i=0;i<N;i++){const a=[0,1,2].map(j=>Math.abs(Q[i*3+j])),d=a.indexOf(Math.max(...a)),o=ax.filter(j=>j!==d);U[i*2]=P[i*3+o[0]]/1100;U[i*2+1]=P[i*3+o[1]]/420}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Q,3));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(new T.BufferAttribute(dec(s.i,Uint16Array),1));
  const tot=g.index.count/3,cs=['*'];let at=0;for(const[f,c,col]of s.g){if(f>at)g.addGroup(at*3,(f-at)*3,0);let i=cs.indexOf(col);if(i<0)i=cs.push(col)-1;g.addGroup(f*3,c*3,i);at=f+c}if(at<tot)g.addGroup(at*3,(tot-at)*3,0);return{g,cs}}
 const off=n=>{if(n==='top')return[0,0,330];if(n==='riser.board')return[0,0,640];if(/riser.plates\[[01]/.test(n))return[0,-70,480];if(/riser.plates/.test(n))return[0,70,480];if(/riser.webs/.test(n))return[0,0,480];
  if(/hanger/.test(n))return[0,-40,190];if(/^case.*left_side/.test(n))return[-60,-40,80];if(/^case.*right_side/.test(n))return[60,-40,80];if(/^case.*back/.test(n))return[0,80,80];if(/^case.*slide/.test(n))return[0,-40,80];
  if(/^drawer/.test(n)){const y=-380,z=-40;if(/box\.front/.test(n))return[0,y-150,z];if(/inner_front/.test(n))return[0,y-60,z];if(/inner_back/.test(n))return[0,y+60,z];if(/side_l/.test(n))return[-50,y,z];if(/side_r/.test(n))return[50,y,z];if(/bottom/.test(n))return[0,y,z-90];return null}
  if(n==='tray')return[0,260,-120];if(/^foot|lift_frame/.test(n))return[0,0,0];return null};
 const NAMES=[['riser.board','Platform'],['top','Desktop'],['case_right_box.hanger','Drawer case'],['drawer_right_box.front','Drawer'],['tray','Cable tray'],['foot_l','Lift frame']];
 function laptop(){const g=new T.Group(),a=M('#a9acb0',{roughness:.45}),k=M('#17191c',{roughness:.5});const b=new T.Mesh(round(300,208,14,9),a);b.position.set(0,0,8);const l=new T.Group();const s=new T.Mesh(round(300,206,8,9),a);const v=new T.Mesh(new T.PlaneGeometry(300,196),M('#1b2a33',{roughness:.3}));v.position.z=4.6;s.position.y=v.position.y=106;l.add(s,v);l.position.set(0,106,16);l.rotation.x=1.27;const kb=new T.Mesh(new T.PlaneGeometry(270,95),k);kb.position.set(0,32,15.6);g.add(b,l,kb);g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});return g}
 async function load(i){return data[i]||=fetch(`m/${i}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{delete data[i];throw e})}
 async function build(){const i=st.size,D=await load(i);if(i!==st.size)return;const was={};for(const p of parts)was[p.k]={b:p.b.clone(),q:p.o.quaternion.clone(),s:p.o.scale.clone(),box:p.box};desk.traverse(o=>o.geometry&&o.geometry.dispose());desk.clear();props.clear();parts=[];const G={};
  const two=i>1,cnt={},add=(n,o,base,mv=1)=>{desk.add(o);const c=cnt[n]=(cnt[n]||0)+1,p={n,o,b:base,mv,x:off(n),k:n+(c>1?c:'')};if(o.isMesh&&n!=='prop'){o.geometry.computeBoundingBox();p.box=o.geometry.boundingBox}parts.push(p);from(p);return p},from=(p,w=was[p.k])=>{p.b1=p.b.clone();p.q1=p.o.quaternion.clone();p.s1=p.o.scale.clone();p.b0=w?w.b.clone():p.b1;p.q0=w?w.q:p.q1;p.s0=p.s1;if(w&&w.box&&p.box&&!/^lift_frame|^screen/.test(p.n)){const A=w.box,B=p.box,sz=['x','y','z'].map(a=>{const n=B.max[a]-B.min[a];return n>.01?(A.max[a]-A.min[a])*w.s[a]/n:1});p.s0=new T.Vector3(...sz);p.b0.add(A.min.clone().multiply(w.s).sub(B.min.clone().multiply(p.s0)).applyQuaternion(p.q1))}else if(w&&/^screen/.test(p.n))p.s0=w.s};
  for(const p of D.parts){const h=G[p.s]||=geo(D.shapes[p.s]),fin=p.w&&p.c==='#75503a';const mk=()=>{const o=new T.Mesh(h.g,h.cs.map((c,j)=>j&&c!=='#d3b487'?mat(c):j?raw:p.w?(fin?skin:raw):mat(p.c||'#888')));o.castShadow=o.receiveShadow=true;o.matrix.fromArray(p.m);o.matrix.decompose(o.position,o.quaternion,o.scale);return o};
   if(p.n==='screen')for(const d of[-1,1]){const o=mk();o.position.x=two||d>0?310*d:0;o.rotation.z=two||d>0?-.1*d:0;if(d>0&&!two){o.position.z+=420;o.scale.setScalar(.001)}add(d<0?'screen':'screen2',o,o.position.clone())}else{const o=mk();add(p.n,o,o.position.clone(),/^foot/.test(p.n)?0:1)}}
  const Y=n=>parts.find(p=>p.n===n).b.y,dl=Y('drawer_right_box.front')-Y('drawer_left_box.front'),dm=Y('mid_right[0]')-Y('mid_left[0]');for(const p of parts){if(/^drawer_left/.test(p.n))p.b.y+=dl;if(/^mid_left/.test(p.n))p.b.y+=dm}
  for(const p of parts)from(p);
  {const f=parts.find(p=>p.n==='lift_frame'),g=f.o.geometry=f.o.geometry.clone();frm={g,x:Float32Array.from(g.attributes.position.array)}}
  const lp=laptop();lp.position.set(...D.laptop);lp.position.z+=3;add('laptop',lp,lp.position.clone());
  const Z=740,L=LEN[i],W=DEP[i],pr=o=>{o.castShadow=o.receiveShadow=true;add('prop',o,o.position.clone());return o},cy=(a,b,h,m,x,y,z)=>{const o=new T.Mesh(new T.CylinderGeometry(a,b,h,24),m);o.rotation.x=Math.PI/2;o.position.set(x,y,z+h/2);return pr(o)};
  const mt=new T.Mesh(new T.BoxGeometry(620,300,3),pad);mt.position.set(0,-W/2+190,Z+1.5);pr(mt);
  cy(39,35,90,cup,L/2-150,-W/2+170,Z);const hd=new T.Mesh(new T.TorusGeometry(24,6,8,20),cup);hd.rotation.x=Math.PI/2;hd.position.set(L/2-108,-W/2+170,Z+46);pr(hd);
  const bk=new T.Mesh(new T.BoxGeometry(150,210,26),M('#2f5a4a'));bk.position.set(-L/2+150,-W/2+200,Z+13);bk.rotation.z=.2;pr(bk);
  plant().then(o=>{if(cur!==i)return;o.scale.multiplyScalar(low?380:400);o.rotation.x=Math.PI/2;o.position.set(-L/2+130,W/2-140,Z);add('plant',o,o.position.clone());pose();dirty()}).catch(()=>{});
  cur=i;paint();dep0=dep;fw0=fw;if(Object.keys(was).length)v.mo=0;else{dep=DEP[i];fw=FW[i]}pose();frame0();dirty()}
 function paint(){skin.map=st.col?null:wal;skin.color.set(COL[st.col]);skin.needsUpdate=true;pad.color.set(ACC[st.col][0]);cup.color.set(ACC[st.col][1])}
 // person and chair
 const man=new T.Group(),bo={},rest={},V3=(x,y,z)=>new T.Vector3(x,y,z),UP=V3(0,1,0);sc.add(man);let rig=null,hipY=0;
 const manIn=later('man',async o=>{const[b,h,e]=await Promise.all([pic('man_body',true),pic('man_head',true),pic('man_opacity',true)]);const bm=M('#fff',{map:b,roughness:.85}),hm=M('#fff',{map:h,roughness:.7}),em=M('#fff',{map:e,alphaTest:.4,alphaToCoverage:true,side:T.DoubleSide,roughness:.8});
  dress(o,n=>/head/.test(n)?hm:/opac/.test(n)?em:bm);o.traverse(m=>{m.frustumCulled=false;if(m.isBone||/^Bip01/.test(m.name))bo[m.name.replace('Bip01_','')]=m});
  const w=new T.Group();w.rotation.y=Math.PI;w.scale.setScalar(.0097);w.add(o);man.add(w);const p=man.position.clone();man.position.set(0,0,0);man.updateMatrixWorld(true);for(const n in bo)rest[n]={q:bo[n].getWorldQuaternion(new T.Quaternion()),p:bo[n].getWorldPosition(V3())};man.position.copy(p);hipY=rest.Bip01.p.y;rig=w;pose()});
 // aim every bone from the pose it was drawn in; positions are in the person's own space
 const bw={},turn=(n,q)=>{bw[n]=q;const b=bo[n];b.quaternion.copy((bw[b.parent.name.replace('Bip01_','')]||b.parent.getWorldQuaternion(new T.Quaternion())).clone().invert().multiply(q));b.updateMatrixWorld(true)},at=n=>man.worldToLocal(bo[n].getWorldPosition(V3()));
 const tilt=(n,a)=>turn(n,new T.Quaternion().setFromAxisAngle(V3(1,0,0),a).multiply(rest[n].q)),aim=(n,k,d)=>turn(n,new T.Quaternion().setFromUnitVectors(rest[k].p.clone().sub(rest[n].p).normalize(),d.clone().normalize()).multiply(rest[n].q));
 function reach(a,b,c,to,pole){const A=at(a),l1=rest[a].p.distanceTo(rest[b].p),l2=rest[b].p.distanceTo(rest[c].p),d=to.clone().sub(A),L=Math.min(d.length(),(l1+l2)*.995);d.normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),y=Math.sqrt(Math.max(0,l1*l1-x*x)),n=pole.clone().addScaledVector(d,-pole.dot(d)).normalize(),mid=d.clone().multiplyScalar(x).addScaledVector(n,y);aim(a,b,mid);aim(b,c,d.multiplyScalar(L).sub(mid))}
 function setMan(k,wy,wz){if(!rig)return;man.updateMatrixWorld(true);const mix=(a,b)=>a+(b-a)*k,B0=bo.Bip01;
  B0.position.copy(B0.parent.worldToLocal(man.localToWorld(V3(0,mix(.555,hipY-.008),mix(.03,.02)))));B0.updateMatrixWorld(true);
  const ln=mix(-.03,-.05);turn('Bip01',rest.Bip01.q.clone());turn('Pelvis',rest.Pelvis.q.clone());tilt('Spine',ln*.5);tilt('Spine1',ln);tilt('Spine2',ln*1.5);tilt('Neck',mix(-.06,-.1));tilt('Head',mix(-.1,-.2));
  for(const[S,s]of[['L',-1],['R',1]]){const e=rest[S+'_Thigh'].p.x>0?1:-1;
   turn(S+'_Clavicle',rest[S+'_Clavicle'].q.clone());reach(S+'_UpperArm',S+'_Forearm',S+'_Hand',V3(e*.125,wy,wz),V3(e*.75,-1,.35));
   const hd=rest[S+'_Finger2'].p.clone().sub(rest[S+'_Hand'].p).normalize(),fl=V3(-e*Math.abs(hd.y),-Math.abs(hd.x),0).normalize(),X=(a,b)=>{const z=a.clone().cross(b).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(a,z.clone().cross(a).normalize(),z))},to=V3(-e*.12,-.12,-1).normalize();turn(S+'_Hand',X(to,V3(0,-1,-.1)).multiply(X(hd,fl).invert()).multiply(rest[S+'_Hand'].q));
   reach(S+'_Thigh',S+'_Calf',S+'_Foot',V3(e*mix(.13,.11),rest[S+'_Foot'].p.y,mix(-.4,k<1?-.4*(1-k):.02)),V3(e*.12,.25,-1));turn(S+'_Foot',new T.Quaternion().setFromAxisAngle(UP,-e*.1).multiply(rest[S+'_Foot'].q))}}
 const chair=new T.Group(),cm=M('#3b4a5e',{roughness:.95}),dk=M('#2b2c2e',{roughness:.6});const put=(g,m,x,y,z,rx=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.x=rx;o.castShadow=o.receiveShadow=true;chair.add(o)};put(cushion(.5,.09,.48,.42),cm,0,.425,0);put(cushion(.46,.56,.075,.42,.55),cm,0,.83,.265,.1);for(const x of[-.28,.28]){put(cushion(.06,.03,.26,.5),dk,x,.64,.03);B(chair,.022,.24,.04,dk,x,.52,.06);B(chair,.1,.02,.04,dk,x*.86,.4,.06)}B(chair,.06,.32,.025,dk,0,.55,.27);C(chair,.026,.026,.33,dk,0,.23,0);for(let i=0;i<5;i++){const a=i*1.2566,o=B(chair,.29,.03,.045,dk,Math.cos(a)*.145,.07,Math.sin(a)*.145);o.rotation.y=-a;const w=C(chair,.026,.026,.045,dk,Math.cos(a)*.28,.027,Math.sin(a)*.28);w.rotation.z=Math.PI/2}sc.add(chair);
 // state that moves
 const v={lift:0,dr:0,ex:0,up:0,mo:1,away:0},goal={...v};let front=false;
 function pose(){const e=v.ex,m=v.mo,E=m<.5?4*m*m*m:1-Math.pow(2-2*m,3)/2,cl=x=>Math.max(0,Math.min(1,x));
  dep=dep0+(DEP[st.size]-dep0)*E;if(cur===st.size){const w=fw0+(FW[cur]-fw0)*E;if(w!==fw||m===1){fw=w;if(frm){const P=frm.g.attributes.position,d=(fw-FW[cur])/2;for(let i=0;i<P.count;i++){const x=frm.x[i*3];P.array[i*3]=x+Math.sign(x)*d}P.needsUpdate=true}}}
  for(const p of parts){const t=p.k==='screen2'?(p.s1.x>.5?cl(E*2-1):cl(E*2)):p.k==='screen'?cl(E*2):E;p.b.lerpVectors(p.b0,p.b1,t);p.o.quaternion.slerpQuaternions(p.q0,p.q1,t);p.o.scale.lerpVectors(p.s0,p.s1,p.k==='screen2'?cl(t*2):t);if(p.k==='screen2')p.gone=p.o.scale.x<.01}
  for(const k in places)places[k].position.z=WZ();
  for(const p of parts){const x=p.x,hide=e>.02&&!x||p.gone;p.o.visible=!hide;p.o.position.copy(p.b);if(x)p.o.position.add(new T.Vector3(x[0]*e,x[1]*e,x[2]*e));if(p.mv)p.o.position.z+=v.lift;if(/^drawer/.test(p.n))p.o.position.y-=v.dr*190;if(/^mid/.test(p.n))p.o.position.y-=v.dr*95}
  const f=dep/2000,on=st.place!=='apart';man.visible=chair.visible=on&&v.away<1;for(const g of[man,chair])g.traverse(o=>{if(o.isMesh){const a=v.away>0,t=o.material;if(t.transparent!==a){t.transparent=a;t.needsUpdate=true}t.opacity=1-v.away;o.castShadow=v.away<.5}});const k=v.up;man.position.set(0,0,f+.33-.05*k);if(on)setMan(k,.8+v.lift/1000,-.4+.05*k);chair.position.set(.8*k,0,f+.36+.5*k);chair.rotation.y=.5*k;R.shadowMap.needsUpdate=true}
 // camera
 const c={a:-.62,e:.16,d:4,ty:.86,tx:.05},cg={...c};let box=[1,1];
 function frame0(now){const asp=box[0]/box[1],ap=st.place==='apart',[pt0,pb]=opts.pad(),k=box[1]/Math.max(120,box[1]-pt0-pb),w=front&&!ap?2.15:LEN[st.size]/1000+(ap?1:pt0+pb&&asp<1?.45:.75),tall=(ap?1.9:2.15)*k,vt=2*Math.tan(cam.fov*Math.PI/360);cg.d=Math.min(9,Math.max(w/(vt*asp),tall/vt)+.35);cg.ty=ap?.86:front?.92:.9;if(now)Object.assign(c,cg)}
 function place(){const x=Math.sin(c.a)*Math.cos(c.e)*c.d+c.tx,y=Math.max(.15,c.ty+Math.sin(c.e)*c.d),z=Math.cos(c.a)*Math.cos(c.e)*c.d;cam.position.set(x,y,z);cam.lookAt(c.tx,c.ty,0);for(const k in places){const g=places[k];if(g.win)g.win.visible=x<g.x1-.05}cam.updateMatrixWorld()}
 let raf=0,last=0,alive=true;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function tick(t){raf=0;if(!alive)return;const dt=Math.min(.05,(t-last)/1000||.016);last=t;let mv=false,ps=false;
  for(const k in v){const r=goal[k]-v[k];if(r){const sp=k==='lift'?300:k==='up'?1.1:k==='mo'?1.05:k==='away'?3:1.5;const s=calm?Math.abs(r):sp*dt;v[k]=Math.abs(r)<=s?goal[k]:v[k]+Math.sign(r)*s;ps=mv=true}}
  for(const k in c){const r=cg[k]-c[k];if(Math.abs(r)>.0008){c[k]+=calm?r:r*Math.min(1,dt*9);mv=true}}
  if(ps)pose();place();R.render(sc,cam);tags();if(mv)dirty()}
 function dirty(){if(!raf&&alive){if(!last||performance.now()-last>100)last=performance.now();raf=requestAnimationFrame(tick)}}
 const tagBox=document.createElement('div');tagBox.className='tags';root.append(tagBox);labels=NAMES.map(([n,t])=>{const e=document.createElement('span');e.textContent=t;tagBox.append(e);return{n,e}});
 function tags(){const on=st.place==='apart'&&v.ex>.95;tagBox.style.opacity=on?1:0;if(!on)return;const used=[];for(const l of labels){const p=parts.find(p=>p.n===l.n);if(!p)continue;const b=new T.Box3().setFromObject(p.o),q=b.getCenter(new T.Vector3());if(l.n==='top')q.x-=.4;if(l.n==='riser.board')q.x+=.2;if(l.n==='foot_l')q.y=.3;q.project(cam);let x=(q.x+1)/2*box[0],y=(1-q.y)/2*box[1];x=Math.max(56,Math.min(box[0]-56,x));for(const u of used)if(Math.abs(u[1]-y)<28&&Math.abs(u[0]-x)<110)y=u[1]+28;used.push([x,y]);l.e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`}}
 function size(){const r=root.getBoundingClientRect();if(!r.width||!r.height)return;box=[r.width,r.height];R.setPixelRatio(Math.min(devicePixelRatio||1,low?1.75:2));R.setSize(r.width,r.height);cam.aspect=r.width/r.height;{const[a,b]=opts.pad();if(a||b)cam.setViewOffset(r.width,r.height,0,(b-a)/2,r.width,r.height);else cam.clearViewOffset()}cam.updateProjectionMatrix();frame0();dirty()}
 const ro=new ResizeObserver(size);ro.observe(root);
 // touch: one finger turns, two fingers zoom
 const pt=new Map();let pin=0;let wideOn=false;cv.style.touchAction='pan-y';
 cv.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);pin=0});
 cv.addEventListener('pointermove',e=>{const p=pt.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===1){cg.a=Math.max(-1.25,Math.min(1.1,cg.a-dx*.0055));if(wideOn||e.pointerType==='mouse')cg.e=Math.max(-.02,Math.min(.95,cg.e+dy*.004))}else{const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pin)zoom(pin/d);pin=d}dirty()});
 const up=e=>{pt.delete(e.pointerId);pin=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 const zoom=k=>{cg.d=Math.max(1.5,Math.min(8.5,cg.d*k));dirty()};cv.addEventListener('wheel',e=>{if(!wideOn&&!e.ctrlKey)return;e.preventDefault();zoom(Math.exp(e.deltaY*.001))},{passive:false});
 cv.addEventListener('keydown',e=>{const k={ArrowLeft:[.15,0],ArrowRight:[-.15,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key];if(k){e.preventDefault();cg.a=Math.max(-1.25,Math.min(1.1,cg.a+k[0]));cg.e=Math.max(-.02,Math.min(.95,cg.e+k[1]));dirty()}});
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();opts.lost&&opts.lost()});
 let was='';function go(){const n=st.place==='room'?'room':'hall';if(!places[n]){makePlace(n).position.z=WZ()}for(const k in places)places[k].visible=k===n;const ap=st.place==='apart';goal.ex=ap?1:0;goal.lift=ap?0:H[st.h][1];goal.dr=st.open&&!ap?1:0;goal.up=st.h&&!ap?1:0;goal.mo=1;goal.away=front&&!ap?1:0;if(ap)cg.e=.3;pose();if(was!==st.place+front){was=st.place+front;frame0()}dirty()}
 go();const ready=Promise.all([build(),Promise.race([Promise.allSettled([manIn,plant()]),new Promise(k=>setTimeout(k,5000))])]).then(()=>{size();frame0(true);dirty()});
 const side=()=>{if(front){front=false;cg.a=-.62;cg.e=.16}};
 return{ready,st,set(o){const s=o.size!==undefined&&o.size!==st.size,cc=o.col!==undefined&&o.col!==st.col;const other=['place','h','open'].some(k=>o[k]!==undefined&&o[k]!==st[k]);Object.assign(st,o);if(s&&wideOn&&st.place!=='apart'){front=true;cg.a=0;cg.e=.3}else if(other)side();if(cc)paint();if(s)build().catch(()=>{});go()},stop(){alive=false;cancelAnimationFrame(raf);raf=0},full(on){wideOn=on;if(on)[0,1,2,3].forEach(i=>load(i).catch(()=>{}));else{side();go()}cv.style.touchAction=on?'none':'pan-y';size()},wake(){alive=true;size();dirty()},v,info:()=>R.info.render}
}
