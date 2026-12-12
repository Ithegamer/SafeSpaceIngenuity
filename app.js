(async()=>{

const motionPreference=matchMedia('(prefers-reduced-motion:reduce)');let reduce=motionPreference.matches;document.documentElement.classList.add('js');
const $=s=>document.querySelector(s);
const DETAIL={id:['Identify risks','We test walkways in the field with the BOT-3000E and record the dynamic coefficient of friction for each area under ANSI A326.3, so you know exactly where the risk is.'],red:['Reduce hazards','Where a floor falls short, options include anti-slip treatments or changes to cleaning and maintenance. We then retest to confirm the floor improved.'],doc:['Maintain documentation','Every test produces a dated record. Keeping those records on file shows you actively manage floor safety and gives you a baseline for future checks.'],consult:['Consulting and risk management','We help build a floor safety management program tailored to you, covering flooring material benchmarks, cleaning processes and products, employee awareness training and scheduled COF monitoring. We can also monitor your in-house testing through STEP.'],audit:['Third party audit report','Reports follow ASTM F1694-14 and F2048-00. Each one has an executive summary of ANSI A326.3, all DCOF measurements with statistical analysis, a testing diagram, a description of floor conditions, and tribometer data with time, date, temperature, humidity, photos and graphs.'],a326:['ANSI A326.3','The current tile industry standard for measuring dynamic coefficient of friction on hard surface flooring. It allows dry or wet tests, in the lab or in the field, and names the BOT-3000E as its tribometer.'],astm:['ASTM reporting','Our summary reports follow ASTM F1694-14 and ASTM F2048-00. Documented DCOF results build a database that shows you are keeping up with current standards.']};
// glass panels that grow out of the clicked element
function openGlass(src){const r=src.getBoundingClientRect(),d=DETAIL[src.dataset.open];
const back=document.createElement('div');back.className='back';back.setAttribute('aria-hidden','true');const m=document.createElement('div');m.className='modal pre';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','modal-title');m.tabIndex=-1;
m.innerHTML='<h3 id="modal-title">'+d[0]+'</h3><p>'+d[1]+'</p><button class="cta" type="button">Close</button>';
const w=Math.min(520,innerWidth-32);m.style.cssText='left:0;top:0;width:'+w+'px;max-height:'+(innerHeight-32)+'px;visibility:hidden';
document.body.append(back,m);
const background=[...document.body.children].filter(el=>el!==back&&el!==m).map(el=>[el,el.inert]);background.forEach(([el])=>{el.inert=true});
const h=m.offsetHeight,L=Math.round((innerWidth-w)/2),T=Math.round((innerHeight-h)/2);
const from='translate('+(r.left-L)+'px,'+(r.top-T)+'px) scale('+(r.width/w)+','+(r.height/h)+')';
m.style.cssText='left:'+L+'px;top:'+T+'px;width:'+w+'px;max-height:'+(innerHeight-32)+'px;transform-origin:0 0;transform:'+from;
m.getBoundingClientRect();
requestAnimationFrame(()=>requestAnimationFrame(()=>{back.style.opacity=1;m.classList.remove('pre');m.style.transform='none'}));
let closing=false;const close=()=>{if(closing)return;closing=true;removeEventListener('keydown',esc);back.style.opacity=0;m.classList.add('pre');m.style.transform=from;setTimeout(()=>{m.remove();back.remove();background.forEach(([el,inert])=>{el.inert=inert});src.focus()},reduce?0:600)};
const esc=e=>{if(e.key==='Escape'){close();return}if(e.key==='Tab'){const fs=[...m.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')];if(!fs.length){e.preventDefault();m.focus();return}const first=fs[0],last=fs[fs.length-1];if(!m.contains(document.activeElement)){e.preventDefault();first.focus()}else if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};addEventListener('keydown',esc);back.onclick=close;const b=m.querySelector('button');b.onclick=close;b.focus({preventScroll:true})}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openGlass(b)));
document.querySelectorAll('.glass').forEach(g=>g.addEventListener('pointermove',e=>{const r=g.getBoundingClientRect();g.style.setProperty('--mx',(e.clientX-r.left)+'px');g.style.setProperty('--my',(e.clientY-r.top)+'px')}));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});document.querySelectorAll('.box').forEach(b=>io.observe(b));
document.querySelectorAll('.box.glass:not(.notilt)').forEach(g=>{g.addEventListener('pointermove',e=>{if(reduce)return;const r=g.getBoundingClientRect();g.style.transform='perspective(1000px) rotateX('+(-((e.clientY-r.top)/r.height-.5)*5)+'deg) rotateY('+(((e.clientX-r.left)/r.width-.5)*6)+'deg)'});g.addEventListener('pointerleave',()=>{g.style.transform=''})});

const dk=document.querySelector('.dock'),dl=[...dk.querySelectorAll('a')],ind=dk.querySelector('.dk-ind'),sm=[['.hero',0],['#approach',1],['#business',1],['#services',2],['#standards',3],['#step',4],['#contact',5]];
let tops=[],lastIx=-1,dockQ=false;
function setDock(){const y=scrollY+innerHeight*.5;let ix=0;sm.forEach((a,i)=>{if(tops[i]<=y)ix=a[1]});if(ix===lastIx&&dk.offsetWidth)return;lastIx=ix;dl.forEach((a,i)=>a.setAttribute('aria-current',i===ix?'true':'false'));const a=dl[ix];ind.style.left=a.offsetLeft+'px';ind.style.width=a.offsetWidth+'px';ind.style.opacity=1}
function calcTops(){tops=sm.map(a=>document.querySelector(a[0]).getBoundingClientRect().top+scrollY);lastIx=-1;setDock()}
addEventListener('scroll',()=>{if(!dockQ){dockQ=true;requestAnimationFrame(()=>{dockQ=false;setDock()})}},{passive:true});addEventListener('resize',calcTops);addEventListener('load',calcTops);new ResizeObserver(calcTops).observe(document.querySelector('main'));calcTops();
$('#yr').textContent=new Date().getFullYear();
const qf=$('#quote'),note=$('#fnote');
const QUOTE_FORM_ENDPOINT=''; // Add your Formspree endpoint here to receive submissions on the site.
qf.addEventListener('submit',async e=>{e.preventDefault();let ok=true;
qf.querySelectorAll('[required],input[type="email"]').forEach(i=>{const bad=!i.checkValidity();i.parentElement.classList.toggle('bad',bad);i.setAttribute('aria-invalid',String(bad));if(bad&&ok){ok=false;i.focus({preventScroll:false})}});
if(!ok){note.textContent='Please check the highlighted fields.';note.style.color='var(--err,#b91c1c)';return}
const v=n=>qf.elements[n].value.trim();
if(QUOTE_FORM_ENDPOINT){const submit=qf.querySelector('[type="submit"]');submit.disabled=true;note.style.color='var(--accent)';note.textContent='Sending your request…';try{const response=await fetch(QUOTE_FORM_ENDPOINT,{method:'POST',headers:{Accept:'application/json'},body:new FormData(qf)});if(!response.ok)throw new Error('Form submission failed');note.textContent='Your request was received. We’ll be in touch soon.';qf.reset();qf.querySelectorAll('.bad').forEach(f=>f.classList.remove('bad'));qf.querySelectorAll('[aria-invalid]').forEach(i=>i.removeAttribute('aria-invalid'))}catch(err){note.style.color='var(--err,#b91c1c)';note.textContent='We could not send your request. Please email info@safespaceingenuity.com or try again.'}finally{submit.disabled=false}return}
const body='Name: '+v('name')+'\nEmail: '+v('email')+'\nPhone: '+(v('phone')||'-')+'\nCompany or property: '+(v('company')||'-')+'\nInterested in: '+v('service')+'\n\n'+v('message');
note.style.color='var(--accent)';note.textContent='Your request is not sent yet. If your email app opens, press Send there. If it does not, email info@safespaceingenuity.com directly.';
location.href='mailto:info@safespaceingenuity.com?subject='+encodeURIComponent('Quote request from '+v('name'))+'&body='+encodeURIComponent(body)});
qf.addEventListener('input',e=>{e.target.parentElement.classList.remove('bad');e.target.removeAttribute('aria-invalid')});

const root=document.documentElement,tbs=[...document.querySelectorAll('.theme-btn')];
function setTheme(t,save){root.dataset.theme=t;tbs.forEach(b=>{b.setAttribute('aria-pressed',String(t==='dark'));b.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode')});if(save)try{localStorage.setItem('ssi-theme',t)}catch(e){}dispatchEvent(new Event('themechange'))}
tbs.forEach(b=>b.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark',true)));setTheme(root.dataset.theme||'light',false);

try{
const THREE=await import('three');
const {RoomEnvironment}=await import('three/addons/environments/RoomEnvironment.js');
const renderer=new THREE.WebGLRenderer({antialias:devicePixelRatio<1.5});
const lowEnd=Math.min(screen.width,screen.height)<700||(navigator.hardwareConcurrency||8)<=4;renderer.setPixelRatio(Math.min(devicePixelRatio,lowEnd?1.25:1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
$('#stage').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0xe4edf8);scene.fog=new THREE.FogExp2(0xe4edf8,.6);
const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=1.1;
const camera=new THREE.PerspectiveCamera(38,1,.01,30);scene.add(camera);
const amb=new THREE.AmbientLight(0xeaf3ff,.5);scene.add(amb);
const key=new THREE.DirectionalLight(0xffffff,1.8);key.position.set(.6,1.4,.9);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.near=.1;key.shadow.camera.far=4;Object.assign(key.shadow.camera,{left:-.8,right:.8,top:.8,bottom:-.8});key.shadow.bias=-.0005;scene.add(key);
const rim=new THREE.DirectionalLight(0x38bdf8,1.1);rim.position.set(-.7,.6,-.8);scene.add(rim);

// floor
const fc=document.createElement('canvas');fc.width=fc.height=256;const f=fc.getContext('2d');f.fillStyle='#f5f8fc';f.fillRect(0,0,256,256);f.strokeStyle='#b6c6da';f.lineWidth=3;f.strokeRect(0,0,256,256);
const ft=new THREE.CanvasTexture(fc);ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(40,40);ft.colorSpace=THREE.SRGBColorSpace;ft.anisotropy=8;
const floor=new THREE.Mesh(new THREE.PlaneGeometry(10,10),new THREE.MeshStandardMaterial({map:ft,roughness:.4,metalness:.1}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;floor.renderOrder=-2;scene.add(floor);

// ---- supplied BOT-3000E model; preserve width/depth and reduce height by 30% ----
const tribometer=new THREE.Group();
const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');
const loader=new GLTFLoader();
const gltf=await loader.loadAsync(new URL('./RSI-BOT-3000E.glb',document.baseURI).href);
const botModel=gltf.scene;
const botRoot=botModel.getObjectByName('RSI_BOT_3000E')||botModel;
const BOT_SCALE=.0909,HEIGHT_REDUCTION=.195; // 15% taller than the current 70% height.
const originalBounds=new THREE.Box3().setFromObject(botModel);
// Keep the real wheel assemblies round and independently animated.
const wheelAssemblies=botRoot.children.filter(part=>part.children.length===31);
if(wheelAssemblies.length!==2)throw new Error('The BOT-3000E wheel assemblies could not be identified.');
const wheelRig=new THREE.Group();
wheelAssemblies.forEach(part=>{botRoot.remove(part);wheelRig.add(part)});
const wheelRawBounds=new THREE.Box3().setFromObject(wheelRig);
const bodyRawBounds=new THREE.Box3().setFromObject(botModel);
const carryHandle=botRoot.getObjectByName('CarryHandle');
const handleRawBounds=new THREE.Box3().setFromObject(carryHandle);
const handleRise=handleRawBounds.max.y-carryHandle.position.y;
const targetHeight=(originalBounds.max.y-wheelRawBounds.min.y)*(1-HEIGHT_REDUCTION);
const HEIGHT_SCALE=(targetHeight-handleRise)/(carryHandle.position.y-bodyRawBounds.min.y);
if(!(HEIGHT_SCALE>0&&HEIGHT_SCALE<1))throw new Error('Could not calculate the BOT-3000E height adjustment.');
// Preserve the height of attached components while their positions follow the shorter chassis.
const preservePartHeight=part=>{if(part)part.scale.y=1/HEIGHT_SCALE};
['BrushedAluminumTopPlate','ControlInterface','CarryHandle']
  .forEach(name=>preservePartHeight(botRoot.getObjectByName(name)));
botRoot.children.filter(part=>!part.name&&part.children.length===2&&part.position.y>1.5).forEach(preservePartHeight);
// Keep the vertical side decal's original lettering proportions.
const chassis=botRoot.getObjectByName('ChassisBody');
const sensorLabel=chassis?.children.find(part=>{
  if(!part.isMesh)return false;
  part.geometry.computeBoundingBox();
  const size=part.geometry.boundingBox.getSize(new THREE.Vector3());
  return size.x<.6&&size.y<.3&&size.z<.001;
});
if(sensorLabel)sensorLabel.scale.y=1/HEIGHT_SCALE;
botModel.scale.set(BOT_SCALE,BOT_SCALE*HEIGHT_SCALE,BOT_SCALE);
botModel.updateMatrixWorld(true);
const botBounds=new THREE.Box3().setFromObject(botModel);
botModel.position.y=-botBounds.min.y;
wheelRig.scale.setScalar(BOT_SCALE);
wheelRig.updateMatrixWorld(true);
const wheelBounds=new THREE.Box3().setFromObject(wheelRig);
wheelRig.position.y=-wheelBounds.min.y;
botModel.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
wheelRig.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
tribometer.add(botModel,wheelRig);

// Drive the model's named LCD screen with the same live demo readout.
const sk=document.createElement('canvas');sk.width=800;sk.height=480;
const g=sk.getContext('2d'),st=new THREE.CanvasTexture(sk);
st.colorSpace=THREE.SRGBColorSpace;st.anisotropy=8;st.flipY=true;
function updateScreenUI(v,status,run){
  const gr=g.createLinearGradient(0,0,0,480);gr.addColorStop(0,'#1e3a8a');gr.addColorStop(.5,'#254edb');gr.addColorStop(1,'#1d39a8');
  g.fillStyle=gr;g.fillRect(0,0,800,480);
  g.fillStyle='#0f172a';g.strokeStyle='#93c5fd';g.lineWidth=2;g.fillRect(260,16,280,34);g.strokeRect(260,16,280,34);
  g.fillStyle='#fff';g.font='bold 20px Arial,sans-serif';g.textAlign='center';g.fillText('DCOF SIMULATION',400,40);
  const keyB=(x,y,w,h,t,act)=>{g.fillStyle=act?'#f59e0b':'#0f172a';g.strokeStyle='#cbd5e1';g.lineWidth=2;g.fillRect(x,y,w,h);g.strokeRect(x,y,w,h);g.fillStyle=act?'#0f172a':'#fff';g.font='bold 18px Arial,sans-serif';g.fillText(t,x+w/2,y+h/2+6)};
  keyB(22,85,110,42,run?'Print':'DCOF');keyB(22,218,110,42,'SCOF');keyB(22,352,110,42,run?'Back':'Setup');
  keyB(668,85,110,42,run?'Graph':'Off');keyB(668,218,110,42,'Help');keyB(668,352,110,42,run?'DEMO':'RUN',run);
  g.fillStyle='#f8fafc';g.fillRect(205,105,390,260);g.strokeStyle='#94a3b8';g.lineWidth=3;g.strokeRect(205,105,390,260);
  g.fillStyle='#0f172a';g.font='bold 78px monospace';g.fillText(v.toFixed(2),400,225);
  g.fillStyle='#254edb';g.font='bold 26px Arial,sans-serif';g.fillText(status,400,285);
  g.fillStyle='#475569';g.font='16px monospace';g.fillText('ILLUSTRATIVE DATA - NO SENSOR CONNECTED',400,335);
  g.fillStyle='#e2e8f0';g.font='16px monospace';g.textAlign='left';g.fillText('Demo only',26,456);g.textAlign='right';g.fillText('Simulation',774,456);
  st.needsUpdate=true;
}
updateScreenUI(0,'READY',false);
const lcd=botModel.getObjectByName('LCDScreen');
if(!lcd?.isMesh)throw new Error('The BOT-3000E model does not contain an LCDScreen mesh.');
lcd.material=new THREE.MeshBasicMaterial({map:st,side:THREE.DoubleSide,toneMapped:false});
tribometer.rotation.order='YXZ';scene.add(tribometer);
// ---- abstract liquid glass (GPU-morphed), flowing opposite the text ----
let cheap=lowEnd;const stage3=new THREE.Group();camera.add(stage3);const V=THREE.Vector3;const prevP=new V(),fwd=new V(),dlt=new V(),wheelRadius=.32*BOT_SCALE;
let mx=0,my=0,tmx=0,tmy=0,pulse=0,pulseT=0,hov=0,lastMove=0,vel=0,psPrev=0,ema=.016,lastAdj=0,pr=renderer.getPixelRatio();
const GLSL=`uniform float uT;uniform float uAmp;uniform vec3 uMouse;uniform float uHover;uniform float uSeed;
float fld(vec3 p){p+=uSeed;return .5*(sin(p.x*2.1+uT*.7)*cos(p.y*1.8+uT*.5)+sin(p.z*2.4-uT*.6+p.x*1.2)*cos(p.y*2.6+uT*.4)+.6*sin(p.y*3.1+p.z*1.7+uT*.5));}
vec3 lq(vec3 p){float d=length(p-uMouse);float h=uHover*exp(-d*d*5.);return p*(1.+uAmp*fld(p)+.22*h);}`;
function liquid(c,att,ad,seed){const m=new THREE.MeshPhysicalMaterial({color:c,transmission:cheap?0:1,transparent:cheap,opacity:cheap?.6:1,thickness:.4,ior:1.45,roughness:.04,metalness:0,attenuationColor:new THREE.Color(att),attenuationDistance:ad,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.7});
m.onBeforeCompile=sh=>{sh.uniforms.uT={value:0};sh.uniforms.uAmp={value:.3};sh.uniforms.uMouse={value:new V()};sh.uniforms.uHover={value:0};sh.uniforms.uSeed={value:seed};m.userData.u=sh.uniforms;
sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\n'+GLSL).replace('#include <beginnormal_vertex>',`vec3 nn=normalize(normal);vec3 t1=normalize(cross(nn,abs(nn.y)>.9?vec3(1.,0.,0.):vec3(0.,1.,0.)));vec3 t2=cross(nn,t1);vec3 pa=lq(position),pb=lq(position+t1*.03),pc=lq(position+t2*.03);vec3 objectNormal=normalize(cross(pb-pa,pc-pa));
#ifdef USE_TANGENT
vec3 objectTangent=vec3(tangent.xyz);
#endif`).replace('#include <begin_vertex>','vec3 transformed=pa;')};return m}
const seg=lowEnd?[44,30]:[80,52];
const blobs=[{r:.23,m:liquid(0xdcecff,0x2f8cff,.45,0),a:0,rad:0,sp:0},{r:.15,m:liquid(0xbcd2ff,0x1740d6,.3,2.1),a:2.1,rad:.36,sp:.18},{r:.11,m:liquid(0xffffff,0x9fd0ff,.9,4.2),a:4.2,rad:.44,sp:-.22}].map(d=>{const b=new THREE.Mesh(new THREE.SphereGeometry(1,seg[0],seg[1]),d.m);b.userData=d;stage3.add(b);return b});

// ---- 3D logo: hero centrepiece that flies to the nav / dock logo on scroll ----
const NC=640,r2=new THREE.WebGLRenderer({alpha:true,antialias:true});r2.setPixelRatio(1);r2.setSize(NC,NC,false);r2.setClearColor(0,0);r2.toneMapping=THREE.NoToneMapping;
const c2=r2.domElement;c2.classList.add('ssi-logo-canvas');Object.assign(c2.style,{position:'fixed',left:'0',top:'0',width:NC+'px',height:NC+'px',zIndex:'100',pointerEvents:'none',display:'none',willChange:'transform',transformOrigin:'50% 50%'});document.body.appendChild(c2);
const lcam=new THREE.PerspectiveCamera(20,1,.1,10);lcam.position.set(0,0,1.25);const HC=NC*.287/.4408;
const lscene=new THREE.Scene();lscene.environment=new THREE.PMREMGenerator(r2).fromScene(new RoomEnvironment(),.04).texture;lscene.environmentIntensity=1.1;
lscene.add(new THREE.AmbientLight(0xeaf3ff,.6));const lk=new THREE.DirectionalLight(0xffffff,2);lk.position.set(.6,1.2,1);lscene.add(lk);
function parse(d,k,C){const t=d.match(/[MCLZ]|-?\d+/g),sh=new C(),P=(x,y)=>[(x-480)*k*.0006,-(y-457)*k*.0006];let i=0;
while(i<t.length){const c=t[i++];if(c==='M')sh.moveTo(...P(+t[i++],+t[i++]));else if(c==='L')sh.lineTo(...P(+t[i++],+t[i++]));else if(c==='C'){const a=P(+t[i++],+t[i++]),b=P(+t[i++],+t[i++]),e=P(+t[i++],+t[i++]);sh.bezierCurveTo(...a,...b,...e)}}return sh}
const SH='M273 291 C340 285 410 250 477 218 C540 250 610 275 681 291 L685 550 C682 600 665 615 640 628 L490 696 C470 695 420 672 380 656 C320 632 282 620 281 560 Z';
const SS='M552 292 C565 290 570 300 566 308 C560 315 540 320 520 328 C480 345 455 365 458 380 C462 395 500 410 520 420 C545 433 552 445 545 462 C530 510 470 565 385 620 C372 626 362 612 372 603 C440 545 500 500 510 455 C505 445 470 435 440 420 C420 408 414 392 418 380 C428 340 480 310 552 292 Z';
const fr=parse(SH,1,THREE.Shape);fr.holes.push(parse(SH,.94,THREE.Path));
const exl=sp=>{const g=new THREE.ExtrudeGeometry(sp,{depth:.016,bevelEnabled:true,bevelSize:.0012,bevelThickness:.0012,bevelSegments:3,curveSegments:32});g.translate(0,0,-.008);return g};
const lm=new THREE.MeshPhysicalMaterial({color:0x0b5ec0,emissive:0x003f7f,emissiveIntensity:.7,metalness:.35,roughness:.22,clearcoat:1,clearcoatRoughness:.1});
const lFrame=new THREE.Mesh(exl(fr),lm),lS=new THREE.Mesh(exl(parse(SS,1,THREE.Shape)),lm);
const logo=new THREE.Group();logo.add(lFrame,lS);const lg=new THREE.Group();lg.add(logo);lg.visible=false;lscene.add(lg);
let lfS=0,logoA=-1,linit=false,rNav=null,rDock=null;function cacheRects(){rNav=document.querySelector('.nav .brand svg').getBoundingClientRect();rDock=document.querySelector('.dk-logo svg').getBoundingClientRect()}addEventListener('resize',cacheRects);addEventListener('load',cacheRects);setTimeout(cacheRects,1300);cacheRects();

// ---- dark mode: the 3D scene eases between light and dark ----
const TH={bgL:new THREE.Color(0xe4edf8),bgD:new THREE.Color(0x0a1220),flL:new THREE.Color(0xf5f8fc),flD:new THREE.Color(0x17243d),lnL:new THREE.Color(0xb6c6da),lnD:new THREE.Color(0x3b5680),emL:new THREE.Color(0x003f7f),emD:new THREE.Color(0x7ab6f5)},tc=new THREE.Color();
const dl1=new THREE.DirectionalLight(0x38bdf8,0),dl2=new THREE.DirectionalLight(0x8b7bff,0);dl1.position.set(-.8,.5,.9);dl2.position.set(.9,.3,.6);scene.add(dl1,dl2);
let tm=root.dataset.theme==='dark'?1:0,tmT=tm,tmDrawn=-1;
addEventListener('themechange',()=>{tmT=root.dataset.theme==='dark'?1:0});
function applyTheme(k){scene.background.lerpColors(TH.bgL,TH.bgD,k);scene.fog.color.copy(scene.background);amb.intensity=.5-.15*k;key.intensity=1.8-.2*k;rim.intensity=1.1+1.3*k;dl1.intensity=1.5*k;dl2.intensity=1.1*k;scene.environmentIntensity=1.1-.15*k;renderer.toneMappingExposure=1.2-.05*k;
floor.material.emissive.set(0x0a1b38);floor.material.emissiveIntensity=.55*k;
blobs.forEach(b=>{const m=b.userData.m;m.envMapIntensity=1.7+.9*k;m.emissive.set(0x1c5fb5);m.emissiveIntensity=.3*k});
f.fillStyle=tc.lerpColors(TH.flL,TH.flD,k).getStyle();f.fillRect(0,0,256,256);f.strokeStyle=tc.lerpColors(TH.lnL,TH.lnD,k).getStyle();f.lineWidth=3;f.strokeRect(0,0,256,256);ft.needsUpdate=true;lm.emissive.lerpColors(TH.emL,TH.emD,k)}

// camera path: cam xyz, target xyz, text side, tribometer presence
const K=[[0,.3,.95,0,.3,0,1,0],[.55,.38,.75,0,.25,0,-1,0],[-.5,.32,.7,0,.25,0,1,0],[0,.17,.55,0,.07,0,-1,1],[-.4,.3,.65,0,.25,0,1,0],[.35,.4,.6,0,.25,0,-1,0],[0,.3,.95,0,.3,0,1,0]];
const E=q=>q*q*(3-2*q);
function sample(p){const n=K.length-1,x=Math.min(p*n,n-1e-6),i=Math.floor(x),u=E(x-i);return K[i].map((v,j)=>v+(K[i+1][j]-v)*u)}

// ripples on click
const rips=[],rg=new THREE.RingGeometry(.97,1,64),ray=new THREE.Raycaster(),pl=new THREE.Plane(new V(0,1,0),0),hit=new V();
addEventListener('pointerdown',e=>{pulseT=1;if(reduce)return;ray.setFromCamera(new THREE.Vector2(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),camera);if(!ray.ray.intersectPlane(pl,hit))return;
const m=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({color:0x38bdf8,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(hit.x,.002,hit.z);m.userData.t=0;scene.add(m);rips.push(m)});
addEventListener('pointermove',e=>{tmx=e.clientX/innerWidth-.5;tmy=e.clientY/innerHeight-.5;lastMove=performance.now()});
function size(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
size();addEventListener('resize',size);

// test run
const btn=$('#btn-test'),out=$('#dcof-display');let running=false,roomOn=false,tp=0,vis=0,insp=0,latCur=0,frozen=0,botX=0,botZ=0;const YAW0=Math.PI/2,scrW=new V(),cpI=new V(),cardEl=document.querySelector('#services .box');
btn.addEventListener('click',()=>{if(reduce){out.textContent='0.49';updateScreenUI(.49,'SIMULATED',false);btn.textContent='▶ Run simulated test again';return}if(running||vis<.5)return;running=true;tp=0;frozen=latCur;{const rr=cardEl.getBoundingClientRect();cardEl.style.setProperty('--rm',rr.left+rr.width/2>innerWidth/2?1:-1);cardEl.classList.add('room');roomOn=true}btn.disabled=true;btn.textContent='Testing simulated surface…'});
const secs=[...document.querySelectorAll('main>section')];let anc=[0,1,2,3,4,5,6];
function measure(){const wd=innerWidth>860,vh=innerHeight;anc=secs.map((el,i)=>{if(i===0)return 0;const b=el.querySelector('.box'),r=b.getBoundingClientRect(),top=r.top+scrollY;return wd?top+b.offsetHeight/2-vh/2:top-vh*.58});for(let i=1;i<anc.length;i++)anc[i]=Math.max(anc[i],anc[i-1]+40)}
function mapP(y){if(anc.length<2||y<=anc[0])return 0;const segments=anc.length-1;for(let i=0;i<segments;i++){if(y<anc[i+1])return Math.min(1,(i+(y-anc[i])/(anc[i+1]-anc[i]))/segments)}return 1}
measure();addEventListener('resize',measure);addEventListener('load',measure);new ResizeObserver(measure).observe($('main'));if(document.fonts)document.fonts.ready.then(measure);
let ps=0;const clk=new THREE.Clock(),tg=new V(),cp=new V();
function loop(){if(!reduce&&!document.hidden)requestAnimationFrame(loop);const dt=Math.min(clk.getDelta(),.05),t=reduce?0:clk.elapsedTime;insp=running?E(Math.min(1,tp/.16))*(1-E(Math.max(0,Math.min(1,(tp-.84)/.16)))):0;ema+=(dt-ema)*.05;tm+=(tmT-tm)*Math.min(1,dt*6);if(Math.abs(tmT-tm)<.003)tm=tmT;if(tm!==tmDrawn){applyTheme(tm);tmDrawn=tm}const nowT=performance.now();if(ema>.026&&nowT-lastAdj>1800){lastAdj=nowT;if(pr>1){pr=Math.max(1,pr-.25);renderer.setPixelRatio(pr);renderer.setSize(innerWidth,innerHeight)}else if(!cheap){cheap=true;blobs.forEach(b=>{const m=b.userData.m;m.transmission=0;m.transparent=true;m.opacity=.6;m.needsUpdate=true})}}
const p=mapP(scrollY);ps=reduce?p:ps+(p-ps)*Math.min(1,dt*4);
const s=sample(ps),w=innerWidth,h=innerHeight,asp=w/h,wide=w>860,zf=asp<.9?1+(.9-asp)*1.7:1;
tg.set(s[3],s[4],s[5]);cp.set(s[0],s[1],s[2]).sub(tg).multiplyScalar(zf).add(tg);const dd=Math.max(-1.2,Math.min(1.2,ps*6-3));latCur+=((running?frozen:dd*.6)-latCur)*Math.min(1,dt*10);botX=latCur;botZ=0;let iTx=0,iTy=0;
if(insp>0){const r=cardEl.getBoundingClientRect(),fx=Math.sin(YAW0),fz=Math.cos(YAW0);let D;
if(wide){const onR=r.left+r.width/2>w/2,a0=onR?0:r.right,b0=onR?r.left:w,fw=Math.max(240,b0-a0-24);iTx=-((a0+b0)/2-w/2);D=.274*h/fw}
else{const fh=Math.max(170,r.top-12);iTy=h/2-fh/2;D=Math.max(.274*h/w,.29*h/fh)}
scrW.set(botX+fx*.04,.155,botZ+fz*.04);cpI.set(scrW.x+.6*D*fx,.155+.8*D,scrW.z+.6*D*fz);cp.lerp(cpI,insp);tg.lerp(scrW,insp)}camera.position.copy(cp);camera.lookAt(tg);
const vx=(wide?-w*.17*s[6]:0)*(1-insp)+iTx*insp,vy=(wide?0:h*.22)*(1-insp)+iTy*insp;camera.setViewOffset(w,h,vx,vy,w,h);camera.updateProjectionMatrix();
vis=s[7];floor.material.roughness=.4-.25*vis;ft.offset.y=ps*2;tribometer.visible=vis>.005||insp>.01;renderer.shadowMap.needsUpdate=tribometer.visible;
if(running){tp+=dt*.17;const k=Math.min(tp,1),v=.45+Math.sin(k*Math.PI*5)*.025+k*.04;if(k>.84&&roomOn){cardEl.classList.remove('room');roomOn=false}out.textContent=v.toFixed(2);updateScreenUI(v,k<1?'RUNNING':'COMPLETE',k<1);if(k>=1){running=false;btn.disabled=false;btn.textContent='▶ Run simulated test again'}}
else if(vis<.02&&out.textContent!=='0.00'){out.textContent='0.00';updateScreenUI(0,'READY',false);btn.textContent='▶ Run simulated test'}
camera.updateMatrixWorld();
tribometer.position.set(botX,0,botZ);tribometer.rotation.set(0,YAW0,0);
fwd.set(1,0,0);const dist=dlt.copy(tribometer.position).sub(prevP).dot(fwd)+(running?dt*insp*.9:0);prevP.copy(tribometer.position);
wheelAssemblies.forEach(w=>w.rotation.x+=dist/wheelRadius);
const hh=Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*.95,hw=hh*asp,offX=wide?.34*s[6]:0,offY=wide?0:.44;
pulseT*=Math.max(0,1-1.4*dt);pulse+=(pulseT-pulse)*Math.min(1,dt*4);mx+=(tmx-mx)*Math.min(1,dt*6);my+=(tmy-my)*Math.min(1,dt*6);
hov+=((nowT-lastMove<1800?1:0)-hov)*Math.min(1,dt*2.5);vel+=(Math.abs(ps-psPrev)/Math.max(dt,.001)-vel)*Math.min(1,dt*5);psPrev=ps;
const sc0=(wide?.85+.25*Math.min(1,(w-860)/900):.62)*(1-.5*vis-.3*insp),cxn=((wide?.56*s[6]:0)-offX)*hw,cyn=vis*.12,pX=(mx*2-offX)*hw,pY=(-my*2-offY)*hh;
blobs.forEach((b,i)=>{const d=b.userData,an=d.a+t*d.sp+ps*(4+i*1.5),k=sc0*(1+pulse*.08);b.position.set(cxn+Math.cos(an)*d.rad*k,cyn+Math.sin(an)*d.rad*.85*k+Math.sin(t*.7+i*2)*.02,-.95);b.scale.setScalar(d.r*k);
const u=d.m.userData.u;if(u){u.uT.value=t+ps*3;u.uAmp.value=.2+Math.min(.4,vel*1.5)+pulse*.2;u.uHover.value=hov;u.uMouse.value.set((pX-b.position.x)/(d.r*k),(pY-b.position.y)/(d.r*k),.9)}});
{const lfT=scrollY>6?1:0;if(!linit||reduce){lfS=lfT;linit=true}
lfS+=Math.sign(lfT-lfS)*Math.min(Math.abs(lfT-lfS),dt/.95);const lf=E(lfS),docked=lfS>=1;lg.visible=!docked;
if(!docked){const r=w<=980?rDock:rNav;
if(r&&r.width>0){const kpx=h/(2*hh),H0=1.2*sc0*.287*kpx,He=r.height*.964,
x0=((cxn/hw-2*vx/w)+1)/2*w,y0=(1-(cyn/hh+2*vy/h))/2*h+Math.sin(t*.9)*h*.012,x1=r.left+r.width/2,y1=r.top+r.height/2,
H=(H0+(He-H0)*Math.pow(lf,.8))*(1+pulse*.05),x=x0+(x1-x0)*lf,y=y0+(y1-y0)*lf-Math.sin(lf*Math.PI)*h*.06;
c2.style.transform='translate('+(x-NC/2).toFixed(1)+'px,'+(y-NC/2).toFixed(1)+'px) scale('+(H/HC).toFixed(4)+')';
const m=E(Math.max(0,Math.min(1,(lf-.75)/.25)));lm.color.set(0x0b5ec0).multiplyScalar(1-m);lm.emissiveIntensity=.7+.3*m;lm.metalness=.35*(1-m);lm.roughness=.22+.78*m;lm.clearcoat=1-m;lm.specularIntensity=1-m;lm.envMapIntensity=1-m;
logo.rotation.y=lf*Math.PI*2+(1-lf)*(Math.sin(t*.6)*.35+mx*.6);logo.rotation.x=(1-lf)*my*.3;lS.position.z=.035*(1-lf)}else lg.visible=false}}
for(let i=rips.length-1;i>=0;i--){const m=rips[i];m.userData.t+=dt/1.1;const u=m.userData.t;m.scale.setScalar(.02+u*.55);m.material.opacity=.9*(1-u);if(u>=1){scene.remove(m);m.material.dispose();rips.splice(i,1)}}
renderer.render(scene,camera);if(lg.visible){c2.style.display='block';r2.render(lscene,lcam)}else if(c2.style.display!=='none')c2.style.display='none'};
requestAnimationFrame(loop);motionPreference.addEventListener('change',e=>{reduce=e.matches;if(reduce&&running){running=false;roomOn=false;cardEl.classList.remove('room');out.textContent='0.49';updateScreenUI(.49,'SIMULATED',false);btn.disabled=false;btn.textContent='▶ Run simulated test again'}if(!reduce&&!document.hidden)requestAnimationFrame(loop)});document.addEventListener('visibilitychange',()=>{if(!reduce&&!document.hidden)requestAnimationFrame(loop)});
}catch(err){console.error(err);$('#stage').remove();const fallbackBtn=$('#btn-test');fallbackBtn.addEventListener('click',()=>{$('#dcof-display').textContent='0.49';fallbackBtn.textContent='▶ Run simulated test again'})}

})();
