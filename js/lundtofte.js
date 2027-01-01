{
const M={"slab": [0, 1908], "clt": [5724, 5232], "col": [21420, 1692], "beam": [26496, 10224], "roof": [57168, 4074], "wall": [69390, 24270], "stair": [142200, 26832], "ahu": [222696, 576], "hp": [224424, 1437], "sup": [228735, 69882], "ret": [438381, 8064], "hs": [462573, 17280], "hr": [514413, 16128], "fcu": [562797, 14688], "deck": [606861, 1332], "found": [610857, 11772], "waste": [646173, 144], "cold": [646605, 144], "elec": [647037, 288], "wire": [647901, 41400], "sock": [772101, 17388]},sec=document.getElementById('sv'),v=sec.querySelector('.svv'),$=i=>sec.querySelector('#sv-'+i);
sec.querySelector('.svc').innerHTML='<p>Show <b id="sv-nm"></b></p><div class="svp" id="sv-pk" role="group" aria-label="System"></div><ul class="svk" id="sv-ky"></ul><div class="svr"><p class="svf" id="sv-fact" aria-live="polite"></p><div><label class="cu">Cut the building open <output id="sv-co"></output><input type="range" id="sv-cu" min="0" max="100" value="0"></label><label><input type="checkbox" id="sv-sl" checked>Floors and walls</label></div></div>';
v.insertAdjacentHTML('beforeend','<button class="fs" id="sv-fs" type="button">Full screen</button><div class="svz"><button id="sv-zo" type="button" aria-label="Zoom out">−</button><button id="sv-zi" type="button" aria-label="Zoom in">+</button><button id="sv-rs" type="button">Reset</button></div>');
const C={col:'#C9A878',beam:'#C9A878',clt:'#D9D2C6',slab:'#C9C7C2',roof:'#DCD6CB',wall:'#CFCBC4',stair:'#A9A6A0',deck:'#CDBFA8',sup:'#2F7FB8',ahu:'#2F7FB8',ret:'#B0623C',hs:'#B8322A',hr:'#DE8F55',hp:'#B8322A',fcu:'#7B9C84',cold:'#1F62A8',waste:'#6A4324',elec:'#D99A12',wire:'#D99A12',sock:'#8A3FA0',found:'#7E8387'};
const S={
all:['all the systems together',['sup','ahu','ret','hs','hr','hp','fcu','cold','waste','elec','wire'],[['Supply air','sup'],['Return air','ret'],['Heating and cooling, supply','hs'],['Return','hr'],['Cold water','cold'],['Waste water','waste'],['Power','elec']],'Everything that serves the rooms','The large machines stand in the north court. Ducts go under the ground floor to the services core beside the washrooms, rise there, and branch out on each floor.',['ahu','hp','ris','stk','msb']],
air:['the air',['sup','ahu','ret'],[['Supply air','sup'],['Return air','ret']],'Air','One air handling unit in the north court feeds four round risers, 600 mm each, in the services core. Supply air reaches the rooms through 102 diffusers.',['ahu','ris','dif']],
heat:['heating and cooling',['hs','hr','hp','fcu'],[['Supply','hs'],['Return','hr'],['Fan coils','fcu']],'Heating and cooling','A reversible chiller and heat pump of 246 kW sends warm or cold water to 36 fan coils, one in each volume on each floor.',['hp','fcu']],
water:['the water',['cold','waste'],[['Cold water','cold'],['Waste water','waste']],'Water in, waste out','Two cold water risers and two waste stacks stand behind the washrooms. The stacks go on through the roof for air.',['cw','stk','stn']],
power:['the power',['elec','wire','sock'],[['Boards and cable routes','elec'],['Sockets','sock']],'Power at every table','The main switchboard has its own fire-rated room next to the bike room. A cable ladder climbs the services core to one board on each floor, and from there cables run under the floor finish to every table and to points along the walls.',['msb','fb','tab','wal']],
frame:['the timber frame',['col','beam'],[['Spruce glulam','col']],'Timber frame','Spruce glulam columns and beams carry cross-laminated timber floors. Bridges join the volumes around the atrium.',['col','brg','flr']],
piles:['the foundation',['found'],[['Precast concrete','found']],'Foundation','Each column stands on a pile cap. Ground beams tie the caps together and 126 piles take the load into the clay till.',['pil','sla']]};
const F={ahu:['air handling unit',[-2.85,22.5,2.1],'Air handling unit','A heating and cooling coil of 88 kW. It stands outdoors in the north court.'],
hp:['chiller and heat pump',[-2.85,27.8,2.5],'Chiller and heat pump','246 kW. It makes the cold or warm water for the fan coils and for the air handling unit.'],
ris:['duct risers',[-5.15,3.3,14.2],'Duct risers','Four round ducts, 600 mm each, beside the washrooms.'],
dif:['diffusers',[-15,18,17.6],'Diffusers','102 in the building, fed by the round ducts under the ceilings.'],
fcu:['fan coils',[7,17,10.5],'Fan coils','36 units, one for each volume on each floor.'],
stk:['waste stack',[1.04,4.4,22.9],'Waste stack, south','110 mm outside. It goes through the roof. The main drain under the site is 160 mm and is not modelled.'],
stn:['north waste stack',[.84,9.28,22.9],'Waste stack, north','110 mm outside, beside the second group of washrooms.'],
cw:['cold water risers',[1.0,6.4,5.8],'Cold water risers','28 mm each, from a 35 mm supply pipe.'],
msb:['main switchboard',[-14.9,11.4,2.1],'Main switchboard','400 A. The peak load is about 207 kW, or 270 kVA.'],
fb:['floor boards',[-4,5,12.6],'Floor distribution boards','One on each of the six floors, 63 A each.'],
tab:['desk sockets',[6.6,17.3,19.5],'Sockets on the tables','322 tables and desks have their own sockets with USB-C, also the ones on the decks.'],
wal:['wall sockets',[-17.8,16,11.8],'Wall sockets','161 double sockets with USB-C, along the solid walls.'],
col:['columns',[-17.8,15.8,9.6],'Columns','47 columns in spruce glulam, 360 by 360 mm.'],
brg:['bridges',[-4.5,10.9,7.6],'Bridges','Glulam beams of 160 by 480 mm, and 320 by 600 mm on the outer bridges.'],
flr:['floors',[8.4,15.6,15],'Floors','Cross-laminated timber, 200 mm.'],
pil:['piles',[-12,-10.8,-9],'Piles','126 precast piles, 250 by 250 mm and 12 m long.'],
sla:['ground slab',[9.6,20,0],'Ground slab','Concrete, 150 mm.']};
let cur='all',pin=null,T,R,sc,cam,ct,me={},gnd,lab={},dirty=true,plane,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fact=(t,p)=>{$('fact').innerHTML='';const s=document.createElement('strong');s.textContent=t;$('fact').append(s,p)};
const base=()=>{const q=S[cur];pin?fact(F[pin][2],F[pin][3]):fact(q[3],q[4])};
function pick(k){cur=k;pin=null;const q=S[k];$('nm').textContent=q[0];[...$('pk').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));
$('ky').replaceChildren(...q[2].map(([n,c])=>{const l=document.createElement('li'),i=document.createElement('i');i.style.background=C[c];l.append(i,n);return l}));base();paint()}
function paint(){if(!sc)return;const on=new Set(S[cur][1]),sh=$('sl').checked,fr=cur==='frame';
for(const k in me){const m=me[k],u=m.material,a=on.has(k);let o=a?1:0;
if(!a){if(k==='col'||k==='beam')o=.30;else if(k==='slab'||k==='deck')o=sh?.5:.25;else if(k==='clt')o=sh?.20:.05;else if(k==='wall')o=sh?.075:0;else if(k==='roof')o=sh?.28:0;else if(k==='stair')o=sh?.12:0}
m.visible=o>0;u.opacity=o;u.transparent=true;u.depthWrite=o>.9;m.renderOrder=o<1?1:3;m.receiveShadow=k==='deck'||k==='slab';m.castShadow=a||k==='clt'||k==='roof'||k==='col'||k==='beam';u.color.set(a||o>.9?C[k]:(k==='deck'?'#CDBFA8':'#A19E97'));u.needsUpdate=true}
const g=cur==='piles'?.22:(cur==='air'||cur==='all'?.62:1);gnd.forEach(x=>{x.material.opacity=g;x.material.transparent=g<1;x.material.depthWrite=g===1;x.renderOrder=0;x.material.needsUpdate=true});
for(const k in lab){const a=S[cur][5].includes(k);lab[k].hidden=!a;lab[k].setAttribute('aria-pressed',k===pin)}R.shadowMap.needsUpdate=true;dirty=true}
function home(){const w=v.clientWidth/v.clientHeight,d=w<1.45?Math.min(150,84*1.45/w):84;cam.position.set(-.60*d,.47*d,.78*d);ct.target.set(-4,cur==='piles'?3:8.2,-6);ct.update();dirty=true}
function size(){const w=v.clientWidth,h=v.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=true}
function tags(){const w=v.clientWidth,h=v.clientHeight,put=[],p=new T.Vector3;for(const k in lab){const e=lab[k];if(e.hidden)continue;const[x,y,z]=F[k][1];p.set(x,z,-y).project(cam);let X=Math.round((p.x+1)/2*w)+4,Y=Math.round((1-p.y)/2*h)-13,W=e.offsetWidth;X=Math.max(4,Math.min(w-W-4,X));Y=Math.max(4,Math.min(h-30,Y));for(let i=0;i<8;i++){const c=put.find(q=>X<q[0]+q[2]+4&&q[0]<X+W+4&&Math.abs(Y-q[1])<29);if(!c)break;Y=c[1]+29}put.push([X,Y,W]);e.style.transform=`translate(${X}px,${Y}px)`}}
async function go(){T=window.THREE;if(!T||!T.OrbitControls)throw 0;const A=new Int16Array(Uint8Array.from(atob(window.LT_MODEL),c=>c.charCodeAt(0)).buffer);delete window.LT_MODEL;
R=new T.WebGLRenderer({antialias:true,alpha:true});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.localClippingEnabled=true;
sc=new T.Scene;cam=new T.PerspectiveCamera(30,1,1,600);plane=new T.Plane(new T.Vector3(0,0,-1),99);
sc.add(new T.HemisphereLight('#ffffff','#d9cfb8',.72));const s=new T.DirectionalLight('#fff4e0',.45);s.position.set(-45,70,38);s.target.position.set(-4,0,-6);s.castShadow=true;s.shadow.mapSize.set(2048,2048);Object.assign(s.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:1,far:220});s.shadow.bias=-.0008;s.shadow.normalBias=.06;sc.add(s,s.target);
for(const k in M){const[o,n]=M[k],P=new Float32Array(n*3);for(let i=0;i<P.length;i++)P[i]=A[o+i]/200;const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(P,3));g.computeVertexNormals();
const m=new T.Mesh(g,new T.MeshLambertMaterial({side:T.DoubleSide,clippingPlanes:k==='found'?[]:[plane],clipShadows:true}));m.receiveShadow=true;me[k]=m;sc.add(m);
if(['clt','roof','slab','deck'].includes(k)){const l=new T.LineSegments(new T.EdgesGeometry(g,40),new T.LineBasicMaterial({color:'#6E6A62',transparent:true,opacity:.42,depthWrite:false,clippingPlanes:[plane]}));l.renderOrder=1;m.add(l)}}
const bx=(x0,x1,y0,y1,h,c,z=0)=>{const m=new T.Mesh(new T.BoxGeometry(x1-x0,h,y1-y0),new T.MeshLambertMaterial({color:c}));m.position.set((x0+x1)/2,z-h/2,-(y0+y1)/2);m.receiveShadow=true;sc.add(m);return m};
gnd=[bx(-30,30,-30,36,.55,'#C3CDA3',-.17)];
ct=new T.OrbitControls(cam,R.domElement);ct.enableDamping=!still;ct.dampingFactor=.09;ct.enableZoom=false;ct.enablePan=false;ct.maxPolarAngle=1.72;ct.minDistance=18;ct.maxDistance=170;ct.addEventListener('change',()=>dirty=true);
R.domElement.tabIndex=0;R.domElement.setAttribute('role','img');R.domElement.setAttribute('aria-label','3D model of the building. Arrow keys turn it.');v.prepend(R.domElement);v.querySelector('.svw').remove();
for(const k in F){const e=document.createElement('button');e.type='button';e.className='lb';e.textContent=F[k][0];e.onmouseenter=()=>fact(F[k][2],F[k][3]);e.onmouseleave=base;e.onclick=()=>{pin=pin===k?null:k;for(const j in lab)lab[j].setAttribute('aria-pressed',j===pin);base()};lab[k]=e;v.append(e)}
size();pick(cur);home();new ResizeObserver(size).observe(v);
const turn=(a,b)=>{const q=new T.Spherical().setFromVector3(cam.position.clone().sub(ct.target));q.theta+=a;q.phi=Math.max(.15,Math.min(1.7,q.phi+b));cam.position.setFromSpherical(q).add(ct.target);ct.update();dirty=true};
R.domElement.onkeydown=e=>{const m={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]}[e.key];if(m){e.preventDefault();turn(...m)}};
const zoom=f=>{const q=cam.position.clone().sub(ct.target);q.setLength(Math.max(18,Math.min(170,q.length()*f)));cam.position.copy(ct.target).add(q);ct.update();dirty=true};
$('zi').onclick=()=>zoom(.82);$('zo').onclick=()=>zoom(1.22);$('rs').onclick=()=>{$('cu').value=0;cut();home()};R.domElement.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey||document.fullscreenElement===v){e.preventDefault();zoom(Math.exp(e.deltaY*.0012))}},{passive:false});
(function loop(){requestAnimationFrame(loop);ct.update();if(dirty){dirty=false;R.render(sc,cam);tags()}})()}
function cut(){const q=+$('cu').value,y=-24+q/100*48;$('co').textContent=q?'':'(off)';if(plane){plane.constant=q?-y:99;R.shadowMap.needsUpdate=true;dirty=true}}
for(const k in S){const b=document.createElement('button');b.type='button';b.dataset.k=k;b.textContent={all:'All systems',air:'Air',heat:'Heating and cooling',water:'Water',power:'Power',frame:'Timber frame',piles:'Piles'}[k];b.onclick=()=>{const p=(k==='piles')!==(cur==='piles');pick(k);if(p&&cam)home()};$('pk').append(b)}
$('cu').oninput=cut;$('sl').onchange=paint;if(!v.requestFullscreen)$('fs').hidden=true;$('fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():v.requestFullscreen().catch(()=>{$('fs').hidden=true});document.addEventListener('fullscreenchange',()=>$('fs').textContent=document.fullscreenElement?'Close':'Full screen');
pick('all');cut();go().catch(e=>{console.error(e);const p=v.querySelector('.svw');if(p)p.textContent='The 3D model could not load here. The sections below show the same building.'});
}