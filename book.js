{
const W=580,H=820;
const blank=()=>({sec:'blank',html:`<div class="pg" style="justify-content:flex-end"><p class="hand" style="font-size:24px;color:#c9bca0">memo</p></div>`});
/* 장 시작(구분 페이지, 3D, About)은 왼쪽 페이지(홀수)에 오도록 빈 페이지로 맞춤 */
const pages=[];
PAGES.forEach((p,i)=>{
  const startsLeft=p.divider||(p.sec!==(PAGES[i-1]||{}).sec&&['model','about'].includes(p.sec));
  if(startsLeft&&pages.length%2===0)pages.push(blank());
  if(p.sec==='end'&&pages.length%2===0)pages.push(blank());
  pages.push(p);
});
const N=pages.length, LEAVES=N/2;
const SECS=[['index','목차','t-index'],['orbit','ORBIT','t-orbit'],['coex','공존의 풍경화','t-coex'],['model','3D 모델','t-model'],['about','About','t-about']];
const secStart=s=>{const i=pages.findIndex(p=>p.sec===s);return pages[i].divider||s==='model'||s==='about'?i:i;};
const label=i=>i===0||pages[i].sec==='end'?'':String(i);

const book=document.getElementById('book'),scaler=document.getElementById('scaler'),single=document.getElementById('single');
let mode='',f=0,cur=0;

/* 목차 */
const tocHTML=()=>{let out='',last='';pages.forEach((p,i)=>{
  if(p.sec!==last&&['orbit','coex','model','about'].includes(p.sec)){last=p.sec;const t=SECS.find(s=>s[0]===p.sec)[1];out+=`<li class="ch"><span class="swatch ${'t-'+p.sec}" style="width:12px;height:12px"></span><button data-go="${secStart(p.sec)}">${p.sec==='orbit'?'01 ORBIT':p.sec==='coex'?'02 LANDSCAPE OF COEXISTENCE':p.sec==='model'?'03 3D MODEL':'04 ABOUT'}</button><span class="dots"></span><span class="pn">${secStart(p.sec)}</span></li>`;}
  if(p.toc&&!['model','about'].includes(p.sec))out+=`<li style="padding-left:22px"><button data-go="${i}">${p.toc}</button><span class="dots"></span><span class="pn">${i}</span></li>`;
});return out;};
const fill=el=>{const t=el.querySelector('#toc');if(t)t.innerHTML=tocHTML();};

/* 탭 */
const tabs=document.getElementById('tabs'),mtabs=document.getElementById('mtabs');
const tabHTML=SECS.map(s=>`<button class="tab ${s[2]}" data-sec="${s[0]}">${s[1]}</button>`).join('');
tabs.innerHTML=tabHTML;mtabs.innerHTML=tabHTML;

/* 펼침(2쪽) 모드 */
function buildSpread(){
  book.innerHTML='<div class="rings">'+'<i></i>'.repeat(16)+'</div>';
  for(let k=0;k<LEAVES;k++){
    const a=pages[2*k],b=pages[2*k+1];
    const leaf=document.createElement('div');leaf.className='leaf';leaf.dataset.k=k;
    leaf.innerHTML=`<div class="face front ${a.sec==='cover'?'cover':''}" data-i="${2*k}">${a.html}</div><div class="face back" data-i="${2*k+1}">${b.html}</div>`;
    book.appendChild(leaf);
  }
  book.querySelectorAll('.face').forEach(fc=>{const pn=fc.querySelector('.pnum');if(pn)pn.textContent=label(+fc.dataset.i);fill(fc);});
  book.appendChild(tabs);
  setLeaves(false);
}
function setLeaves(anim=true){
  const ls=[...book.querySelectorAll('.leaf')];
  const chg=ls.filter((l,k)=>(k<f)!==l.classList.contains('flipped'));
  const fwd=chg.length&&+chg[0].dataset.k<f;
  if(!fwd)chg.reverse();
  ls.forEach((l,k)=>{if(!chg.includes(l)||!anim){l.classList.toggle('flipped',k<f);l.style.zIndex=k<f?k:LEAVES-k;}});
  if(anim)chg.forEach((l,n)=>{const k=+l.dataset.k;l.style.zIndex=2000+n;
    setTimeout(()=>{l.classList.toggle('flipped',k<f);setTimeout(()=>{l.style.zIndex=l.classList.contains('flipped')?k:LEAVES-k;},850);},n*70);});
  book.classList.toggle('closed',f===0);book.classList.toggle('ended',f===LEAVES);
  cur=f===0?0:2*f-1;after();
}
/* 한 쪽 모드 */
function buildSingle(){showSingle(false);}
function showSingle(anim=true){
  const p=pages[cur];single.className='single'+(p.sec==='cover'?' cover':'');
  single.innerHTML=`<div class="face front" data-i="${cur}">${p.html}</div>`;
  const pn=single.querySelector('.pnum');if(pn)pn.textContent=label(cur);fill(single);
  if(anim){void single.offsetWidth;single.classList.add('turn');}
  after();
}
function go(i){
  i=Math.max(0,Math.min(N-1,i));
  if(mode==='spread'){f=Math.min(LEAVES,Math.ceil(i/2));if(i===N-1)f=LEAVES;setLeaves(true);}
  else{if(i===cur)return;cur=i;showSingle(true);}
}
const next=()=>mode==='spread'?(f<LEAVES&&(f++,setLeaves(true))):go(cur+1);
const prev=()=>mode==='spread'?(f>0&&(f--,setLeaves(true))):go(cur-1);

function visible(){return mode==='spread'?[2*f-1,2*f].filter(i=>i>=0&&i<N):[cur];}
function after(){
  const vis=visible(),secs=vis.map(i=>pages[i].sec);
  const active=secs.find(s=>SECS.some(x=>x[0]===s))||(secs.includes('cover')?'':'');
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',secs.includes(t.dataset.sec)));
  document.getElementById('pno').textContent=vis.map(label).filter(Boolean).join(' – ')||(cur===0||f===0?'cover':'end');
  const s=SECS.find(x=>secs.includes(x[0]));
  try{const h=s?'#'+s[0]:'';if(location.hash!==h)history.replaceState(null,'',h||location.pathname);}catch(e){}
  const el=document.getElementById('viewer');
  if(el&&vis.some(i=>pages[i].sec==='model'))setTimeout(()=>window.Viewer&&Viewer.attach(el,document.getElementById('m-ctrl')),mode==='spread'?500:50);
  else window.Viewer&&Viewer.pause();
}

/* 크기 맞춤 */
function layout(){
  const narrow=innerWidth<=820, m=narrow?'single':'spread';
  if(m!==mode){const keep=mode==='spread'?cur:mode==='single'?cur:0;mode=m;
    if(m==='spread'){book.style.display='';single.style.display='none';f=Math.ceil(keep/2);buildSpread();}
    else{book.style.display='none';single.style.display='';cur=keep;buildSingle();}}
  const st=document.getElementById('stage').getBoundingClientRect();
  let s,w,h;
  if(mode==='spread'){w=W*2+60;h=H;s=Math.min((st.width-30)/w,(st.height-24)/h);book.style.transform=`scale(${s})`;scaler.style.width=(w*s)+'px';scaler.style.height=(h*s)+'px';}
  else{s=Math.min((st.width-16)/W,(st.height-12)/H);single.style.transform=`scale(${s})`;scaler.style.width=(W*s)+'px';scaler.style.height=(H*s)+'px';}
}
addEventListener('resize',layout);

/* 입력 */
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){go(+g.dataset.go);return;}
  const t=e.target.closest('.tab');if(t){go(secStart(t.dataset.sec));return;}
  const fg=e.target.closest('.fig');if(fg){openLB(fg.dataset.full,fg.querySelector('img').alt);return;}
  if(e.target.closest('button,a,input,.noflip,.lb,.bar'))return;
  const fc=e.target.closest('.face');if(!fc)return;
  if(mode==='single'){const r=fc.getBoundingClientRect();(e.clientX-r.left<r.width*0.3?prev:next)();}
  else fc.classList.contains('front')?next():prev();
});
addEventListener('keydown',e=>{if(lb.classList.contains('on')){if(e.key==='Escape')closeLB();return;}
  if(e.target.closest('input'))return;if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev();});
let tx=null;document.addEventListener('touchstart',e=>{if(e.target.closest('.noflip'))return;tx=e.touches[0].clientX;},{passive:true});
document.addEventListener('touchend',e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>50)(d<0?next:prev)();},{passive:true});
document.getElementById('btn-prev').onclick=prev;document.getElementById('btn-next').onclick=next;

/* 라이트박스 */
const lb=document.getElementById('lb'),lbi=lb.querySelector('img');
function openLB(src,alt){lbi.src=src;lbi.alt=alt||'';lb.classList.add('on');lb.querySelector('button').focus();}
function closeLB(){lb.classList.remove('on');lbi.src='';}
lb.addEventListener('click',closeLB);

/* 시작: #orbit 같은 주소로 바로 열기 */
const h0=location.hash.slice(1);
layout();
if(SECS.some(s=>s[0]===h0))setTimeout(()=>go(secStart(h0)),300);
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(SECS.some(s=>s[0]===h)&&!visible().some(i=>pages[i].sec===h))go(secStart(h));});
}
