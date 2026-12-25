'use strict';
// Movimiento: lo que se va sale, lo nuevo entra escalonado, los números cuentan y las gráficas se dibujan
const Motion=(()=>{
  const RM=matchMedia('(prefers-reduced-motion:reduce)'),OUT='cubic-bezier(.2,.85,.25,1)',POP='cubic-bezier(.3,1.7,.45,1)',$$=(s,r)=>[...r.querySelectorAll(s)];
  const BARS='.bar1>i,.mac>i>i,.wz .bar>i',NUMS='.mini2 b,.stats b,.big,.gauge b,.kc em,.agua em';
  let last=null,at=0,tapped='',tapAt=0,snap=null,io=null;
  const an=(e,k,o)=>{if(!e||RM.matches||!e.animate)return null;try{return e.animate(k,{easing:OUT,fill:'backwards',...o})}catch{return null}};
  const num=e=>{const n=e.firstChild,m=n?.nodeType===3&&n.data.match(/^\s*([\d.]+)(?:,(\d+))?(?=\s*$)/);return m?{n,v:+(m[1].replace(/\./g,'')+'.'+(m[2]||0)),d:m[2]?m[2].length:0,t:n.data}:null};
  function count(e,from){const q=num(e);if(!q||q.v===from||RM.matches)return;const a=from??(q.d?q.v*.94:0),t0=performance.now(),f=new Intl.NumberFormat('es-ES',{minimumFractionDigits:q.d,maximumFractionDigits:q.d});const step=t=>{if(!q.n.isConnected)return;const u=Math.min(1,Math.max(0,(t-t0)/650)),v=a+(q.v-a)*(1-(1-u)**3);q.n.data=u<1?f.format(q.d?v:Math.round(v)):q.t;if(u<1)requestAnimationFrame(step)};q.n.data=f.format(q.d?a:Math.round(a));requestAnimationFrame(step)}
  // Pone en marcha una animación cuando su gráfica entra en pantalla
  function seen(e,list){list=list.filter(Boolean);if(!list.length)return;list.forEach(a=>a.pause());e._go=()=>list.forEach(a=>a.play());io.observe(e)}
  function line(c,now){const p=c.querySelector('path[stroke-width="2.5"]');if(!p)return;const L=p.getTotalLength(),a=[an(p,[{strokeDasharray:L+' '+L,strokeDashoffset:L},{strokeDasharray:L+' '+L,strokeDashoffset:0}],{duration:900}),an(c.querySelector('path[opacity]'),[{opacity:0},{opacity:.12}],{duration:500,delay:500}),an(c.querySelector('.cp'),[{opacity:0},{opacity:1}],{duration:260,delay:760})];if(!now)seen(c,a)}
  function pill(root){$$('.seg',root).forEach(s=>{const i=[...s.children].findIndex(b=>b.classList.contains('on'));s.style.setProperty('--c',s.children.length);s.style.setProperty('--n',Math.max(0,i));s.dataset.n=i})}
  const slide=(s,from)=>{const n=+s.dataset.n;if(from>=0&&n>=0&&from!==n)an(s,[{transform:`translateX(${from*100}%)`},{transform:`translateX(${n*100}%)`}],{duration:420,pseudoElement:'::before'})};
  const segs=r=>$$('.seg',r).map(s=>+s.dataset.n);

  // Antes de redibujar: guarda cómo estaba y aparta la pantalla vieja si cambia
  function before(main,v){
    const same=last&&last.k===v.k,tab=last&&last.tab===v.tab;
    snap={same,tab,bars:tab?$$(BARS,main).map(e=>e.style.width):[],nums:same?$$(NUMS,main).map(e=>num(e)?.v):[],segs:tab?segs(main):[],ok:$$('.sets .ok',main).length,vas:$$('.vas .on',main).length,ch:$$('.ch',main).map(e=>e.dataset.ch),fig:same?main.querySelector('canvas.fig'):null};
    document.querySelectorAll('main.ghost').forEach(g=>same||g.remove());
    if(same||!last||RM.matches||!main.firstChild)return;
    const g=document.createElement('main'),y=main.scrollTop,sc=$$('.msgs,.chips,.strip',main).map(e=>[e,e.scrollLeft,e.scrollTop]);
    $$('canvas.fig',main).forEach(c=>c.style.height=c.offsetHeight+'px');
    g.className=main.className+' ghost';g.inert=true;g.setAttribute('aria-hidden','true');g.append(...main.childNodes);main.after(g);g.scrollTop=y;sc.forEach(([e,l,t])=>{e.scrollLeft=l;e.scrollTop=t});
    const d=Math.sign(v.o-last.o)||1,a=an(g,[{opacity:1,transform:'none'},{opacity:0,transform:tab?'none':v.push||last.push?`scale(${v.push?.96:1.03})`:`translateX(${-d*22}px)`}],{duration:tab?110:140,easing:'ease-in',fill:'both'}),end=()=>g.remove();
    if(a){a.onfinish=end;setTimeout(end,400)}else end();
  }
  function enter(main,v,from,tab,skip){
    const box=main.querySelector('.col,.home,.msgs,.wz')||main,d=Math.sign(v.o-from.o)||1;let kids=[...box.children];
    if(tab){const s=kids.findIndex(e=>e.matches('.seg'));kids=kids.slice(s>=0?s+1:box.matches('.wz')?1:0)}
    kids=kids.flatMap(e=>e.matches('.cards,.tools,.duo2')?[...e.children]:[e]).slice(0,11);
    const push=!tab&&(v.push||from.push),k=push?`translateY(${v.push?30:-14}px)`:`translateX(${d*(tab?36:30)}px)`;
    kids.forEach((e,i)=>{const a=an(e,[{opacity:0,transform:k},{opacity:1,transform:'none'}],{duration:440,delay:(push?110:60)+i*30});if(a&&skip)a.currentTime=skip});
  }
  // Después de redibujar
  function after(main,v){
    const from=last||{k:'',tab:'',o:-1},s=snap||{},now=performance.now(),re=s.same&&now-at<520;
    last=v;io?.disconnect();io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);x.target._go?.()}}),{threshold:.35});
    pill(main);if(RM.matches)return;
    $$('.seg',main).forEach((e,i)=>slide(e,s.segs[i]??-1));
    const bars=$$(BARS,main),nums=$$(NUMS,main);
    if(!s.same||re){
      if(!re){at=now;after.from=from;after.tab=s.tab}
      enter(main,v,after.from||from,after.tab,re?now-at:0);
      bars.forEach((e,i)=>an(e,[{width:s.tab&&s.bars[i]||'0%'},{width:e.style.width}],{duration:750,delay:re?0:160}));
      if(!re){nums.forEach(e=>count(e));
        $$('.home .wk i',main).forEach((e,i)=>an(e,[{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'none'}],{duration:420,delay:120+i*20,easing:POP}));
        $$('.gauge path[stroke="var(--ac)"]',main).forEach((p,i)=>an(p,[{opacity:0},{opacity:1}],{duration:160,delay:180+i*22}));
        $$('.ch',main).forEach(c=>line(c));$$('.wbars',main).forEach(w=>{const l=$$('i',w).map((e,i)=>{e.style.transformOrigin='50% 100%';return an(e,[{transform:'scaleY(0)'},{transform:'none'}],{duration:520,delay:i*45})});seen(w,l)});
        $$('.sets button',main).forEach((e,i)=>an(e,[{transform:'scale(.9)'},{transform:'none'}],{duration:380,delay:160+i*50,easing:POP}))}
      return}
    bars.forEach((e,i)=>s.bars[i]!=null&&s.bars[i]!==e.style.width&&an(e,[{width:s.bars[i]},{width:e.style.width}],{duration:520}));
    nums.forEach((e,i)=>s.nums[i]!=null&&count(e,s.nums[i]));
    $$('.ch',main).forEach((c,i)=>s.ch[i]!==c.dataset.ch&&line(c,1));
    const ok=$$('.sets .ok',main),vas=$$('.vas .on',main);
    if(ok.length>s.ok){an(ok.at(-1),[{transform:'scale(.82)'},{transform:'none'}],{duration:460,easing:POP});an(main.querySelector('.sets .on'),[{transform:'scale(1.07)'},{transform:'none'}],{duration:420,delay:140});an(main.querySelector('.logc,.feel'),[{opacity:.2,transform:'translateX(26px)'},{opacity:1,transform:'none'}],{duration:380})}
    if(vas.length>s.vas)an(vas.at(-1),[{transform:'scale(.2,1)'},{transform:'none'}],{duration:420,easing:POP});
    if(v.cal!==from.cal)an(main.querySelector('.cal'),[{opacity:0,transform:`translateX(${Math.sign(v.cal-from.cal)*44}px)`},{opacity:1,transform:'none'}],{duration:400});
    if(v.msgs>from.msgs)$$('.msgs>.me,.msgs>.ai',main).slice(from.msgs-v.msgs).forEach(e=>an(e,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:360}));
    if(v.live&&v.live!==from.live)an(main.querySelector('.note.live'),[{opacity:0,transform:'translateY(18px) scale(.94)'},{opacity:1,transform:'none'}],{duration:520,delay:120,easing:'cubic-bezier(.25,1.35,.4,1)'});
    if(tapped&&now-tapAt<700){const b=[...main.querySelectorAll('[data-a]')].find(e=>e.dataset.a===tapped);
      if(b&&!b.closest('.seg,.sets'))an(b,[{transform:'scale(.95)'},{transform:'none'}],{duration:340,easing:POP});
      if(b?.closest('.chips'))$$('.cards>*',main).slice(0,8).forEach((e,i)=>an(e,[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:360,delay:i*28}));tapped=''}
  }
  // Mantiene el mismo lienzo del personaje al redibujar, para que no parpadee
  const keep=main=>{const o=snap?.fig,n=main.querySelector('canvas.fig');if(o&&n&&o.dataset.f===n.dataset.f&&o.className===n.className){n.replaceWith(o);return true}return false};
  function nav(el,i,was){el.style.setProperty('--n',Math.max(0,i));el.style.setProperty('--o',i<0?0:1);if(was!==i&&i>=0)an(el.querySelector('[aria-current] .i'),[{transform:'scale(.6)'},{transform:'none'}],{duration:480,easing:POP})}
  function sheetIn(d,fresh){pill(d);if(fresh){an(d,[{transform:'translateY(102%)'},{transform:'none'}],{duration:460});an(d,[{opacity:0},{opacity:1}],{duration:260,pseudoElement:'::backdrop'})}const k=[...(d.querySelector('.sheet')?.children||[])].slice(0,9);k.forEach((e,i)=>an(e,[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:380,delay:(fresh?90:0)+i*32}));$$('.stats b,.big',d).forEach(e=>count(e))}
  function sheetOut(d){
    const t=document.getElementById('toast');if(d.contains(t))document.body.append(t);if(RM.matches||!d.firstChild)return;
    const r=d.getBoundingClientRect(),y=d.scrollTop,g=document.createElement('dialog');$$('canvas.fig',d).forEach(c=>c.style.height=c.offsetHeight+'px');
    g.className='ghost';g.setAttribute('open','');g.inert=true;g.setAttribute('aria-hidden','true');g.style.cssText=`position:fixed;inset:auto;margin:0;top:${r.top}px;left:${r.left}px;width:${r.width}px;height:${r.height}px;max-height:none`;
    g.append(...d.childNodes);document.body.append(g);g.scrollTop=y;const a=an(g,[{transform:'none'},{transform:`translateY(${innerHeight-r.top+20}px)`}],{duration:260,easing:'cubic-bezier(.5,0,.85,.4)',fill:'both'}),end=()=>g.remove();if(a){a.onfinish=end;setTimeout(end,500)}else end()}
  document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;tapped=b.dataset.a;tapAt=performance.now();
    if(tapped.startsWith('stp:')){const up=!tapped.endsWith('-1'),i=b.parentNode.querySelector('input');an(b,[{transform:'scale(.88)'},{transform:'none'}],{duration:320,easing:POP});an(i,[{opacity:.1,transform:`translateY(${up?16:-16}px)`},{opacity:1,transform:'none'}],{duration:260})}},true);
  const swap=c=>an(c,[{opacity:0,transform:'translateX(26px) scale(.97)'},{opacity:1,transform:'none'}],{duration:420});
  // Bajar un panel con el dedo, como en iOS
  let g=null;const dlg=document.getElementById('dlg');
  dlg.addEventListener('touchstart',e=>{g=e.touches.length===1&&dlg.scrollTop<=0&&!e.target.closest('canvas.fig,input,textarea,select,.strip,.chips,.ch')?{y:e.touches[0].clientY,t:e.timeStamp,d:0}:null},{passive:true});
  dlg.addEventListener('touchmove',e=>{if(!g)return;const d=e.touches[0].clientY-g.y;if(d<6&&!g.d){if(d<-6)g=null;return}g.d=Math.max(0,d);e.preventDefault();dlg.style.transform=`translateY(${g.d}px)`},{passive:false});
  const up=e=>{if(!g?.d){g=null;return}const d=g.d,v=d/Math.max(1,e.timeStamp-g.t);g=null;if(d>120||v>.6&&d>40){dlg.querySelector('[data-a=close]')?.click();dlg.style.transform=''}else{dlg.style.transform='';an(dlg,[{transform:`translateY(${d}px)`},{transform:'none'}],{duration:340})}};dlg.addEventListener('touchend',up);dlg.addEventListener('touchcancel',up);
  return{before,after,keep,nav,pill,slide,segs,sheetIn,sheetOut,swap};
})();
