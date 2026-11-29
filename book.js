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
const N=pages.length;
const SECS=[['index','목차','t-index'],['orbit','ORBIT','t-orbit'],['coex','공존의 풍경화','t-coex'],['model','3D 모델','t-model'],['about','About','t-about']];
const secStart=s=>pages.findIndex(p=>p.sec===s);
const label=i=>i===0||pages[i].sec==='end'?'':String(i);

/* 목차 */
const tocHTML=()=>{let out='',last='';pages.forEach((p,i)=>{
  if(p.sec!==last&&['orbit','coex','model','about'].includes(p.sec)){last=p.sec;out+=`<li class="ch"><span class="swatch t-${p.sec}" style="width:12px;height:12px"></span><button data-go="${secStart(p.sec)}">${{orbit:'01 ORBIT',coex:'02 LANDSCAPE OF COEXISTENCE',model:'03 3D MODEL',about:'04 ABOUT'}[p.sec]}</button><span class="dots"></span><span class="pn">${secStart(p.sec)}</span></li>`;}
  if(p.toc&&!['model','about'].includes(p.sec))out+=`<li style="padding-left:22px"><button data-go="${i}">${p.toc}</button><span class="dots"></span><span class="pn">${i}</span></li>`;
});return out;};

/* 페이지 만들기 */
const book=document.getElementById('book'),stage=document.getElementById('stage');
pages.forEach((p,i)=>{
  const d=document.createElement('div');d.className='page '+(i%2?'L':'R');d.dataset.i=i;
  if(p.hard)d.dataset.density='hard';
  d.innerHTML=p.html;const pn=d.querySelector('.pnum');if(pn)pn.textContent=label(i);
  const t=d.querySelector('#toc');if(t)t.innerHTML=tocHTML();
  book.appendChild(d);
});
/* 사진·3D 조작이 책장 넘기기로 잡히지 않게 */
book.querySelectorAll('.fig,.viewer,input').forEach(el=>['mousedown','touchstart'].forEach(ev=>el.addEventListener(ev,e=>e.stopPropagation(),{passive:true})));

const pf=new St.PageFlip(book,{width:W,height:H,size:'stretch',minWidth:330,maxWidth:2000,minHeight:280,maxHeight:2800,
  showCover:true,usePortrait:true,autoSize:true,maxShadowOpacity:0.45,flippingTime:850,mobileScrollSupport:false,drawShadow:true,showPageCorners:true});
pf.loadFromHTML(book.querySelectorAll('.page'));

/* 탭 · 스프링 */
const tabs=document.getElementById('tabs'),mtabs=document.getElementById('mtabs');
const tabHTML=SECS.map(s=>`<button class="tab ${s[2]}" data-sec="${s[0]}">${s[1]}</button>`).join('');
tabs.innerHTML=tabHTML;mtabs.innerHTML=tabHTML;
const rings=document.createElement('div');rings.className='rings';rings.innerHTML='<i></i>'.repeat(16);stage.appendChild(rings);

function place(){
  const b=pf.getBoundsRect(),br=book.getBoundingClientRect(),sr=stage.getBoundingClientRect();
  if(!b)return;
  book.style.setProperty('--ps',b.pageWidth/W);
  const left=br.left-sr.left+b.left,top=br.top-sr.top+b.top;
  tabs.style.left=(left+b.width-14)+'px';tabs.style.top=(top+b.height*0.09)+'px';
  tabs.style.setProperty('--tw',Math.max(40,Math.min(50,b.pageWidth*0.09))+'px');
  rings.style.left=(left+b.width/2-14)+'px';rings.style.top=(top+b.height*0.04)+'px';rings.style.height=(b.height*0.92)+'px';
  after();
}
function visible(){const i=pf.getCurrentPageIndex();if(pf.getOrientation()==='portrait')return[i];if(i===0)return[0];if(i>=N-1)return[N-1];return i%2?[i,i+1]:[i-1,i];}
function after(){
  const vis=visible(),secs=vis.map(i=>pages[i].sec);
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',secs.includes(t.dataset.sec)));
  document.getElementById('pno').textContent=vis.map(label).filter(Boolean).join(' – ')||(vis[0]===0?'cover':'end');
  rings.classList.toggle('on',pf.getOrientation()==='landscape'&&vis.length===2);
  const s=SECS.find(x=>secs.includes(x[0]));
  try{const h=s?'#'+s[0]:'';if(location.hash!==h)history.replaceState(null,'',h||location.pathname);}catch(e){}
  const el=document.getElementById('viewer');
  if(el&&vis.some(i=>pages[i].sec==='model'))setTimeout(()=>window.Viewer&&Viewer.attach(el,document.getElementById('m-ctrl')),300);
  else window.Viewer&&Viewer.pause();
}
pf.on('flip',after);pf.on('changeOrientation',()=>setTimeout(place,50));pf.on('init',()=>setTimeout(place,30));
addEventListener('resize',()=>setTimeout(place,80));
new ResizeObserver(()=>place()).observe(book);

/* 이동: 여러 장 건너뛰면 바로 그 근처로 간 다음 한 장 넘김 */
function go(i){i=Math.max(0,Math.min(N-1,i));const cur=visible();if(cur.includes(i))return;
  const fwd=i>cur[0];const near=fwd?Math.max(0,i-2):Math.min(N-1,i+2);
  if(Math.abs(i-cur[0])>3)pf.turnToPage(near);
  setTimeout(()=>pf.flip(i,'top'),40);}
const next=()=>pf.flipNext('top'),prev=()=>pf.flipPrev('top');

document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){go(+g.dataset.go);return;}
  const t=e.target.closest('.tab');if(t){go(secStart(t.dataset.sec));return;}
  const fg=e.target.closest('.fig');if(fg){openLB(fg.dataset.full,fg.querySelector('img').alt);}
});
addEventListener('keydown',e=>{if(lb.classList.contains('on')){if(e.key==='Escape')closeLB();return;}
  if(e.target.closest('input'))return;if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev();});
document.getElementById('btn-prev').onclick=prev;document.getElementById('btn-next').onclick=next;

/* 라이트박스 */
const lb=document.getElementById('lb'),lbi=lb.querySelector('img');
function openLB(src,alt){lbi.src=src;lbi.alt=alt||'';lb.classList.add('on');lb.querySelector('button').focus();}
function closeLB(){lb.classList.remove('on');lbi.src='';}
lb.addEventListener('click',closeLB);

/* 주소(#orbit 등)로 바로 열기 */
const h0=location.hash.slice(1);
if(SECS.some(s=>s[0]===h0))setTimeout(()=>{pf.turnToPage(secStart(h0));after();},120);
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(SECS.some(s=>s[0]===h)&&!visible().some(i=>pages[i].sec===h))go(secStart(h));});
}
