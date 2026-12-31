import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {buildAthens} from './athens.js?v=3.22';
import {buildSyntagma,synRoute} from './syntagma.js?v=3.22';
import {buildScene} from './scene.js?v=3.22';
const V='3.22';const PAGEV='30';// V=資源快取版本；PAGEV=對外網址版本
const $=s=>document.querySelector(s);
const isPhone=()=>innerWidth<=760;
const [GEO,DATA,SYND,RTS]=await Promise.all([fetch('data/geo.json?v='+V).then(r=>r.json()),fetch('data/stations.json?v='+V).then(r=>r.json()),fetch('data/syntagma.json?v='+V).then(r=>r.json()).catch(()=>null),fetch('data/routes.json?v='+V).then(r=>r.json()).catch(()=>({}))]);
const ST=DATA.stations;
const CC={GR:0x7DB8E8,TR:0xE0A85C,IT:0xC8553D,PL:0xE8A04A};
const CCs={GR:'#7DB8E8',TR:'#E0A85C',IT:'#C8553D',PL:'#E8A04A'};
const pad=n=>String(n).padStart(2,'0');
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ================= renderer =================
const renderer=new THREE.WebGLRenderer({antialias:true,logarithmicDepthBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,isPhone()?1.75:2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
$('#stage').appendChild(renderer.domElement);
const camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,0.5,900);
const controls=new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;controls.dampingFactor=0.08;controls.zoomSpeed=1.1;controls.rotateSpeed=0.7;
function bgTex(a,b,c){const cv=document.createElement('canvas');cv.width=4;cv.height=256;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);
 gr.addColorStop(0,a);gr.addColorStop(.55,b);gr.addColorStop(1,c);g.fillStyle=gr;g.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;return t;}
const tl=new THREE.TextureLoader();
const loadTex=(u)=>new Promise(r=>tl.load(u,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;r(t);},undefined,()=>r(null)));

// ================= EARTH =================
const R=63.71, C=new THREE.Vector3(0,-R,0), LON0=20*Math.PI/180, LAT0=46*Math.PI/180;
const U0=new THREE.Vector3(Math.cos(LAT0)*Math.cos(LON0),Math.cos(LAT0)*Math.sin(LON0),Math.sin(LAT0));
const E0=new THREE.Vector3(-Math.sin(LON0),Math.cos(LON0),0);
const N0=new THREE.Vector3(-Math.sin(LAT0)*Math.cos(LON0),-Math.sin(LAT0)*Math.sin(LON0),Math.cos(LAT0));
function local(lon,lat){const a=lon*Math.PI/180,b=lat*Math.PI/180;const v=new THREE.Vector3(Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a),Math.sin(b));return [v.dot(E0),v.dot(N0),v.dot(U0)];}
function dirLL(lon,lat){const [e,n,u]=local(lon,lat);return new THREE.Vector3(e,u,-n);}
const surf=(dir,h=0)=>C.clone().addScaledVector(dir,R+h);
function planar(lon,lat){const [e,n,u]=local(lon,lat);const k=R*Math.sqrt(2/(1+u));return [k*e,k*n];}
function dirPlanar(x,y){const rho=Math.hypot(x,y);if(rho<1e-9)return new THREE.Vector3(0,1,0);const c=2*Math.asin(Math.min(1,rho/(2*R)));const s=Math.sin(c)/rho;return new THREE.Vector3(x*s,Math.cos(c),-y*s);}
const POLE=dirLL(0,90);
function frame(dir){const n=POLE.clone().addScaledVector(dir,-POLE.dot(dir)).normalize();const e=new THREE.Vector3().crossVectors(n,dir).normalize();return {u:dir,n,e};}

const scene=new THREE.Scene();scene.background=bgTex('#B5D99C','#DDEFCB','#EEF7E3');
scene.add(new THREE.HemisphereLight(0xfff8ee,0xa7d3f2,1.25));
const sun=new THREE.DirectionalLight(0xfff1e0,1.8);sun.position.set(-14,40,22);sun.castShadow=true;sun.shadow.mapSize.set(isPhone()?1024:2048,isPhone()?1024:2048);
Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:120});sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.03;scene.add(sun);scene.add(sun.target);
const camLight=new THREE.DirectionalLight(0xffffff,0.7);scene.add(camLight);
// twinkle stars in sky
{const g=new THREE.BufferGeometry();const p=[];for(let i=0;i<500;i++){const v=new THREE.Vector3().randomDirection().multiplyScalar(900+Math.random()*300);p.push(v.x,v.y-R,v.z);}
 g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:3,sizeAttenuation:false,transparent:true,opacity:.9})));}
function llGrid(lon0,lon1,lat0,lat1,nx,ny,r){const pos=[],uv=[],idx=[];
  for(let j=0;j<=ny;j++){const lat=lat1-(lat1-lat0)*j/ny;for(let i=0;i<=nx;i++){const lon=lon0+(lon1-lon0)*i/nx;const d=dirLL(lon,lat);const p=C.clone().addScaledVector(d,r);pos.push(p.x,p.y,p.z);uv.push(i/nx,1-j/ny);}}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;idx.push(a,c,b,b,c,d);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
// v3.20：地球/歐洲貼圖非同步載入，不擋開場飛行
const earth=new THREE.Mesh(llGrid(-180,180,-90,90,256,128,R),new THREE.MeshStandardMaterial({color:0xbfe3c8,roughness:.95}));earth.receiveShadow=true;scene.add(earth);
const T=GEO.europeTex;
const euPatch=new THREE.Mesh(llGrid(T.lon0,T.lon1,T.lat0,T.lat1,180,90,R+0.02),new THREE.MeshStandardMaterial({color:0xf3e6d4,roughness:.95,polygonOffset:true,polygonOffsetFactor:-2}));euPatch.receiveShadow=true;scene.add(euPatch);
loadTex('data/earth.webp?v='+V).then(t=>{if(t){earth.material.map=t;earth.material.color.set(0xffffff);earth.material.needsUpdate=true;}});
loadTex('data/europe.webp?v='+V).then(t=>{if(t){euPatch.material.map=t;euPatch.material.color.set(0xffffff);euPatch.material.needsUpdate=true;}});
// pink atmosphere halo
{const m=new THREE.ShaderMaterial({transparent:true,side:THREE.BackSide,depthWrite:false,uniforms:{},vertexShader:`varying vec3 vN;varying vec3 vP;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vP=mv.xyz;gl_Position=projectionMatrix*mv;}`,
 fragmentShader:`varying vec3 vN;varying vec3 vP;void main(){float f=pow(1.0-abs(dot(vN,normalize(-vP))),2.2);gl_FragColor=vec4(1.0,0.72,0.82,f*0.9);}`});
 const a=new THREE.Mesh(new THREE.SphereGeometry(R*1.06,96,64),m);a.position.copy(C);scene.add(a);}

// ---- extruded visited countries, warped onto the sphere ----
function subdivide(g,maxE){g=g.index?g.toNonIndexed():g;const P=g.attributes.position.array;const out=[];
  const rec=(a,b,c,d)=>{const l=[a.distanceToSquared(b),b.distanceToSquared(c),c.distanceToSquared(a)];const m=Math.max(...l);
    if(m<maxE*maxE||d>7){out.push(a,b,c);return;}
    if(m===l[0]){const ab=a.clone().lerp(b,.5);rec(a,ab,c,d+1);rec(ab,b,c,d+1);}else if(m===l[1]){const bc=b.clone().lerp(c,.5);rec(a,b,bc,d+1);rec(a,bc,c,d+1);}else{const ca=c.clone().lerp(a,.5);rec(a,b,ca,d+1);rec(ca,b,c,d+1);}};
  for(let i=0;i<P.length;i+=9)rec(new THREE.Vector3(P[i],P[i+1],P[i+2]),new THREE.Vector3(P[i+3],P[i+4],P[i+5]),new THREE.Vector3(P[i+6],P[i+7],P[i+8]),0);
  const ng=new THREE.BufferGeometry();ng.setFromPoints(out);return ng;}
const HGT=0.28;
for(const c of GEO.countries){const mat=new THREE.MeshStandardMaterial({color:CC[c.iso],roughness:.55});
  for(const rings of c.p){
    const sh=new THREE.Shape(rings[0].map(([lo,la])=>new THREE.Vector2(...planar(lo,la))));
    for(const h of rings.slice(1))sh.holes.push(new THREE.Path(h.map(([lo,la])=>new THREE.Vector2(...planar(lo,la)))));
    let g=new THREE.ExtrudeGeometry(sh,{depth:HGT,bevelEnabled:true,bevelThickness:0.04,bevelSize:0.035,bevelSegments:1,curveSegments:1});
    g=subdivide(g,1.2);const p=g.attributes.position;
    for(let i=0;i<p.count;i++){const d=dirPlanar(p.getX(i),p.getY(i));const q=C.clone().addScaledVector(d,R+0.02+Math.max(0,p.getZ(i)+0.04));p.setXYZ(i,q.x,q.y,q.z);}
    g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.castShadow=true;m.receiveShadow=true;scene.add(m);}}
// country name sprites
function textSprite(txt,col,size=64){const c=document.createElement('canvas');const g=c.getContext('2d');const f=`800 ${size}px "M PLUS Rounded 1c","Noto Sans CJK TC",sans-serif`;g.font=f;
 const w=Math.ceil(g.measureText(txt).width)+28;c.width=w;c.height=size+28;g.font=f;g.lineWidth=12;g.strokeStyle='#fff';g.lineJoin='round';g.strokeText(txt,14,size+4);g.fillStyle=col;g.fillText(txt,14,size+4);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthWrite:false,transparent:true}));s.scale.set(w/c.height,1,1);return s;}
const ctrySprites=[];
for(const [t,col,lo,la] of [['希臘 Greece','#2F7D3A',22.2,39.6],['土耳其 Türkiye','#c96a2e',34.5,39.0],['義大利 Italy','#C8553D',13.0,42.6],['波蘭 Poland','#B96A1E',19.3,52.3]]){
  const s=textSprite(t,col);s.position.copy(surf(dirLL(lo,la),0.9));s.scale.multiplyScalar(0.8);s.renderOrder=2;scene.add(s);ctrySprites.push(s);}

// ================= stations =================
ST.forEach(s=>{s.trip=s.n<=11?'t1':'t2';s.base=planar(s.lon,s.lat);});
// clusters (same city): spread on a ring at city level
const clusters=[];
for(const s of ST){let cl=clusters.find(c=>Math.hypot(c.x-s.base[0],c.y-s.base[1])<0.45);if(!cl){cl={x:s.base[0],y:s.base[1],m:[]};clusters.push(cl);}cl.m.push(s);s.cl=cl;}
const CLNAME={athens:'雅典',istanbul:'伊斯坦堡',warsaw:'華沙',gdansk:'格但斯克灣',krakow:'克拉科夫'},CLEN={athens:'Athens',istanbul:'Istanbul',warsaw:'Warsaw',gdansk:'Gdańsk Bay',krakow:'Kraków'};
for(const cl of clusters){cl.name=CLNAME[cl.m[0].loc]||cl.m[0].short;cl.nameEn=CLEN[cl.m[0].loc]||cl.m[0].shortEn;const k=cl.m.length;
  cl.m.forEach((s,i)=>{let p=[...s.base];if(k>1){const a=i/k*Math.PI*2+Math.PI/2;const r=k>=4?0.85:0.4;p=[cl.x+Math.cos(a)*r,cl.y+Math.sin(a)*r];}s.dir=dirPlanar(...p);});
  cl.dir=dirPlanar(cl.x,cl.y);const ds=cl.m.map(s=>s.date);cl.range=cl.m.length>1?`${cl.m[0].date.slice(0,10)} 起 ${k} 站`:'';}
const pickables=[];const whiteM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.45});
const stickM=new THREE.MeshStandardMaterial({color:0x8a5e36});const eM=new THREE.MeshBasicMaterial({color:0x3a1a24});const bM=new THREE.MeshBasicMaterial({color:0xe8b89a});
for(const s of ST){const g=new THREE.Group();const col=CC[s.iso];const h=1.0,r=0.24;
  const stick=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.02,h,8),stickM);stick.position.y=h/2;g.add(stick);
  const hg=new THREE.Group();hg.position.y=h+r*0.75;g.add(hg);
  hg.add(new THREE.Mesh(new THREE.SphereGeometry(r,24,16),new THREE.MeshStandardMaterial({color:col,roughness:.35})));
  for(const sx of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(r*0.12,8,8),eM);e.scale.y=1.6;e.position.set(sx*r*0.32,r*0.1,r*0.9);hg.add(e);
    const b=new THREE.Mesh(new THREE.CircleGeometry(r*0.16,12),bM);b.position.set(sx*r*0.55,-r*0.18,r*0.86);b.rotation.y=sx*0.5;hg.add(b);}
  const base=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.24,0.06,20),whiteM);base.position.y=0.03;g.add(base);
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.userData.st=s;pickables.push(o);}});
  g.position.copy(surf(s.dir,HGT+0.06));g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),s.dir);
  g.userData.head=hg;s.obj=g;s.top=()=>g.localToWorld(new THREE.Vector3(0,h+r*2.2,0));scene.add(g);}
// routes: great-circle hops
const routeM={t1:new THREE.MeshStandardMaterial({color:0xE0A85C,roughness:.5}),t2:new THREE.MeshStandardMaterial({color:0xE8A04A,roughness:.5})};
const routes=[];
function gcCurve(a,b,lift,hop){const pts=[];const q=new THREE.Quaternion().setFromUnitVectors(a,b);const I=new THREE.Quaternion();
  for(let i=0;i<=48;i++){const t=i/48;const d=a.clone().applyQuaternion(new THREE.Quaternion().slerpQuaternions(I,q,t));pts.push(surf(d,lift+hop*Math.sin(Math.PI*t)));}
  return new THREE.CatmullRomCurve3(pts);}
for(const t of ['t1','t2']){const L=ST.filter(s=>s.trip===t);for(let i=1;i<L.length;i++){const a=L[i-1].dir,b=L[i].dir;const d=a.angleTo(b)*R;if(d<0.05)continue;
  const cu=gcCurve(a,b,HGT+0.1,Math.min(2.2,0.22*d+0.2));const tube=new THREE.Mesh(new THREE.TubeGeometry(cu,48,0.045,6),routeM[t]);tube.castShadow=true;scene.add(tube);routes.push({cu,trip:t,tube,len:d});}}
// Taiwan -> Athens flight arc (opening)
const TW=dirLL(121,23.7);
const flightCurve=gcCurve(TW,ST[0].dir,0.3,16);
const flight=new THREE.Mesh(new THREE.TubeGeometry(flightCurve,160,0.12,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85}));scene.add(flight);
const twPin=new THREE.Mesh(new THREE.SphereGeometry(0.9,20,14),new THREE.MeshStandardMaterial({color:0xC8553D}));twPin.position.copy(surf(TW,0.6));scene.add(twPin);
// stars along routes
const starShape=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*Math.PI*2+Math.PI/2,r=i%2?0.07:0.16;i?starShape.lineTo(Math.cos(a)*r,Math.sin(a)*r):starShape.moveTo(Math.cos(a)*r,Math.sin(a)*r);}
const starG=new THREE.ExtrudeGeometry(starShape,{depth:0.05,bevelEnabled:false});starG.center();
const starM=new THREE.MeshStandardMaterial({color:0xfff07a,emissive:0xffc94d,emissiveIntensity:.5});
const stars=routes.map((r,i)=>{const m=new THREE.Mesh(starG,starM);scene.add(m);return {m,r,o:(i*0.37)%1};});
const plane=new THREE.Mesh(starG,starM);plane.scale.setScalar(6);scene.add(plane);

// ================= STREET (B: cobblestone walk) =================
// v3.20：石板路場景延後建立（開場先飛歐洲，場景在進場後閒置時或進入石板路/導覽時才建），避免載入拖慢開場
let street,path,PL,SC,SCU,streetPick,ensureTextures,pruneTrees,streetBuilt=false;
function buildStreet(){if(streetBuilt)return;streetBuilt=true;
street=new THREE.Scene();street.background=bgTex('#B5D99C','#DDEFCB','#EEF7E3');street.fog=new THREE.Fog(0xDDEFCB,22,110);
street.add(new THREE.HemisphereLight(0xeef7e3,0xd9cbb0,1.3));
const ssun=new THREE.DirectionalLight(0xfff1e0,1.6);ssun.position.set(10,20,8);ssun.castShadow=true;ssun.shadow.mapSize.set(1024,1024);
Object.assign(ssun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:60});street.add(ssun);street.add(ssun.target);
const GAP=16, NS=ST.length;
// v3: 每站路段長度依照片數伸縮（照片多的站，石板路更長）
const segL=i=>(i<0||i>=NS)?GAP:Math.max(GAP,1.6+ST[i].photos.length*1.15+4);
const zAt=[];{let z=0;for(let i=-1;i<=NS+1;i++){zAt.push(z);z+=segL(i);}}
// v3：第一站若是「憲法廣場」場景，前段路線改用 OSM 真實動線（Ermou → 廣場 → 無名戰士紀念碑 → Vas. Sofias）
const SYN=ST[0].scene==='syntagma'&&SYND?SYND:null;
const pathPts=[],gatePts=[];
// v3.7：第 2～N 站若有真實廣場場景（data/routes.json），沿 OSM 真實動線接上；其餘站維持原本的石板路段
SC={};// i → {off:[x,z], R, i0, i1}（pathPts 索引範圍）
{let zc;if(SYN){const R=synRoute(SYN);pathPts.push(...R);gatePts.push(new THREE.Vector3(SYN.gate[0],0,SYN.gate[1]));zc=R[R.length-1].z-GAP*0.9;}
 else{pathPts.push(new THREE.Vector3(Math.sin(-0.9)*5,0,0));zc=-segL(-1);gatePts.push(new THREE.Vector3(0,0,zc));pathPts.push(gatePts[0].clone());zc-=segL(0);}
 for(let i=1;i<=NS+1;i++){const R=i<NS?RTS[String(ST[i].n)]:null;
  if(R){const oz=zc-Math.max(4,R.ext[0]-6),ox=0;SC[i]={off:[ox,oz],R,i0:pathPts.length};for(const [x,z] of R.route)pathPts.push(new THREE.Vector3(x+ox,0,z+oz));
    gatePts.push(new THREE.Vector3(R.gate[0]+ox,0,R.gate[1]+oz));const e=R.route[R.route.length-1];pathPts.push(new THREE.Vector3(e[0]+ox,0,e[1]+oz-4));SC[i].i1=pathPts.length;zc=Math.min(e[1]+oz-10,R.ext[1]+oz+4);}
  else{const p=new THREE.Vector3(Math.sin(i*0.9)*5,0,zc);pathPts.push(p);if(i<NS)gatePts.push(p);zc-=segL(i);}}}
path=new THREE.CatmullRomCurve3(pathPts);path.arcLengthDivisions=24000;// v3.12：getPointAt 與照片定位（getLengths(24000)）用同一套高精度弧長，照片不再偏到下一站
PL=path.getLength();
const ZT=-pathPts[pathPts.length-1].z;
const uAt=(()=>{const N=8000,pts=[];for(let k=0;k<=N;k++)pts.push(path.getPointAt(k/N));return i=>{const q=gatePts[Math.min(i,gatePts.length-1)];if(i>=gatePts.length)return 1;let b=0,bd=1e9;for(let k=0;k<=N;k++){const d=(pts[k].x-q.x)**2+(pts[k].z-q.z)**2;if(d<bd){bd=d;b=k;}}return b/N;};})();
SCU=[];{const N=24000,Ls=path.getLengths(N).slice(),pts=[];for(let k=0;k<=N;k++)pts.push(path.getPoint(k/N));const nP=pathPts.length-1;
  for(const i in SC){const c=SC[i],k0=Math.floor(c.i0/nP*N),k1=Math.min(N,Math.ceil((c.i1-1)/nP*N));
    c.near=q=>{let b=k0,bd=1e9;for(let k=k0;k<=k1;k++){const d=(pts[k].x-q.x)**2+(pts[k].z-q.z)**2;if(d<bd){bd=d;b=k;}}return Ls[b]/Ls[N];};
    c.u0=Ls[k0]/Ls[N]-2/PL;c.u1=Ls[k1]/Ls[N];SCU.push([c.u0,c.u1]);}}
const inSC=u=>SCU.some(([a,b])=>u>=a&&u<=b);
const SCZ=Object.values(SC).map(c=>[c.off[1]+c.R.ext[1],c.off[1]+c.R.ext[0]]);const inSCZ=z=>SCZ.some(([a,b])=>z>=a&&z<=b);
// ground
{const g=new THREE.PlaneGeometry(140,ZT+4*GAP);g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0xf3e6d4,roughness:1,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}));m.position.set(0,-0.18,-ZT/2);m.receiveShadow=true;street.add(m);}
// cobblestones (instanced)
{const W=3.4,step=0.46;const n=Math.floor(PL/step);const per=Math.floor(W/step);const geo=new THREE.SphereGeometry(0.25,8,5);geo.scale(1,0.32,1);
 const im=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({roughness:.85}),n*per);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),col=new THREE.Color();let k=0;
 const pal=[0xe9d6d0,0xf1dcd6,0xdcc6c2,0xe8d5c8,0xeedfcf,0xd9c3bd];
 const uSkip=ST[0].v3?uAt(1)-3/PL:0;
 for(let i=0;i<n;i++){const u=i/n;if(u<uSkip||inSC(u))continue;const p=path.getPointAt(u);if(inSCZ(p.z))continue;const tg=path.getTangentAt(u);const side=new THREE.Vector3(-tg.z,0,tg.x);
  for(let j=0;j<per;j++){const off=(j-(per-1)/2)*step+((i%2)?step/2:0)*0.5;const pos=p.clone().addScaledVector(side,off);pos.y=0.04;
   q.setFromAxisAngle(new THREE.Vector3(0,1,0),Math.random()*3);const sc=0.85+Math.random()*0.3;m4.compose(pos,q,new THREE.Vector3(sc,1,sc));im.setMatrixAt(k,m4);im.setColorAt(k,col.setHex(pal[(Math.random()*pal.length)|0]));k++;}}
 im.count=k;im.receiveShadow=true;street.add(im);}
// trees & flowers (instanced)
{const tN=Math.round(260*ZT/((NS+2)*GAP));const trunk=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12,0.16,1.2,6),new THREE.MeshStandardMaterial({color:0xc58b7a}),tN);
 const crown=new THREE.InstancedMesh(new THREE.SphereGeometry(0.9,12,9),new THREE.MeshStandardMaterial({roughness:.7}),tN);const m4=new THREE.Matrix4(),col=new THREE.Color();
 const pal=[0xf6e2a8,0xffcfa8,0xbfe5b0,0xa8dcb5,0xa6ddf7];
 const uT0=SYN?uAt(1)-3/PL:0;for(let i=0;i<tN;i++){let u=uT0+Math.random()*(1-uT0);let hide=inSC(u);const p=path.getPointAt(u);const tg=path.getTangentAt(u);const side=new THREE.Vector3(-tg.z,0,tg.x);const off=(Math.random()<.5?-1:1)*(7+Math.random()*16);
  const pos=p.clone().addScaledVector(side,off);const sc=0.8+Math.random()*0.8;if(inSCZ(pos.z)||inSCZ(p.z))hide=true;m4.makeScale(sc,sc,sc).setPosition(pos.x,0.6*sc,pos.z);trunk.setMatrixAt(i,m4);
  m4.makeScale(sc,sc*0.95,sc).setPosition(pos.x,1.7*sc,pos.z);crown.setMatrixAt(i,m4);crown.setColorAt(i,col.setHex(pal[i%pal.length]));if(hide){m4.makeScale(0,0,0);trunk.setMatrixAt(i,m4);crown.setMatrixAt(i,m4);}}
 trunk.castShadow=crown.castShadow=true;trunk.userData.tree=1;crown.userData.tree=1;street.add(trunk,crown);}
// station gates + photo boards
function fitF(g,t,wt,mx,mn,W){let f=mx;g.font=`${wt} ${f}px ${FONT}`;while(f>mn&&g.measureText(t).width>W){f-=2;g.font=`${wt} ${f}px ${FONT}`;}}
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
const FONT='"M PLUS Rounded 1c","Noto Sans CJK TC","PingFang TC",sans-serif';
streetPick=[];
ST.forEach((s,i)=>{const grp=new THREE.Group();street.add(grp);s.sg=grp;s.su=uAt(i);
  const p=path.getPointAt(s.su),tg=path.getTangentAt(s.su);const ang=Math.atan2(-tg.x,-tg.z);
  const gate=new THREE.Group();gate.position.copy(p);gate.rotation.y=ang;grp.add(gate);
  const colM=new THREE.MeshStandardMaterial({color:CC[s.iso],roughness:.5});
  for(const sx of [-1,1]){const pil=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.26,3.4,14),colM);pil.position.set(sx*2.3,1.7,0);pil.castShadow=true;gate.add(pil);
    const ball=new THREE.Mesh(new THREE.SphereGeometry(0.34,16,12),whiteM);ball.position.set(sx*2.3,3.55,0);gate.add(ball);}
  const tex=canvasTex(1024,360,(g,w,h)=>{rr(g,8,8,w-16,h-16,60);g.fillStyle='#fff';g.fill();g.lineWidth=14;g.strokeStyle=CCs[s.iso];g.stroke();
    g.fillStyle=CCs[s.iso];rr(g,40,42,150,110,40);g.fill();g.fillStyle='#fff';g.font=`900 78px ${FONT}`;g.textAlign='center';g.fillText(pad(s.n),115,124);
    g.textAlign='left';g.fillStyle='#1F3A1B';fitF(g,s.short,900,80,50,w-250);let t=s.short;g.fillText(t,215,112,w-250);fitF(g,s.shortEn,800,40,30,w-250);g.fillStyle='#2F7D3A';g.fillText(s.shortEn,217,160,w-250);
    g.font=`800 50px ${FONT}`;g.fillStyle='#2F7D3A';g.fillText('參訪 Visited '+s.date,48,240,w-96);g.font=`700 42px ${FONT}`;g.fillStyle='#3F7F5A';g.fillText(`${s.country} ${s.countryEn}`,48,308);});
  const board=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.62),new THREE.MeshBasicMaterial({map:tex,transparent:true}));board.position.set(0,3.05,0.02);gate.add(board);
  const back=board.clone();back.rotation.y=Math.PI;back.position.z=-0.02;gate.add(back);
  board.userData.st=s;streetPick.push(board);
  if(s.v3){// 石板路下層：本站專屬連結地牌（可點）
    const lt=canvasTex(1024,420,(g,w,h)=>{rr(g,10,10,w-20,h-20,70);g.fillStyle='#fff';g.fill();g.lineWidth=16;g.strokeStyle=CCs[s.iso];g.stroke();
      g.fillStyle=CCs[s.iso];rr(g,48,34,560,72,36);g.fill();g.fillStyle='#fff';g.font=`900 40px ${FONT}`;g.textAlign='center';g.fillText('本站專屬連結 Stop link',328,84);
      g.textAlign='left';g.fillStyle='#1F3A1B';fitF(g,`${pad(s.n)} ${s.zh}`,900,62,44,w-96);g.fillText(`${pad(s.n)} ${s.zh}`,48,172,w-96);fitF(g,s.en,800,38,28,w-96);g.fillStyle='#3F7F5A';g.fillText(s.en,48,218,w-96);
      g.font=`800 44px ${FONT}`;g.fillStyle='#2F7D3A';g.fillText('參訪日期 Visited '+s.date,48,272,w-96);
      g.font=`700 36px ${FONT}`;g.fillStyle='#3F7F5A';g.fillText(stationURL(s).replace(/^https?:\/\//,''),48,322,w-96);
      g.font=`800 34px ${FONT}`;g.fillStyle='#E8A04A';g.fillText('點一下：開啟・複製・分享 Tap: open · copy · share',48,376,w-96);});
    const pl=new THREE.Mesh(new THREE.PlaneGeometry(3.6,1.48),new THREE.MeshBasicMaterial({map:lt,transparent:true}));
    pl.position.set(0,0.66,3.0);pl.rotation.x=-Math.PI/2+0.8;gate.add(pl);
    const base=new THREE.Mesh(new THREE.BoxGeometry(3.8,0.16,1.1),new THREE.MeshStandardMaterial({color:CC[s.iso],roughness:.5}));base.position.set(0,0.07,3.0);base.castShadow=true;gate.add(base);
    pl.userData={st:s,link:true};base.userData={st:s,link:true};streetPick.push(pl,base);}
  s.frames=[];
  if(SYN&&i===0)s.syn=buildSyntagma({D:SYN,path,PL,grp,canvasTex,rr,FONT,photos:s.photos});
  if(SC[i]){const c=SC[i],[ox,oz]=c.off;const place=c.R.photos.map(p=>p?{a:c.near(new THREE.Vector3(p.p[0]+ox,0,p.p[1]+oz))*PL,sd:p.sd,off:p.off,sc:p.sc}:null);
    const aMax=Math.max(...place.filter(Boolean).map(p=>p.a));s.syn={place,aEnd:aMax+2};s.scn=c;}
  s.photos.forEach((ph,k)=>{const pl=s.syn?s.syn.place[k]:null;const u=pl?pl.a/PL:s.su+(1.6+k*1.15)/PL;const pp=path.getPointAt(Math.min(.999,u)),tt=path.getTangentAt(Math.min(.999,u));const side=new THREE.Vector3(-tt.z,0,tt.x);const sd=pl?pl.sd:(k%2?1:-1);
    const fg=new THREE.Group();fg.position.copy(pp).addScaledVector(side,sd*(pl?pl.off:2.6));
    if(pl&&pl.wall){const d=tt.clone().multiplyScalar(-0.8).addScaledVector(side,-sd*0.62);fg.lookAt(fg.position.clone().add(d));}else fg.lookAt(pp.clone().addScaledVector(tt,-5).setY(pp.y));grp.add(fg);
    const sc=pl?pl.sc:1;const ar=ph.w/ph.h;const H=(ar>1?1.5:1.9)*sc;const Wd=Math.min(2.6*sc,H*ar);
    const frame=new THREE.Mesh(new THREE.BoxGeometry(Wd+0.22,H+0.22,0.08),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.5}));frame.position.y=1.9;frame.castShadow=true;fg.add(frame);
    const pic=new THREE.Mesh(new THREE.PlaneGeometry(Wd,H),new THREE.MeshBasicMaterial({color:0xeef7e3}));pic.position.set(0,1.9,0.05);fg.add(pic);
    if(!(pl&&pl.wall)){const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,1.0,6),stickM);leg.position.y=0.5;fg.add(leg);}
    const capT=canvasTex(640,190,(g,w,h)=>{rr(g,6,6,w-12,h-12,36);g.fillStyle='#fff';g.fill();g.lineWidth=8;g.strokeStyle=CCs[s.iso];g.stroke();g.fillStyle='#1F3A1B';g.font=`800 42px ${FONT}`;g.textAlign='center';g.fillText((ph.important?'★ ':'')+ph.cap,w/2,62,w-40);g.font=`700 30px ${FONT}`;g.fillStyle='#2F7D3A';g.fillText(ph.capEn||'',w/2,108,w-40);g.font=`700 28px ${FONT}`;g.fillStyle='#3F7F5A';g.fillText(ph.day,w/2,150);});
    const cap=new THREE.Mesh(new THREE.PlaneGeometry(1.9*Math.max(.8,sc),0.564*Math.max(.8,sc)),new THREE.MeshBasicMaterial({map:capT,transparent:true}));cap.position.set(0,1.9-H/2-0.42,0.06);fg.add(cap);
    pic.userData={st:s,k};frame.userData={st:s,k};streetPick.push(pic,frame);s.frames.push({pic,fg,ph,loaded:false});});
});
if(ST[0].v3&&!SYN)buildAthens({path,PL,uGate:ST[0].su,uEnd:uAt(1)-3/PL,grp:ST[0].sg,canvasTex,rr,FONT});
function ensureScene(j){const s=ST[j];if(!s||!s.scn||s.scn.built)return;s.scn.built=true;
  fetch('data/scenes/'+pad(s.n)+'.json?v='+V).then(r=>r.json()).then(D=>{try{buildScene({D,R:s.scn.R,off:s.scn.off,path,PL,grp:s.sg,canvasTex,rr,FONT,arc:[s.scn.u0*PL,s.scn.u1*PL]});pruneTrees(s);}catch(e){console.error('scene',s.n,e);}}).catch(e=>console.error('scene load',s.n,e));}
ensureTextures=function(i){for(let j=Math.max(0,i-1);j<=Math.min(NS-1,i+1);j++){ensureScene(j);for(const f of ST[j].frames){if(f.loaded)continue;f.loaded=true;loadTex(f.ph.t+'?v='+V).then(t=>{if(t){f.pic.material.map=t;f.pic.material.color.set(0xffffff);f.pic.material.needsUpdate=true;}});}}
  ST.forEach((s,j)=>{s.sg.visible=Math.abs(j-i)<=(s.scn?1:2);for(const f of s.frames)f.fg.visible=j===i;});}// v3.12：石板路只顯示目前這站的照片面板

// v3.20 路樹避讓：導覽每件作品的鏡頭→畫框視線段上，樹冠/樹幹實例一律移除（全面逐站，含場景樹）
pruneTrees=function(s){if(!streetBuilt||!s||!s.frames)return 0;street.updateMatrixWorld(true);
 const plan=buildTourPlan(s);const segs=plan.stops.flatMap(st=>st.kind==='work'?[[st.p,st.center],[st.p,st.t]]:[[st.p,st.t]]);
 const m4=new THREE.Matrix4(),pos=new THREE.Vector3(),ab=new THREE.Vector3(),ap=new THREE.Vector3();let removed=0;
 const segDist=(P,A,B)=>{ab.subVectors(B,A);ap.subVectors(P,A);const t=Math.max(0,Math.min(1,ap.dot(ab)/ab.lengthSq()));return P.distanceTo(A.clone().addScaledVector(ab,t));};
 street.traverse(o=>{if(!o.isInstancedMesh||!o.userData.tree)return;let dirty=false;
  for(let i=0;i<o.count;i++){o.getMatrixAt(i,m4);pos.setFromMatrixPosition(m4).applyMatrix4(o.matrixWorld);
   if(pos.lengthSq()<1e-6)continue;
   if(segs.some(([A,B])=>segDist(pos,A,B)<1.9)){m4.makeScale(0,0,0);o.setMatrixAt(i,m4);dirty=true;removed++;}}
  if(dirty)o.instanceMatrix.needsUpdate=true;});
 window.__pruned=(window.__pruned||0)+removed;return removed;};
}
window.__buildStreet=buildStreet;

// ================= camera flights =================
let mode='map';// 'map' | 'street'
let fly=null;
function viewGlobe(dir,alt){return {t:C.clone(),p:C.clone().addScaledVector(dir,R+alt),kind:'globe'};}
function viewAt(dir,D,tilt=0.72,shift=true){const f=frame(dir);const T=surf(dir,HGT);
  if(shift){if(isPhone())T.addScaledVector(f.n,-D*0.1);else T.addScaledVector(f.e,D*0.17);}
  const p=T.clone().addScaledVector(f.u,D*Math.cos(tilt)).addScaledVector(f.n,-D*Math.sin(tilt));return {t:T,p,kind:'local'};}
function viewEurope(f='all'){const L=f==='all'?ST:ST.filter(s=>s.trip===f);const xs=L.map(s=>s.base[0]),ys=L.map(s=>s.base[1]);
  const cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;const span=Math.max(Math.max(...xs)-Math.min(...xs),(Math.max(...ys)-Math.min(...ys))*(isPhone()?1.6:1));
  return viewAt(dirPlanar(cx,cy),span*(isPhone()?1.55:1.25)+6,0.62);}
function flyTo(v,dur=1600,done,exact){const p0=camera.position.clone().sub(C),p1=v.p.clone().sub(C);const t0=controls.target.clone();
  const ang=p0.angleTo(p1);const hop=Math.min(R*1.2,ang*R*0.9);
  fly={s:performance.now(),dur:exact?dur:dur*(1+Math.min(1.2,ang*1.5)),p0,p1,t0,t1:v.t.clone(),hop,v,done};
  controls.enabled=false;}
function stepFly(){if(!fly)return;const k=Math.min(1,(performance.now()-fly.s)/fly.dur);const e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
  const r0=fly.p0.length(),r1=fly.p1.length();const d0=fly.p0.clone().normalize(),d1=fly.p1.clone().normalize();
  const q=new THREE.Quaternion().setFromUnitVectors(d0,d1);const d=d0.clone().applyQuaternion(new THREE.Quaternion().slerp(q,e));
  const r=Math.exp(Math.log(r0)*(1-e)+Math.log(r1)*e)+fly.hop*Math.sin(Math.PI*e);
  camera.position.copy(C).addScaledVector(d,r);controls.target.lerpVectors(fly.t0,fly.t1,e);camera.lookAt(controls.target);
  if(k>=1){const f=fly;fly=null;setControls(f.v.kind);controls.enabled=true;f.done&&f.done();}}
function setControls(kind){if(kind==='globe'){controls.minDistance=R+12;controls.maxDistance=R+420;controls.maxPolarAngle=Math.PI;controls.enablePan=false;}
  else{controls.minDistance=1.2;controls.maxDistance=70;controls.maxPolarAngle=Math.PI*0.47;controls.enablePan=true;controls.screenSpacePanning=false;}}
controls.addEventListener('start',()=>{if(fly){fly=null;controls.enabled=true;}stopTour();});

// ================= panel =================
let cur=null,filter='all',tab='intro';
const panel=$('#panel'),phead=$('#phead'),tabs=$('#tabs'),body=$('#body');
const BASE_NOTE={13:'以華沙為基地一日往返 Day trips based in Warsaw',14:'以華沙為基地一日往返 Day trip from Warsaw',15:'以華沙為基地一日往返 Day trip from Warsaw',16:'以華沙為基地一日往返 Day trip from Warsaw'};
function stationHead(s){const peek=esc((s.zhText||'').split('。')[0]+'。');return `<span class="no" style="background:${CCs[s.iso]}">${pad(s.n)} / 25</span><span class="ct">${s.country} ${s.countryEn}</span>
<h2>${esc(s.zh)}</h2><div class="en">${esc(s.en)}</div><div class="date">參訪日期 Visited ${s.date}${BASE_NOTE[s.n]?`<span class="basenote">・${BASE_NOTE[s.n]}</span>`:''}</div><div class="peek">${peek}</div>`;}
function showHome(){cur=null;phead.innerHTML=`<span class="no">2026-10-13</span><span class="ct">雲科大演講 YunTech Lecture</span><h2>${DATA.title}</h2><div class="en">${DATA.titleEn}</div>`;tabs.innerHTML='';
  const it=s=>`<button data-n="${s.n}"><span class="n" style="background:${CCs[s.iso]}">${pad(s.n)}</span><span class="tt">${esc(s.zh)}<small class="en">${esc(s.en)}</small><small>${s.country} ${s.countryEn}</small></span><span class="dd">${s.date}${[13,14,15,16].includes(s.n)?'<small class="basenote">以華沙為基地一日往返</small>':''}</span></button>`;
  body.innerHTML=`<p>2026 年冬天從雅典出發，搭郵輪走過土耳其與南義；夏天再到伊斯坦堡與波蘭，一共 25 站。像 Google Earth 一樣拖曳地球、點站點飛過去，再「走進石板路」一站一站看照片。</p><p class="entext">In winter 2026 we set out from Athens and cruised through Türkiye and southern Italy; in summer we went on to Istanbul and Poland: 25 stops in all. Drag the globe like Google Earth, tap a pin to fly there, then walk the cobblestones stop by stop to see the photos.</p>
  <div class="cta"><button data-go="tour">▶ 開始導覽（飛行＋石板路）<small>Start the tour (flight + walk)</small></button><button data-go="street">🚶 從第 1 站走石板路<small>Walk from stop 1</small></button></div>
  <h3>❄️ 冬・地中海 Winter · Mediterranean 2026-01-22～02-15</h3><div class="list">${ST.filter(s=>s.trip==='t1').map(it).join('')}</div>
  <h3>☀️ 夏・伊斯坦堡與波蘭 Summer · Istanbul & Poland 2026-06-11～07-09</h3><div class="list">${ST.filter(s=>s.trip==='t2').map(it).join('')}</div>
  <p class="small">地圖資料 Map data：Natural Earth；街景格局 Street layouts：© OpenStreetMap contributors (ODbL)。照片 Photos：彭立勛 攝 by Li-Hsun Peng。</p>`;
  body.querySelectorAll('.list button').forEach(b=>b.onclick=()=>select(ST.find(s=>s.n==b.dataset.n)));
  body.querySelector('[data-go=tour]').onclick=()=>startTour();body.querySelector('[data-go=street]').onclick=()=>{cur=ST[0];enterStreet(ST[0]);render();};body.scrollTop=0;}
function render(){const s=cur;if(!s)return showHome();phead.innerHTML=stationHead(s);
  const TB=[['intro','介紹<small>Intro</small>'],['photos',`照片 ${s.photos.length}<small>Photos</small>`],['arts','講義圖<small>Slides</small>'],['home','全部站<small>All</small>']];
  tabs.innerHTML=TB.map(([k,l])=>`<button data-t="${k}" class="${k===tab?'on':''}">${l}</button>`).join('');
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.t==='home'){tab='intro';showHome();return;}tab=b.dataset.t;render();});
  let h='';
  if(tab==='intro'){h=`<div class="cta">${mode==='map'?`<button data-go="street">🚶 走進石板路<small>Walk the cobblestones</small></button>`:`<button data-go="map">🌍 回地圖看這站<small>Back to the map</small></button>`}</div>
    <p>${esc(s.zhText)}</p>${s.n===2?cruisePorts():''}<div class="grid">${s.photos.slice(0,4).map((p,i)=>fig(p,i,'photos')).join('')}</div>
    <h4 class="enh">English（演講原文）</h4><p class="entext">${esc(s.enText)}</p>`;}
  else if(tab==='photos')h=`<div class="grid">${s.photos.map((p,i)=>fig(p,i,'photos')).join('')}</div>`;
  else h=`<div class="grid">${s.arts.map((p,i)=>fig(p,i,'arts',true)).join('')}</div>`;
  if(s.v3&&tab!=='arts')h+=linkCard(s);
  body.innerHTML=h;body.scrollTop=0;bindLink(s);
  body.querySelectorAll('figure').forEach(f=>f.onclick=()=>openLB(f.dataset.k,+f.dataset.i));
  const g=body.querySelector('[data-go=street]');if(g)g.onclick=()=>enterStreet(s);const m=body.querySelector('[data-go=map]');if(m)m.onclick=()=>exitStreet(s);}
function cruisePorts(){const P=[['2026-01-26','比雷埃夫斯（雅典）登船','Piraeus (Athens) · embark',ST[1].photos[7]],['2026-01-27','伊茲密爾（以弗所）','Izmir (Ephesus)',ST[2].photos[0]],['2026-01-28','伊斯坦堡','Istanbul',ST[3].photos[0]],['2026-01-29','海上巡航','At sea',ST[1].photos[14]],['2026-01-30','科孚島','Corfu',ST[4].photos[0]],['2026-01-31','巴里（阿爾貝羅貝洛）','Bari (Alberobello)',ST[5].photos[0]],['2026-02-01','海上巡航','At sea',ST[1].photos[17]],['2026-02-02','返抵比雷埃夫斯下船','Piraeus · disembark',ST[1].photos[19]]];
  return `<h4 class="enh">🚢 停靠港 Ports of call</h4><div class="ports">${P.map(([d,zh,en,p])=>`<figure><img loading="lazy" src="${p.t}?v=${V}" alt="${esc(zh)} ${esc(en)}"><figcaption><b>${d}</b> ${zh}<span class="en">${en}</span><small>照片：${esc(p.cap)}・拍攝 ${p.day}（彭立勛攝）</small></figcaption></figure>`).join('')}</div>`;}
function stationURL(s){return location.origin+location.pathname+'?v='+PAGEV+'&s='+s.n;}
function linkCard(s){const u=stationURL(s);return `<section class="slink" id="slink"><div class="sl-h">🔗 本站專屬連結 Link to this stop</div>
  <div class="sl-t"><b style="background:${CCs[s.iso]}">${pad(s.n)}</b>${esc(s.zh)}<small class="en">${esc(s.en)}</small></div><div class="sl-d">參訪日期 Visited ${s.date}・照片 ${s.photos.length} 張 photos</div>
  <input class="sl-u" readonly value="${esc(u)}" aria-label="本站網址 Stop URL">
  <div class="sl-b"><a href="${esc(u)}">開啟此站<small>Open</small></a><button data-copy>複製連結<small>Copy link</small></button>${navigator.share?'<button data-share>分享<small>Share</small></button>':''}</div><div class="sl-m" aria-live="polite"></div></section>`;}
function bindLink(s){const c=body.querySelector('#slink');if(!c)return;const u=stationURL(s),msg=c.querySelector('.sl-m');
  const inp=c.querySelector('.sl-u');inp.onclick=()=>inp.select();
  c.querySelector('[data-copy]').onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(u);ok=true;}catch(e){try{inp.select();ok=document.execCommand('copy');}catch(e2){}}msg.textContent=ok?'已複製，可以貼給朋友了 Copied, ready to paste':'請長按上方網址複製 Long-press the URL above to copy';};
  const sh=c.querySelector('[data-share]');if(sh)sh.onclick=()=>navigator.share({title:`${pad(s.n)} ${s.zh} ${s.en}｜石板路上的足跡 3D Footprints on Cobblestones`,text:`參訪日期 Visited ${s.date}`,url:u}).catch(()=>{});}
function showLink(s){cur=s;tab='intro';openPanel();render();const c=body.querySelector('#slink');if(c){body.scrollTop+=c.getBoundingClientRect().top-body.getBoundingClientRect().top-8;c.classList.add('flash');setTimeout(()=>c.classList.remove('flash'),1600);}}
const fig=(p,i,k,wide)=>`<figure class="${wide?'wide':''}${p.important?' important':''}" data-k="${k}" data-i="${i}"><img loading="lazy" src="${p.t}?v=${V}" alt="${esc(p.cap)} ${esc(p.capEn||'')}"><figcaption>${p.important?'<b class="imp">★ 重要照片</b> ':''}${esc(p.cap)}${p.capEn?`<span class="en">${esc(p.capEn)}</span>`:''}${p.day?`<small> ・${p.day}</small>`:''}</figcaption></figure>`;
function foldPanel(f){panel.classList.toggle('folded',f);$('#fold').textContent=f?'展開 ▴':'收合 ▾';$('#fold').setAttribute('aria-expanded',String(!f));}
function openPanel(){foldPanel(false);}
function select(s,opts={}){cur=s;tab='intro';$('#hint').style.display='none';if(!opts.keepPanel&&!isPhone())openPanel();if(isPhone())foldPanel(true);render();
  if(!opts.fromTour)stopTour();
  if(mode==='map'){const D=s.cl.m.length>1?(isPhone()?9:7):(isPhone()?11:9);flyTo(viewAt(s.dir,D,0.78),1400,opts.done);}else walkTo(s,opts.done);}
// lightbox
let lbL=[],lbI=0;const lb=$('#lb');
function openLB(k,i){if(!cur)return;const list=(k==='arts'?cur.arts:cur.photos)||[];if(!list.length)return;const idx=Number.isFinite(+i)?Math.max(0,Math.min(list.length-1,+i)):0;lbL=list;lbI=idx;lb.hidden=false;showLB();stopTour();}
function showLB(){if(!cur||!lbL||!lbL.length){lb.hidden=true;return;}if(lbI<0||lbI>=lbL.length)lbI=0;const p=lbL[lbI];if(!p||!p.f){lb.hidden=true;return;}$('#lbimg').src=p.f+'?v='+V;$('#lbt').textContent=`${pad(cur.n)} ${cur.short} ${cur.shortEn}｜參訪日期 Visited ${cur.date}（${lbI+1}/${lbL.length}）`;$('#lbcap').textContent=(p.cap||'')+(p.capEn?' / '+p.capEn:'')+(p.day?`　・拍攝 Taken ${p.day}`:'');}
$('#lbclose').onclick=()=>{lb.hidden=true;};$('#lbp').onclick=()=>{if(!lbL.length)return;lbI=(lbI-1+lbL.length)%lbL.length;showLB();};$('#lbn').onclick=()=>{if(!lbL.length)return;lbI=(lbI+1)%lbL.length;showLB();};
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowLeft')$('#lbp').click();if(e.key==='ArrowRight')$('#lbn').click();});
$('#fold').onclick=e=>{e.stopPropagation();foldPanel(!panel.classList.contains('folded'));};
phead.addEventListener('click',()=>{if(isPhone())foldPanel(!panel.classList.contains('folded'));});
let _ty=null;panel.addEventListener('touchstart',e=>{_ty=e.touches[0].clientY;},{passive:true});panel.addEventListener('touchend',e=>{if(_ty==null||!isPhone())return;const dy=e.changedTouches[0].clientY-_ty;if(Math.abs(dy)>48&&body.scrollTop<=0)foldPanel(dy>0);_ty=null;},{passive:true});

// ================= modes =================
const fader=$('#fade');
const TOUR_T=3*1.15;
function tourToast(t){const el=$('#tourtoast');if(!el)return;el.textContent=t||'';el.classList.toggle('on',!!t);}// 導覽專用：先前 ×3，再慢 15%（手動走與上下站不套用）
function fade(cb,ms){const t=ms==null?380:ms;fader.classList.add('on');setTimeout(()=>{cb();setTimeout(()=>fader.classList.remove('on'),60);},t);}
function setNav(){document.querySelectorAll('#views [data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===(mode==='street'?'street':viewName)));}
let viewName='europe';
let walk=null;
let BACK=0.01,AHEAD=0.01,CH=3.0,TH=1.6;function streetCfg(){if(isPhone()){BACK=11/PL;AHEAD=8/PL;CH=3.6;TH=1.4;}else{BACK=12/PL;AHEAD=9/PL;CH=3.2;TH=1.6;}}streetCfg();addEventListener('resize',streetCfg);function camBA(u){for(const i in SC){const c=SC[i];if(u>=c.u0&&u<=c.u1)return [9/PL,Math.max(2/PL,Math.min(7/PL,c.u1-5/PL-u))];}return [BACK,AHEAD];}function streetView(s){const u=s.su;const [bk,ah]=camBA(u);const g=path.getPointAt(u),tg=path.getTangentAt(u).setY(0).normalize();// 正對閘門：沿閘門法線（切線）直線後退，彎道上也不偏斜
  return {p:g.clone().addScaledVector(tg,-bk*PL).setY(CH),t:g.clone().addScaledVector(tg,ah*PL).setY(TH)};}
function enterStreet(s,done,opts={}){buildStreet();streetCfg();pruneTrees(s);fade(()=>{mode='street';camera.fov=isPhone()?68:50;camera.updateProjectionMatrix();viewName='street';cur=s;
  controls.minDistance=1.5;controls.maxDistance=30;controls.maxPolarAngle=Math.PI*0.49;controls.enablePan=false;ensureTextures(ST.indexOf(s));labWrap.style.display='none';
  $('#hint').style.display='none';setNav();render();if(isPhone())foldPanel(true);
  // v3.20：進站自動完整慢走：慢慢延伸進去→右側逐幅→繞回左側逐幅→走回入口（拖曳可隨時接手）
  if(opts.noVisit){const v=streetView(s);camera.position.copy(v.p);controls.target.copy(v.t);done&&done();}
  else tourVisit(s,done);},touring?200:380);}
function exitStreet(s,done){fade(()=>{mode='map';camera.fov=42;camera.updateProjectionMatrix();viewName='europe';labWrap.style.display='';const D=s&&s.cl.m.length>1?(isPhone()?9:7):(isPhone()?11:9);
  const v=s?viewAt(s.dir,D,0.78):viewEurope();camera.position.copy(v.p);controls.target.copy(v.t);camera.lookAt(v.t);setControls('local');setNav();render();done&&done();},touring?200:380);}
function walkTo(s,done){buildStreet();const i=ST.indexOf(s);ensureTextures(i);const v=streetView(s);
  walk={s:performance.now(),dur:2600,p0:camera.position.clone(),t0:controls.target.clone(),u0:closestU(),u1:s.su,v,done:()=>tourVisit(s,done)};controls.enabled=false;}
function closestU(){let best=0,bd=1e9;for(let i=0;i<=400;i++){const u=i/400;const d=path.getPointAt(u).distanceToSquared(controls.target);if(d<bd){bd=d;best=u;}}return Math.max(0,best-AHEAD);}
function stepWalk(){if(!walk)return;const k=Math.min(1,(performance.now()-walk.s)/walk.dur);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  const u=walk.u0+(walk.u1-walk.u0)*e;const bob=Math.sin(k*Math.PI*8)*0.05*(1-Math.abs(2*k-1));
  const [bk,ah]=camBA(u);const P=path.getPointAt(Math.max(0,Math.min(.999,u-bk))).setY(CH+bob),Tt=path.getPointAt(Math.max(0,Math.min(.999,u+ah))).setY(TH);
  if(walk.v){const q=Math.max(0,Math.min(1,(k-0.6)/0.4));const sq=q*q*(3-2*q);P.lerp(walk.v.p,sq);Tt.lerp(walk.v.t,sq);}
  const blend=Math.min(1,k*4);camera.position.lerpVectors(walk.p0,P,blend);controls.target.lerpVectors(walk.t0,Tt,blend);
  if(k>=1){const w=walk;walk=null;controls.enabled=true;w.done&&w.done();}}
let tourRide=null;
function tourTestScale(){return (window.__TOUR_TEST||new URLSearchParams(location.search).get('tourTest'))?0.12:1;}
function tourWorkItems(s){return s.frames.map((f,k)=>{const pl=s.syn&&s.syn.place?s.syn.place[k]:null;const u=pl?pl.a/PL:s.su+(1.6+k*1.15)/PL;const sd=pl&&pl.sd!=null?pl.sd:(k%2?1:-1);return{k,f,pl,u,sd};});}
function tourOrder(s){const items=tourWorkItems(s);const right=items.filter(x=>x.sd>=0).sort((a,b)=>a.u-b.u||a.k-b.k);const left=items.filter(x=>x.sd<0).sort((a,b)=>b.u-a.u||a.k-b.k);return{right,left,all:[...right,...left]};}
function tourGateView(s,side){const u=Math.max(0,Math.min(.999,s.su));const g=path.getPointAt(u),tg=path.getTangentAt(u).setY(0).normalize();const right=new THREE.Vector3(-tg.z,0,tg.x);return{p:g.clone().addScaledVector(tg,-2.2).addScaledVector(right,side*1.2).setY(1.8),t:g.clone().addScaledVector(tg,3.4).addScaledVector(right,side*0.25).setY(1.55)};}
function tourViewOf(item){const f=item.f,ph=f.ph,sc=(item.pl&&item.pl.sc)||1;const ar=ph.w/ph.h,H=(ar>1?1.5:1.9)*sc,Wd=Math.min(2.6*sc,H*ar);const center=f.fg.localToWorld(new THREE.Vector3(0,1.9,0));const u=Math.max(0,Math.min(.999,item.u));const pathPt=path.getPointAt(u);let toPath=pathPt.clone().sub(center).setY(0);if(toPath.lengthSq()<1e-6){const tt=path.getTangentAt(u).setY(0).normalize();toPath.set(-tt.z,0,tt.x).multiplyScalar(-(item.sd||1));}toPath.normalize();const span=H+0.72,fov=(camera.fov||50)*Math.PI/180,fill=isPhone()?0.50:0.58;const dist=Math.max(2.8,Math.min(6.4,(span/2)/Math.tan(fov/2)/fill));let nrm=new THREE.Vector3(0,0,1).applyQuaternion(f.fg.getWorldQuaternion(new THREE.Quaternion())).setY(0);if(nrm.lengthSq()<1e-6||nrm.normalize().dot(toPath)<0.25)nrm=toPath;let p=center.clone().addScaledVector(nrm,dist);p.y=center.y+(isPhone()?0.12:0.22);
 // v3.22 避擋：原鏡頭若被相鄰畫框/閘門牌擋住，微調距離與橫移找無遮擋角度（無擋站點維持原位）
 try{if(typeof street!=='undefined'&&street)street.updateMatrixWorld(true);const curS=ST.find(x=>x.frames&&x.frames.includes(f));
  // 本站畫框＋場景建築/裝飾全納入（樹木另由 pruneTrees 修剪）；清單快取＋距離預篩，避免逐幅全場景射線
  let blockers=[];
  if(curS&&curS.sg){const cnt=curS.sg.children.length;
   if(!curS._bm||curS._bm.cnt!==cnt){const ms=[];curS.sg.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const wp=o.getWorldPosition(new THREE.Vector3());const sc=o.getWorldScale(new THREE.Vector3());ms.push({o,wp,r:o.geometry.boundingSphere.radius*Math.max(sc.x,sc.y,sc.z)});}});curS._bm={cnt,ms};}
   blockers=curS._bm.ms.filter(m=>m.wp.distanceTo(center)<dist+5+m.r).map(m=>m.o);}
  if(typeof streetPick!=='undefined')for(const o of streetPick)if(o.userData&&(o.userData.link||(o.userData.st&&o.userData.k===undefined)))blockers.push(o);
  const pts=[[0,1.9],[-Wd/2*0.8,1.9+H/2*0.8],[Wd/2*0.8,1.9+H/2*0.8],[-Wd/2*0.8,1.9-H/2*0.8],[Wd/2*0.8,1.9-H/2*0.8]].map(([lx,ly])=>f.fg.localToWorld(new THREE.Vector3(lx,ly,0.05)));
  const tg=path.getTangentAt(u).setY(0).normalize();
  const blockedCount=cp=>{let n=0;for(const tp of pts){const dir=tp.clone().sub(cp);const d=dir.length();dir.normalize();const rc=new THREE.Raycaster(cp,dir,0.1,d-0.25);rc.camera=camera;if(rc.intersectObjects(blockers,false).some(h=>{if(h.object.isInstancedMesh)return false;let o=h.object;while(o){if(o===f.fg)return false;o=o.parent;}return true;}))n++;}return n;};
  let bestP=p,bestN=blockedCount(p);
  if(bestN>0){outer:for(const scale of [1,0.88,0.76,0.64,0.52,0.42])for(const lat of [0,0.7,-0.7,1.4,-1.4,2.1,-2.1,2.8,-2.8]){
    const cp=center.clone().addScaledVector(nrm,dist*scale).addScaledVector(tg,lat);cp.y=p.y;
    const n=blockedCount(cp);if(n<bestN){bestN=n;bestP=cp;if(n===0)break outer;}}}
  p=bestP;}catch(e){}
 const tgt=center.clone();tgt.y=center.y-0.18;if(!isPhone()){const dir=tgt.clone().sub(p).normalize();const rt=new THREE.Vector3().crossVectors(dir,new THREE.Vector3(0,1,0)).normalize();tgt.addScaledVector(rt,dist*Math.tan(fov/2)*(camera.aspect||1.6)*0.30);}return{p,t:tgt,center,H,Wd,dist,fg:f.fg,k:item.k,file:ph.f,cap:ph.cap,capEn:ph.capEn,sd:item.sd,u:item.u,side:item.sd>=0?'right':'left'};}
function pathView(u,sideOff,look){const uu=Math.max(0,Math.min(.999,u));const g=path.getPointAt(uu),tg=path.getTangentAt(uu).setY(0).normalize();const right=new THREE.Vector3(-tg.z,0,tg.x);
  return{p:g.clone().addScaledVector(right,sideOff).setY(1.8),t:g.clone().addScaledVector(tg,look).addScaledVector(right,sideOff*0.3).setY(1.55),u:uu};}
function buildTourPlan(s){const{right,left,all}=tourOrder(s);const stops=[];
  // 1) 慢慢延伸走進去：入口前沿石板路接近→閘門右側
  const ap=pathView(s.su-9/PL,1.9,10);ap.kind='approach';stops.push(ap);
  const en=tourGateView(s,1.6);en.kind='enter';en.u=s.su;stops.push(en);
  // 2) 右側逐幅（幅間距大時插入沿路走的路點，不跳切）
  let prevU=s.su;
  for(const it of right){if(it.u-prevU>7/PL){const w=pathView((prevU+it.u)/2,1.2,6);w.kind='walk';w.side='right';stops.push(w);}
    const v=tourViewOf(it);v.kind='work';stops.push(v);prevU=it.u;}
  // 3) 走到盡頭繞回左側
  const uEnd=Math.min(.999,prevU+4.5/PL);
  const t1=pathView(uEnd,0,6);t1.kind='turn';stops.push(t1);
  const t2=pathView(uEnd,-1.2,-6);t2.kind='turn';stops.push(t2);
  prevU=uEnd;
  // 4) 左側逐幅走回
  for(const it of left){if(prevU-it.u>7/PL){const w=pathView((prevU+it.u)/2,-1.2,-6);w.kind='walk';w.side='left';stops.push(w);}
    const v=tourViewOf(it);v.kind='work';stops.push(v);prevU=it.u;}
  // 5) 沿路慢慢走回入口
  for(let u=prevU-8/PL;u>s.su+10/PL;u-=8/PL){const w=pathView(u,-0.5,-6);w.kind='return';stops.push(w);}
  const ex=pathView(s.su+7/PL,-0.5,-8);ex.kind='return';stops.push(ex);
  return{n:s.n,photos:s.photos.length,nRight:right.length,nLeft:left.length,stops,keys:all.map(it=>it.k),files:all.map(it=>it.f.ph.f)};}
function tourMoveDur(a,b){const d=a.p.distanceTo(b.p);return Math.max(650,Math.min(1900,380+d*135))*TOUR_T*tourTestScale();}
function measureTourStop(st){if(st.kind!=='work')return null;const c=st.center.clone().project(camera);const top=st.fg.localToWorld(new THREE.Vector3(0,1.9+st.H/2,0)).project(camera);const bot=st.fg.localToWorld(new THREE.Vector3(0,1.9-st.H/2,0)).project(camera);const ndcH=Math.abs(top.y-bot.y)/2;const look=st.t.clone().sub(camera.position).normalize();const toW=st.center.clone().sub(camera.position).normalize();const align=look.dot(toW);const inFront=c.z>=-1&&c.z<=1;const ok=inFront&&Math.abs(c.x-(isPhone()?0:-0.30))<0.38&&ndcH>=(isPhone()?0.22:0.28)&&align>0.9;return{k:st.k,file:st.file,cap:st.cap,side:st.side,nx:+c.x.toFixed(3),ny:+c.y.toFixed(3),nz:+c.z.toFixed(3),ndcH:+ndcH.toFixed(3),align:+align.toFixed(3),inFront,ok};}
function inspectTour(s){const plan=buildTourPlan(s);const prevP=camera.position.clone(),prevT=controls.target.clone();const results=[];for(const st of plan.stops){if(st.kind!=='work')continue;camera.position.copy(st.p);controls.target.copy(st.t);camera.lookAt(st.t);camera.updateMatrixWorld();renderer.render(street,camera);results.push(measureTourStop(st));}camera.position.copy(prevP);controls.target.copy(prevT);camera.lookAt(prevT);const missing=s.photos.map((ph,k)=>k).filter(k=>!plan.keys.includes(k));return{n:s.n,photos:s.photos.length,planned:plan.keys.length,nRight:plan.nRight,nLeft:plan.nLeft,missing,allPlanned:missing.length===0,allFaced:results.every(r=>r.ok),fail:results.filter(r=>!r.ok),results,plan};}
function tourStartMove(R,stop){R.phase='move';R.phaseStart=performance.now();R.p0=camera.position.clone();R.t0=controls.target.clone();R.p1=stop.p.clone();R.t1=stop.t.clone();R.moveDur=tourMoveDur({p:R.p0},{p:R.p1});}
function tourVisit(s,done){buildStreet();pruneTrees(s);if(isPhone())foldPanel(true);ensureTextures(ST.indexOf(s));const plan=buildTourPlan(s);window.__tourPlan=plan;window.__tourLog=[];tourRide={plan,stops:plan.stops,i:0,done,phase:'move'};camera.position.copy(plan.stops[0].p);controls.target.copy(plan.stops[0].t);camera.lookAt(controls.target);tourStartMove(tourRide,plan.stops[0]);controls.enabled=false;}
function visitToast(st){const s=cur;if(!s)return;const n=pad(s.n);
  if(st.kind==='approach'||st.kind==='enter')tourToast(`第 ${n} 站 ${s.short}・慢慢走進石板路…（拖曳可接手）`);
  else if(st.kind==='work')tourToast(`第 ${n} 站 ${s.short}・${st.side==='right'?'右側':'左側'}作品：${st.cap}`);
  else if(st.kind==='turn')tourToast(`第 ${n} 站 ${s.short}・走到盡頭，繞回左邊…`);
  else if(st.kind==='return')tourToast(`第 ${n} 站 ${s.short}・沿石板路慢慢走回入口…`);
  else if(st.kind==='walk')tourToast(`第 ${n} 站 ${s.short}・沿${st.side==='right'?'右':'左'}邊慢慢往前走…`);}
function stepTourRide(){if(!tourRide)return;const R=tourRide,now=performance.now();
  if(R.phase==='move'){const k=Math.min(1,(now-R.phaseStart)/R.moveDur);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
    camera.position.lerpVectors(R.p0,R.p1,e);controls.target.lerpVectors(R.t0,R.t1,e);camera.lookAt(controls.target);
    if(k>=1){camera.position.copy(R.p1);controls.target.copy(R.t1);camera.lookAt(controls.target);const st=R.stops[R.i];visitToast(st);
      if(st.kind==='work'){renderer.render(street,camera);(window.__tourLog||(window.__tourLog=[])).push(measureTourStop(st));}
      if(window.__tourOnStop)window.__tourOnStop(st,st.kind==='work'?(window.__tourLog||[]).at(-1):null);
      R.phase='dwell';R.phaseStart=now;
      R.dwellDur=(st.kind==='work'?1150:st.kind==='turn'?650:st.kind==='approach'?700:320)*TOUR_T*tourTestScale();}}
  else if(now-R.phaseStart>=R.dwellDur){R.i++;
    if(R.i>=R.stops.length){const d=R.done;tourRide=null;controls.enabled=true;if(!touring)tourToast('');d&&d();return;}
    tourStartMove(R,R.stops[R.i]);}}
// ================= nav =================
function setFilter(f,move=true){filter=f;ST.forEach(s=>s.obj.visible=f==='all'||s.trip===f);routes.forEach(r=>r.tube.visible=f==='all'||r.trip===f);stars.forEach(st=>st.m.visible=st.r.tube.visible);if(move)flyTo(viewEurope(f),2800,null,true);}
document.querySelectorAll('#views [data-v]').forEach(b=>b.onclick=()=>{stopTour();const v=b.dataset.v;
  if(v==='globe'){if(mode==='street')exitStreet(null,()=>{viewName='globe';flyTo(viewGlobe(dirLL(20,42),150),3200,null,true);setNav();});else{viewName='globe';flyTo(viewGlobe(dirLL(20,42),150),3200,null,true);}showHome();}
  else if(v==='europe'){if(mode==='street')exitStreet(cur);else{viewName='europe';setFilter('all');showHome();}}
  else if(v==='street'){if(mode!=='street')enterStreet(cur||ST[0]);}
  setNav();});
function step(d){stopTour();const i=cur?ST.indexOf(cur):(d>0?-1:0);const s=ST[(i+d+ST.length)%ST.length];select(s);}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
// tour: 地圖飛到該站 → 石板路從右邊進入、依作品位置繞一圈從左邊出來、每件正對停留；時間 ×3 再慢 15%；上一站／下一站與手動走不改
let touring=false,tourTimer=null;const tourB=$('#tour');
function stopTour(){if(!touring&&!tourRide&&!walk)return;touring=false;clearTimeout(tourTimer);tourRide=null;walk=null;tourB.setAttribute('aria-pressed','false');tourToast('');if(mode==='street')controls.enabled=true;}
function stopTourIfManual(){}
function startTour(){touring=true;tourB.setAttribute('aria-pressed','true');setFilter('all',false);const i=cur?ST.indexOf(cur):0;tourStation(cur?i:0);}
function tourStation(i){if(!touring)return;const s=ST[i%ST.length];
  const goMap=()=>{cur=s;tab='intro';render();if(isPhone())foldPanel(true);else openPanel();tourToast(`導覽中 Tour・第 ${pad(s.n)} / 25 站 ${s.short}・再點「導覽」停止`);const D=s.cl.m.length>1?(isPhone()?9:7):(isPhone()?11:9);
    flyTo(viewAt(s.dir,D,0.78),2200,()=>{if(!touring)return;tourTimer=setTimeout(()=>{if(!touring)return;enterStreet(s,()=>{if(!touring)return;tourTimer=setTimeout(()=>{if(!touring)return;exitStreet(s,()=>tourStation(i+1));},600);});},1200);},true);};
  if(mode==='street')exitStreet(s,goMap);else goMap();}
tourB.onclick=()=>{if(touring){stopTour();return;}startTour();};
// picking
const ray=new THREE.Raycaster(),mv=new THREE.Vector2();let down=null;
renderer.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];if(tourRide||walk)stopTour();});
renderer.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;mv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mv,camera);
  if(mode==='map'){const ps=pickPin(e.clientX,e.clientY);if(ps){select(ps);return;}const h=ray.intersectObjects(pickables.filter(o=>o.userData.st.obj.visible),false)[0];if(h)select(h.object.userData.st);}
  else{const h=ray.intersectObjects(streetPick.filter(shown),false)[0];if(!h)return;const d=h.object.userData;if(d.link){showLink(d.st);stopTour();return;}if(d.k!==undefined){if(d.st===cur)openLB('photos',d.k);else select(d.st,{done:()=>openLB('photos',d.k)});}else select(d.st);}});
function shown(o){for(let q=o;q;q=q.parent)if(!q.visible)return false;return true;}
// v3.12：遠景時圖釘重疊，改用螢幕距離挑「點到的那根圖釘」（桿子到頭的線段），最近的優先
// v3.12.2：點標籤文字一律開該標籤的站；圖釘改由畫布 pickPin 點選。標籤擺位避開圖釘，避免再蓋住別站。
function pickPin(x,y,R0){const R=R0||(isPhone()?30:24);let best=null,bd=R;const sp=v=>{tmp.copy(v).project(camera);return tmp.z>1?null:[(tmp.x+1)/2*innerWidth,(1-tmp.y)/2*innerHeight];};
  const segD=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy;let t=L?((x-a[0])*dx+(y-a[1])*dy)/L:0;t=Math.max(0,Math.min(1,t));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);};
  const test=(g,s,head)=>{if(!s.obj.visible||!facing(g.position.clone().sub(C).normalize()))return;const a=sp(g.position),b=sp(head);if(!a||!b)return;const d=Math.min(segD(a,b),Math.hypot(x-b[0],y-b[1])-4);if(d<bd){bd=d;best=s;}};
  for(const s of ST)test(s.obj,s,s.obj.userData.head.getWorldPosition(new THREE.Vector3()));for(const p of SUBP)test(p.g,p.s,p.top());return best;}

// ================= labels =================
const labWrap=$('#labels');
for(const s of ST){const d=document.createElement('div');d.className='lab';d.style.borderColor=CCs[s.iso];
  d.innerHTML=`<b style="color:${CCs[s.iso]}">${pad(s.n)}</b> <span class="nm">${s.short} <i class="e">${s.shortEn}</i></span><span class="d">${s.date}</span>`;d.onclick=()=>select(s);labWrap.appendChild(d);s.lab=d;}
// 一站多點（例：17 站 華沙＋格但斯克）：副地圖點與標籤，點了都進同一站
const SUBP=[];for(const s of ST)for(const q of (s.pins||[])){const dir=dirPlanar(...planar(q.lon,q.lat));const g=new THREE.Group();
  const sk=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.02,0.7,8),stickM);sk.position.y=0.35;g.add(sk);const hd=new THREE.Mesh(new THREE.SphereGeometry(0.17,18,12),new THREE.MeshStandardMaterial({color:CC[s.iso],roughness:.35}));hd.position.y=0.86;g.add(hd);
  const bs=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.18,0.05,16),whiteM);bs.position.y=0.025;g.add(bs);
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.userData.st=s;pickables.push(o);}});g.position.copy(surf(dir,HGT+0.06));g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);scene.add(g);
  const d=document.createElement('div');d.className='lab sub';d.style.borderColor=CCs[s.iso];d.innerHTML=`<b style="color:${CCs[s.iso]}">${pad(s.n)}${q.tag||''}</b> <span class="nm">${q.zh} <i class="e">${q.en}</i></span>`;d.onclick=()=>select(s);labWrap.appendChild(d);
  SUBP.push({s,g,dir,lab:d,top:()=>g.localToWorld(new THREE.Vector3(0,1.15,0))});}
for(const cl of clusters){if(cl.m.length<2)continue;const d=document.createElement('div');d.className='lab cl';
  d.innerHTML=`<b>${cl.name}</b> ×${cl.m.length}`;d.title=`${cl.name} ${cl.nameEn}：${cl.m.map(s=>pad(s.n)).join('・')} 點開展開 Tap to expand`;d.onclick=()=>{stopTour();flyTo(viewAt(cl.dir,isPhone()?9:7,0.78),1300);};labWrap.appendChild(d);cl.lab=d;}
const twLab=document.createElement('div');twLab.className='lab tw';twLab.innerHTML='<b>台灣</b> ✈';twLab.title='台灣出發 Departing from Taiwan';labWrap.appendChild(twLab);
const euLab=document.createElement('div');euLab.className='lab cl big';euLab.innerHTML='<b>歐洲足跡</b> ×25';euLab.title='歐洲足跡 Europe · 25 站 stops・點我飛過去 Tap to fly there';euLab.onclick=()=>{viewName='europe';flyTo(viewEurope(),3600,null,true);setNav();};labWrap.appendChild(euLab);
const tmp=new THREE.Vector3(),camDir=new THREE.Vector3();
function proj(v){tmp.copy(v).project(camera);if(tmp.z>1||Math.abs(tmp.x)>1.1||Math.abs(tmp.y)>1.1)return null;return [(tmp.x+1)/2*innerWidth,(1-tmp.y)/2*innerHeight];}
function facing(dir){camDir.copy(camera.position).sub(C).normalize();return dir.dot(camDir)>0.25;}
function place(el,xy,placed,force,avoid){if(!xy){el.classList.add('hide');return;}const w=el.offsetWidth,h=el.offsetHeight;
  const cands=[[xy[0]-w/2,xy[1]-h-2],[xy[0]+6,xy[1]-h/2],[xy[0]-w-6,xy[1]-h/2],[xy[0]-w/2,xy[1]+14],[xy[0]+6,xy[1]+8],[xy[0]-w-6,xy[1]+8],[xy[0]-w/2,xy[1]-2*h-6],[xy[0]+6,xy[1]-h-10],[xy[0]-w-6,xy[1]-h-10],[xy[0]-w/2,xy[1]+h+18],[xy[0]+6,xy[1]+h+10],[xy[0]-w-6,xy[1]+h+10],[xy[0]-w/2,xy[1]-3*h-10],[xy[0]+14,xy[1]-2*h-8],[xy[0]-w-14,xy[1]-2*h-8]];
  const hit=b=>(placed.some(q=>!(b[2]<q[0]||b[0]>q[2]||b[3]<q[1]||b[1]>q[3]))||(avoid||[]).some(p=>p[0]>=b[0]&&p[0]<=b[2]&&p[1]>=b[1]&&p[1]<=b[3]));
  for(let [rx,ry] of (force?cands.slice(0,1):cands)){rx=Math.max(4,Math.min(innerWidth-w-4,rx));ry=Math.max(4,Math.min(innerHeight-h-4,ry));const b=[rx,ry,rx+w,ry+h];
    if(!force&&(hit(b)||ry<0))continue;
    placed.push(b);el.classList.remove('hide');el.style.transform=`translate(${rx|0}px,${ry|0}px)`;return;}
  el.classList.add('hide');}
function placeLabels(){if(mode!=='map')return;const placed=[];for(const sel of ['#top','#panel','#zoom','#hint','#xdock','#tourtoast']){const r=$(sel)&&$(sel).getBoundingClientRect();if(r&&r.width)placed.push([r.left-2,r.top-2,r.right+2,r.bottom+2]);}const alt=camera.position.distanceTo(C)-R;const far=alt>95;
  const pins=[];for(const s of ST){if(!s.obj.visible)continue;const xy=proj(s.obj.userData.head.getWorldPosition(new THREE.Vector3()));if(xy)pins.push(xy);}for(const p of SUBP){if(!p.g.visible)continue;const xy=proj(p.top());if(xy)pins.push(xy);}
  place(twLab,far&&facing(TW)?proj(surf(TW,1.5)):null,placed,true,pins);
  place(euLab,far&&facing(dirLL(20,48))?proj(surf(dirLL(20,48),2)):null,placed,true,pins);
  for(const cl of clusters){const d=camera.position.distanceTo(surf(cl.dir));cl.near=d<(isPhone()?10.5:12);}
  // v3.19：群組標籤優先於單站（手機總覽不再漏格但斯克灣）
  for(const cl of clusters){if(!cl.lab)continue;if(far||cl.near||!facing(cl.dir)){cl.lab.classList.add('hide');continue;}place(cl.lab,proj(surf(cl.dir,1.5)),placed,false,pins);}
  const pr=x=>(x===cur?4:0)+(x.cl.m.length>1&&x.cl.near?2:0);const order=[...ST].sort((a,b)=>pr(b)-pr(a)||a.n-b.n);
  for(const s of order){const el=s.lab;el.classList.toggle('sel',s===cur);el.classList.toggle('compact',isPhone()&&s.cl.m.length>1&&s!==cur);el.classList.toggle('mini',isPhone()&&alt>16&&s!==cur);
    if(far||!s.obj.visible||!facing(s.dir)||(s.cl.m.length>1&&!s.cl.near&&s!==cur)){el.classList.add('hide');continue;}
    place(el,proj(s.top()),placed,s===cur,pins);}
  for(const p of SUBP){p.g.visible=p.s.obj.visible;p.lab.classList.toggle('sel',p.s===cur);if(far||!p.g.visible||!facing(p.dir)||camera.position.distanceTo(surf(p.dir))>14){p.lab.classList.add('hide');continue;}place(p.lab,proj(p.top()),placed,p.s===cur,pins);}}


// v3.19 開場敘事（Satie Jou 原則：大留白與展覽開場敘事）：歐洲段放慢進場時航線沿路徑描繪、國名依序淡淡浮現
let introLines=[];
function introFx(dur){
  for(const l of introLines){scene.remove(l);l.geometry.dispose();}
  // v3.20：航線描繪改深墨綠粗管線（1px 線在實機看不見），與歐洲飛入同步逐段描繪
  introLines=routes.map(r=>{const g=new THREE.TubeGeometry(r.cu,72,0.10,6);
    const l=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x1E4D3B,transparent:true,opacity:.92}));
    l.renderOrder=3;l.userData.idx=g.index.count;g.setDrawRange(0,0);scene.add(l);return l;});
  ctrySprites.forEach(sp=>{sp.material.opacity=0;if(!sp.userData.bs)sp.userData.bs=sp.scale.clone();sp.scale.copy(sp.userData.bs).multiplyScalar(1.7);});
  const t0=performance.now();
  (function tick(){const k=Math.min(1,(performance.now()-t0)/dur);
    introLines.forEach((l,i)=>{const seg=Math.max(0,Math.min(1,k*1.25-i*0.055));l.geometry.setDrawRange(0,Math.floor(seg*l.userData.idx/3)*3);});
    ctrySprites.forEach((sp,i)=>{sp.material.opacity=Math.max(0,Math.min(1,(k-0.08-i*0.16)/0.22));});
    if(k<1)requestAnimationFrame(tick);
    else setTimeout(()=>{for(const l of introLines){scene.remove(l);l.geometry.dispose();}introLines=[];ctrySprites.forEach(sp=>{sp.material.opacity=1;sp.scale.copy(sp.userData.bs);});},900);})();
}

// ================= loop =================
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
const clock=new THREE.Clock();
function loop(){const t=clock.getElapsedTime();
  if(mode==='map'){stepFly();if(controls.enabled)controls.update();
    camLight.position.copy(camera.position);camLight.target.position.copy(controls.target);camLight.target.updateMatrixWorld();
    const alt=camera.position.distanceTo(C)-R;ctrySprites.forEach(sp=>sp.visible=alt>9&&alt<95);
    flight.visible=twPin.visible=plane.visible=alt>95;
    for(const s of ST){const sel=s===cur;const dc=camera.position.distanceTo(s.obj.position);const sc=THREE.MathUtils.clamp(dc/(isPhone()?22:18),0.16,1.15)*(sel?1.3:1);s.obj.scale.setScalar(sc);
      s.obj.userData.head.position.y=1.18+(sel?0.15*Math.abs(Math.sin(t*4)):0.03*Math.sin(t*2+s.n));}
    for(const p of SUBP)p.g.scale.setScalar(THREE.MathUtils.clamp(camera.position.distanceTo(p.g.position)/(isPhone()?22:18),0.16,1.15)*(p.s===cur?1.3:1));
    for(const st of stars){st.m.scale.setScalar(THREE.MathUtils.clamp(camera.position.distanceTo(st.m.position)/16,0.2,1));const u=(t*0.12/Math.max(0.6,st.r.len/6)+st.o)%1;st.r.cu.getPointAt(u,st.m.position);st.m.rotation.y=t*2;}
    flightCurve.getPointAt((t*0.08)%1,plane.position);plane.rotation.y=t;
    renderer.render(scene,camera);placeLabels();}
  else if(streetBuilt){stepWalk();stepTourRide();if(controls.enabled)controls.update();ST.forEach(s=>{});renderer.render(street,camera);}
  requestAnimationFrame(loop);}
document.querySelectorAll('#zoom button').forEach(b=>b.onclick=()=>{stopTour();const f=+b.dataset.z;const v=camera.position.clone().sub(controls.target);const L=Math.max(controls.minDistance||1.2,Math.min(controls.maxDistance||400,v.length()*f));camera.position.copy(controls.target).addScaledVector(v.normalize(),L);});
setControls('globe');
camera.position.copy(C).addScaledVector(dirLL(98,33),R+(isPhone()?300:240)); // v3.20 從亞洲邊緣開鏡，縮短進歐洲時間（飛行感保留）controls.target.copy(C);camera.lookAt(C);
setFilter('all',false);showHome();setNav();if(isPhone())foldPanel(true);loop();
window.__timing={readyAt:+((performance.now()-(window.__t0||0))/1000).toFixed(2)};
setTimeout(()=>$('#loading').classList.add('done'),80);
// 開場：亞洲段快速帶過（目標打開 2 秒內進歐洲），進入歐洲放慢一倍看清國家（飛行感保留）；石板路場景延後閒置建立
if(!new URLSearchParams(location.search).get('s'))setTimeout(()=>{if(mode!=='map'||cur)return;flyTo(viewGlobe(dirLL(58,38),185),650,()=>{viewName='europe';setNav();window.__timing.europeAt=+((performance.now()-(window.__t0||0))/1000).toFixed(2);introFx(5600);flyTo(viewEurope(),5600,()=>{setTimeout(()=>{if(window.requestIdleCallback)requestIdleCallback(()=>buildStreet(),{timeout:8000});else buildStreet();},1200);window.__timing.europeDoneAt=+((performance.now()-(window.__t0||0))/1000).toFixed(2);},true);},true);},60);
// 石板路場景在歐洲飛入完成後才閒置建立（見 intro 完成回呼），避免卡住開場動畫
const qs=new URLSearchParams(location.search);
if(qs.get("debug"))window.__st={camera,controls,ST,THREE,TOUR_T,buildTourPlan,inspectTour,tourVisit,stopTour,tourOrder,measureTourStop,buildStreet,get path(){return path},get PL(){return PL},get street(){return street},get SC(){return SC}};
window.__ready=true;
if(qs.get('s')){const s=ST.find(x=>x.n==qs.get('s'));if(s){viewName='europe';setNav();setTimeout(()=>select(s,{done:s.v3&&qs.get('walk')!=='0'?()=>setTimeout(()=>enterStreet(s),500):null}),200);}}
else setTimeout(()=>{if(!fly&&!cur){viewName='europe';setNav();flyTo(viewEurope(),2600);}},9000);
// 肅穆站（如 24 站奧斯威辛）：街景整體降飽和、不放任何音效
setInterval(()=>{const on=mode==='street'&&cur&&cur.solemn;renderer.domElement.style.filter=on?'saturate(.4) brightness(.93)':'';},400);
