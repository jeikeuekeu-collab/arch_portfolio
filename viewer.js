{
const MODELS={
  orbit:{file:'models/orbit.glb',title:'ORBIT',desc:'[CORE]로 모으고, [LOOP]로 순환하며, [NEXUS]로 연결한다. 서로 다른 속도의 삶이 부딪히지 않고 공존하는 우주적 질서를 통해, 타인은 비로소 가족이 된다.',
    facts:[['SITE AREA','286.30 ㎡'],['G.F.A','225.28 ㎡'],['MATERIAL','Red Brick']],
    cuts:[['전체',null],['2층 실내',6.0],['1층 실내',3.0]],range:[0.5,6.5]},
  coex:{file:'models/coexistence.glb',title:'각자의 공간, 하나의 지붕',desc:'네 세대가 같은 나무를 바라보는 소규모 복합문화시설',
    facts:[['SITE AREA','1,448 ㎡'],['G.F.A','2,387 ㎡'],['SCALE','지하 1층 · 지상 4층']],
    cuts:[['전체',null],['3F 실내',11.2],['2F 실내',7.6],['1F 실내',4.0],['B1 실내',-0.5]],range:[-4.4,25.3]}
};
let R,scene,cam,ctl,plane,loader,cache={},curKey='orbit',obj=null,running=false,host=null,ctrl=null,home=null;
function init(){
  R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio));
  R.outputEncoding=THREE.sRGBEncoding;R.localClippingEnabled=true;R.shadowMap.enabled=true;
  scene=new THREE.Scene();scene.background=new THREE.Color(0xefede6);
  cam=new THREE.PerspectiveCamera(35,1,0.1,800);
  scene.add(new THREE.HemisphereLight(0xffffff,0xb8b0a0,0.75));
  const d=new THREE.DirectionalLight(0xffffff,0.85);d.position.set(30,60,40);scene.add(d);
  plane=new THREE.Plane(new THREE.Vector3(0,-1,0),1e4);
  ctl=new THREE.OrbitControls(cam,R.domElement);ctl.enableDamping=true;ctl.autoRotate=true;ctl.autoRotateSpeed=0.8;
  loader=new THREE.GLTFLoader();const dr=new THREE.DRACOLoader();dr.setDecoderPath('lib/draco/');dr.setDecoderConfig({type:'js'});loader.setDRACOLoader(dr);
}
function size(){if(!host)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();}
function frame(o){const b=new THREE.Box3().setFromObject(o),c=b.getCenter(new THREE.Vector3()),s=b.getSize(new THREE.Vector3());const k=Math.max(s.x,s.y,s.z);
  const vf=cam.fov*Math.PI/180,hf=2*Math.atan(Math.tan(vf/2)*(cam.aspect||1)),dist=k*0.62/Math.tan(Math.min(vf,hf)/2),dir=new THREE.Vector3(1,0.8,1).normalize();home={t:c.clone(),p:c.clone().add(dir.multiplyScalar(dist))};ctl.target.copy(home.t);cam.position.copy(home.p);cam.near=k/200;cam.far=k*20;cam.updateProjectionMatrix();}
function msg(t){const m=host&&host.querySelector('.msg');if(m){m.textContent=t||'';m.style.display=t?'':'none';}}
function show(key){
  curKey=key;const M=MODELS[key];renderCtrl();
  if(obj)scene.remove(obj);obj=null;setCut(null);
  const use=g=>{obj=g;scene.add(obj);frame(obj);msg('');};
  if(cache[key])return use(cache[key]);
  msg('모델 불러오는 중…');
  const ok=g=>{const o=g.scene;o.traverse(n=>{if(n.isMesh){const ms=Array.isArray(n.material)?n.material:[n.material];ms.forEach(m=>m.clippingPlanes=[plane]);}});cache[key]=o;if(curKey===key)use(o);};
  const fail=()=>msg('모델을 불러오지 못했어요.');
  /* .glb 파일을 먼저 읽고, 안 되면 같은 이름의 .glb.js(미리보기용)로 읽음 */
  const fromJs=()=>{const s=document.createElement('script');s.src=M.file+'.js';s.onerror=fail;s.onload=()=>{const b=atob(window.__GLB[M.file]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);loader.parse(u.buffer,'',ok,fail);};document.head.appendChild(s);};
  if(window.__GLB&&window.__GLB[M.file])return fromJs();
  loader.load(M.file,ok,undefined,fromJs);
}
function setCut(h){plane.constant=h==null?1e4:h;if(!ctrl)return;
  ctrl.querySelectorAll('#m-cuts button').forEach(b=>b.classList.toggle('on',(b.dataset.h===''?null:+b.dataset.h)===h));
  const r=ctrl.querySelector('#m-range'),M=MODELS[curKey];if(r){r.value=h==null?M.range[1]:h;}
  const hv=ctrl.querySelector('#m-hv');if(hv)hv.textContent=h==null?'자르지 않음':`자르는 높이 ${(+h).toFixed(1)} m`;}
function renderCtrl(){
  if(!ctrl)return;const M=MODELS[curKey],q=s=>ctrl.querySelector(s);
  ctrl.querySelectorAll('#m-pick button').forEach(b=>b.classList.toggle('on',b.dataset.m===curKey));
  q('#m-title').textContent=M.title;q('#m-desc').textContent=M.desc;
  q('#m-facts').innerHTML=M.facts.map(f=>`<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join('');
  q('#m-cuts').innerHTML=M.cuts.map(c=>`<button data-h="${c[1]==null?'':c[1]}">${c[0]}</button>`).join('');
  const r=q('#m-range');r.min=M.range[0];r.max=M.range[1];
  q('#m-rot').classList.toggle('on',ctl.autoRotate);
}
function bind(){
  ctrl.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.m&&b.dataset.m!==curKey)show(b.dataset.m);
    else if('h' in b.dataset)setCut(b.dataset.h===''?null:+b.dataset.h);
    else if(b.id==='m-rot'){ctl.autoRotate=!ctl.autoRotate;b.classList.toggle('on',ctl.autoRotate);}
    else if(b.id==='m-reset'&&home){ctl.target.copy(home.t);cam.position.copy(home.p);setCut(null);}};
  ctrl.querySelector('#m-range').oninput=e=>setCut(+e.target.value);
}
function loop(){if(!running)return;requestAnimationFrame(loop);ctl.update();R.render(scene,cam);}
window.Viewer={
  attach(el,c){if(!window.THREE)return;if(!R)init();
    if(host!==el){host=el;el.appendChild(R.domElement);}
    if(ctrl!==c){ctrl=c;bind();renderCtrl();}
    size();if(!running){running=true;loop();}
    if(!obj&&!cache[curKey])show(curKey);else if(!obj)show(curKey);else setCut(plane.constant>=1e4?null:plane.constant);
  },
  pause(){running=false;}
};
addEventListener('resize',()=>running&&size());
}
