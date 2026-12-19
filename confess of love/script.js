const NAME='Aby';const RESET_ID='1';
const HOME_TZ='Asia/Jakarta',HOME_LABEL='WIB',HOME_PLACE="Udeputi's place";
const MUSIK='music/until i found you 2.mp3';
let cleanup=null;const pages={};
const c=document.getElementById('petals'),x=c.getContext('2d');let W,H;
const fit=()=>{W=c.width=innerWidth;H=c.height=innerHeight};fit();addEventListener('resize',fit);
const P=Array.from({length:innerWidth<600?22:38},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:3+Math.random()*5,s:.3+Math.random()*.7,a:Math.random()*6,d:Math.random()*.02}));
let mx=-999,my=-999;addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
(function loop(){x.clearRect(0,0,W,H);P.forEach(p=>{p.y+=p.s;p.a+=p.d;p.x+=Math.sin(p.a)*.6;
const dx=p.x-mx,dy=p.y-my,dist=Math.hypot(dx,dy);if(dist<90&&dist>0){p.x+=dx/dist*1.5;p.y+=dy/dist*1.5}
if(p.y>H+10){p.y=-10;p.x=Math.random()*W}
x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle='rgba(244,234,219,.35)';x.beginPath();x.ellipse(0,0,p.r,p.r*.6,0,0,7);x.fill();x.restore()});requestAnimationFrame(loop)})();
function burst(px,py,n=6){for(let i=0;i<n;i++){const h=document.createElement('div');h.className='float-heart';h.textContent='♥';
h.style.left=px+(Math.random()*60-30)+'px';h.style.top=py+(Math.random()*30-15)+'px';h.style.fontSize=(12+Math.random()*16)*(innerWidth<=640?.65:1)+'px';
document.body.appendChild(h);setTimeout(()=>h.remove(),2000)}}
addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.cassette,.cpanel'))return;burst(e.clientX,e.clientY,3)});


let sRaf=0;
const stopSoft=()=>cancelAnimationFrame(sRaf);
['wheel','touchstart','keydown'].forEach(ev=>addEventListener(ev,stopSoft,{passive:true}));
const softScrollTo=(y,dur,out)=>{
  cancelAnimationFrame(sRaf);
  const from=scrollY,max0=()=>Math.max(0,document.documentElement.scrollHeight-innerHeight);
  const to=Math.max(0,y),dist=to-from;
  if(Math.abs(Math.min(to,max0())-from)<4)return;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const d=calm?1:(dur||Math.min(1800,Math.max(900,Math.abs(dist)*1.4)));
  const t0=performance.now();
  const step=now=>{
    const t=Math.min(1,(now-t0)/d),e=out?1-Math.pow(1-t,3):(t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2);
    scrollTo(0,Math.min(max0(),from+dist*e));
    if(t<1)sRaf=requestAnimationFrame(step);
  };
  sRaf=requestAnimationFrame(step);
};
const nudgeTo=(el,pos=.6,force)=>{
  if(!el||!el.isConnected)return;
  const r=el.getBoundingClientRect();
  if(!force&&r.top>=innerHeight*.06&&r.bottom<=innerHeight*.94)return;
  softScrollTo(scrollY+r.top+r.height/2-innerHeight*pos);
};

function reveal(el,text,gap=45,done,tick){
  el.innerHTML='';const words=[];
  text.split('\n\n').forEach(par=>{
    const p=document.createElement('span');p.className='para';
    const ws=par.split(' ');
    ws.forEach((w,i)=>{const s=document.createElement('span');s.className='w';s.textContent=w+(i<ws.length-1?' ':'');p.appendChild(s);words.push(s)});
    el.appendChild(p)});
  let i=0,timer=null,finished=false;
  const finish=()=>{if(finished)return;finished=true;clearTimeout(timer);words.forEach(w=>w.classList.add('on'));tick&&tick(words[words.length-1]);done&&done()};
  (function step(){
    if(finished)return;
    if(i<words.length){const w=words[i++];w.classList.add('on');tick&&tick(w);timer=setTimeout(step,/[.,—]\s*$/.test(w.textContent)?gap*3:gap)}
    else timer=setTimeout(finish,600);
  })();
  return finish;
}

pages['1']=()=>{
  let live=true;
  const lines=["I'm not good with words…",'but for you, I want to learn.','This is a little place I made, just for you.'];
  const el=document.getElementById('typed');let k=0;
  el.style.opacity=0;el.style.transition='opacity 1.1s ease';
  const show=()=>{if(!live)return;el.textContent=lines[k];el.style.opacity=1;
    setTimeout(()=>{el.style.opacity=0;setTimeout(()=>{k=(k+1)%lines.length;show()},1200)},3400)};
  setTimeout(show,1200);
  document.getElementById('bigHeart').addEventListener('click',e=>{burst(e.clientX,e.clientY,14)});
  setTimeout(()=>{if(live)nudgeTo(document.querySelector('main .btn'),.7)},2600);
  return ()=>{live=false};
};
pages['2']=()=>{
  let opened=0;const cnt=document.getElementById('counter');
  document.querySelectorAll('.card').forEach(card=>card.addEventListener('click',()=>{
    if(!card.classList.contains('flip')){card.classList.add('flip');opened++;
      cnt.textContent=opened<4?`${opened} of 4 reasons opened`:'…and honestly, there are thousands more reasons.';
      if(opened===4){const b=document.getElementById('nextBtn');b.classList.remove('show');b.style.display='inline-block';void b.offsetWidth;setTimeout(()=>b.classList.add('show'),700);setTimeout(()=>nudgeTo(b,.6),1100)}}
  }));
};
pages['3']=()=>{
  let live=true,iv=0;
  if(new URLSearchParams(location.search).get('reset')==='udeputi'){try{localStorage.removeItem('jm_start')}catch(e){}history.replaceState(null,'',location.pathname)}
  try{if((localStorage.getItem('jm_reset')||'0')!==RESET_ID){localStorage.removeItem('jm_start');localStorage.setItem('jm_reset',RESET_ID)}}catch(e){}
  const env=document.getElementById('envelope'),letter=document.getElementById('letter'),ask=document.getElementById('ask'),sign=letter.querySelector('.sign');
  const text=`Hey Aby, I’ve been holding onto these thoughts for a while now, and I think it’s finally time I put everything into words.\n\nThe truth is, I’m deeply in love with you, not just for one or two reasons, but simply because you are who you are. I admire every single aspect of you, especially how gracefully you value your own rights and space while always treating me with so much respect. You don’t ever have to change or filter yourself for me. Whether you’re showing your handsome side, your pretty side, or your goofy, over the top humor, I accept and love all of it. Coming from someone as rigid as me, your energy has brought so much light into my life and yes, sorry for the constant ragebaiting, it’s honestly just my way of enjoying how comfortable we are together.\n\nI love you endlessly, and I promise I will always fight for you and put you first in everything I do. I don't want to leave things hanging anymore. I want to make things official with you. \n\nSo, Aby… will you be mine?`;
  let skip=null;
  const wr=document.getElementById('writer'),tx=document.getElementById('letterText');
  let auto=true,tgt=0,raf=0;
  const glide=()=>{if(!auto){raf=0;return}const d=tgt-scrollY;if(Math.abs(d)>.5)scrollTo(0,scrollY+d*.07);raf=requestAnimationFrame(glide)};
  const stopAuto=()=>{auto=false};['wheel','touchmove'].forEach(ev=>addEventListener(ev,stopAuto,{passive:true}));
  const follow=w=>{if(!live)return;const h=wr.offsetHeight,lo=tx.offsetTop-4,hi=tx.offsetTop+tx.offsetHeight-h;wr.style.top=Math.max(lo,Math.min(hi,w.offsetTop-h*.6))+'px';
    tgt=Math.max(tgt,scrollY+w.getBoundingClientRect().top-innerHeight*.55);if(auto&&!raf)raf=requestAnimationFrame(glide)};
  env.addEventListener('click',()=>{if(env.classList.contains('open'))return;env.classList.add('open');
    setTimeout(()=>env.classList.add('gone'),750);
    setTimeout(()=>{env.style.display='none';document.querySelector('.hint').style.display='none';letter.classList.add('show');
      skip=reveal(document.getElementById('letterText'),text,45,()=>{
        if(!live)return;auto=false;wr.classList.add('done');sign&&sign.classList.add('on');ask.classList.add('show');
        setTimeout(()=>{if(live)nudgeTo(ask,.5,true)},600)},follow)},1250)});

  letter.addEventListener('click',()=>{skip&&skip()});
  const no=document.getElementById('noBtn'),yes=document.getElementById('yesBtn'),box=document.querySelector('.choices');
  const msgs=['sure?','think again…','really?',"please don't","hehe, can't do that",'pick that one instead','aw…','bye'];
  const LIMIT=8;
  let m=0,esc=0,last=0,gone=false,base=null,pos=null,fleeT=0;
  const measure=()=>{const cs=getComputedStyle(yes);base={f:parseFloat(cs.fontSize),pv:parseFloat(cs.paddingTop),ph:parseFloat(cs.paddingLeft),mh:parseFloat(cs.minHeight)||0,w:yes.offsetWidth,h:yes.offsetHeight}};
  const run=()=>{
    const now=Date.now();if(gone||now-last<260)return;last=now;
    if(!base)measure();
    if(!pos){
      const bx=box.getBoundingClientRect(),nr=no.getBoundingClientRect();
      box.style.minHeight=bx.height+'px';
      pos={x:nr.left-bx.left,y:nr.top-bx.top};
      no.style.position='absolute';no.style.margin='0';no.style.left=pos.x+'px';no.style.top=pos.y+'px';void no.offsetWidth;
    }
    esc++;
    const gg=Math.max(1,Math.min(6,(box.clientWidth-8)/base.w,1+esc*.6));
    yes.style.fontSize=base.f*gg+'px';
    yes.style.padding=base.pv*gg+'px '+base.ph*gg+'px';
    yes.style.minHeight=base.mh*gg+'px';
    const yw=base.w*gg,yh=base.h*gg,cw=box.clientWidth,ch=yh+130;
    box.style.minHeight=ch+'px';
    if(esc>=LIMIT){
      gone=true;no.style.opacity='0';no.style.transform='scale(0)';no.style.pointerEvents='none';
      setTimeout(()=>{no.style.display='none'},650);
    }else{
      const s=Math.max(.12,1-esc*.115);
      no.textContent=msgs[m++%msgs.length];
      const nw=no.offsetWidth,nh=no.offsetHeight,vw=nw*s,vh=nh*s;
      const x1=(cw-yw)/2-14,y1=(ch-yh)/2-14,x2=x1+yw+28,y2=y1+yh+28;
      let best=null;
      for(let i=0;i<80;i++){
        const cx=vw/2+4+Math.random()*Math.max(0,cw-vw-8),cy=vh/2+4+Math.random()*Math.max(0,ch-vh-8);
        const l=cx-vw/2,t=cy-vh/2;
        if(l+vw>x1&&l<x2&&t+vh>y1&&t<y2)continue;
        const d=Math.hypot(cx-(pos.x+nw/2),cy-(pos.y+nh/2));
        if(d>=110){best={cx,cy,d};break}
        if(!best||d>best.d)best={cx,cy,d};
      }
      if(!best)best={cx:cw/2,cy:vh/2+4,d:0};
      pos={x:best.cx-nw/2,y:best.cy-nh/2};
      no.style.left=pos.x+'px';no.style.top=pos.y+'px';no.style.transform='scale('+s+')';
    }
    clearTimeout(fleeT);
    fleeT=setTimeout(()=>{
      if(!live||!box.isConnected)return;
      const r=box.getBoundingClientRect(),hh=Math.max(r.height,ch);
      if(r.top+hh>innerHeight*.94||r.top<innerHeight*.04)softScrollTo(scrollY+r.top+hh/2-innerHeight/2,720,true);
    },50);
  };
  no.addEventListener('mouseenter',run);
  no.addEventListener('touchstart',e=>{e.preventDefault();run()},{passive:false});
  no.addEventListener('click',e=>{e.preventDefault();run()});
  let said=false;
  yes.addEventListener('click',()=>{if(said)return;said=true;for(let i=0;i<8;i++)setTimeout(()=>burst(Math.random()*innerWidth,Math.random()*innerHeight,10),i*180);
    setTimeout(()=>document.getElementById('final').classList.add('show'),900);
    let st=NaN;try{st=parseInt(localStorage.getItem('jm_start'))}catch(e){}
    if(isNaN(st)){st=Date.now();try{localStorage.setItem('jm_start',String(st))}catch(e){}}
    const p=n=>String(n).padStart(2,'0'),set=(id,v)=>{document.getElementById(id).firstChild.nodeValue=v};
    const zone=d=>{const o=-d.getTimezoneOffset();return o===420?'WIB':o===480?'WITA':o===540?'WIT':'GMT'+(o>=0?'+':'-')+Math.abs(o)/60};const dateFmt=(d,tz)=>d.toLocaleDateString('en-US',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:tz});
    const timeFmt=(d,tz)=>new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23',timeZone:tz}).format(d);
    const gap=d=>new Date(d.toLocaleString('en-US',{timeZone:HOME_TZ}))-new Date(d.toLocaleString('en-US'));
    const swap=document.getElementById('cSwap'),cap=document.getElementById('cNote');
    let homeView=false;
    const clock=()=>{
      const d=new Date(st),g=gap(d),differs=Math.abs(g)>=60000,home=homeView&&differs,tz=home?HOME_TZ:undefined;
      swap.style.display=differs?'':'none';
      document.getElementById('cDate').textContent=dateFmt(d,tz);
      document.getElementById('cTime').textContent=timeFmt(d,tz)+' '+(home?HOME_LABEL:zone(d));
      let note='your local time';
      if(home){const n=(Math.round(Math.abs(g)/1800000)/2).toString();note='time at '+HOME_PLACE+' · '+n+' hours '+(g>0?'ahead of':'behind')+' yours'}
      cap.textContent=note;
      swap.textContent=home?'Back to your time':'See time at '+HOME_PLACE+'?';
    };
    swap.addEventListener('click',()=>{homeView=!homeView;clock()});
    const tick=()=>{const s=Math.max(0,Math.floor((Date.now()-st)/1000));set('tD',p(Math.floor(s/86400)));set('tH',p(Math.floor(s/3600)%24));set('tM',p(Math.floor(s/60)%60));set('tS',p(s%60))};
    clock();tick();iv=setInterval(tick,1000)});
  return ()=>{live=false;auto=false;cancelAnimationFrame(raf);clearInterval(iv);clearTimeout(fleeT);['wheel','touchmove'].forEach(ev=>removeEventListener(ev,stopAuto))};
};

(function(){
  const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
  const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
  const PLAY='<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',PAUSE='<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';

  const navE=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
  if(navE&&navE.type==='reload'){LS.set('jm_t','0');LS.set('jm_on','1')}
  const a=new Audio();a.src=MUSIK;a.loop=true;a.preload='auto';
  const sv=parseFloat(LS.get('jm_vol'));a.volume=isNaN(sv)?.6:clamp(sv,0,1);
  let want=LS.get('jm_on')!=='0';

  const holder=document.createElement('div');
  holder.innerHTML=`<div class="cassette" id="cassette" role="button" tabindex="0" aria-label="Music player">
<svg viewBox="0 0 64 44" aria-hidden="true">
<rect x="1" y="1" width="62" height="42" rx="6" fill="#f4eadb" stroke="#c9a77c" stroke-width="1.5"/>
<rect x="7" y="5" width="50" height="22" rx="3" fill="#7a2e38"/>
<rect x="15" y="9" width="34" height="13" rx="6.5" fill="#3a0f17"/>
<g class="reel"><circle cx="24" cy="15.5" r="4.6" fill="#f4eadb"/><path d="M24 11.8v7.4M20.3 15.5h7.4" stroke="#3a0f17" stroke-width="1.3"/></g>
<g class="reel"><circle cx="40" cy="15.5" r="4.6" fill="#f4eadb"/><path d="M40 11.8v7.4M36.3 15.5h7.4" stroke="#3a0f17" stroke-width="1.3"/></g>
<path d="M13 43l4-11h30l4 11z" fill="#e6d7c0"/>
<circle cx="23" cy="38" r="1.8" fill="#3a0f17"/><circle cx="41" cy="38" r="1.8" fill="#3a0f17"/>
</svg></div>
<div class="cpanel" id="cpanel" role="dialog" aria-label="Music settings">
<div class="ctitle">♪ A song for you</div>
<div class="crow"><button type="button" class="cplay" id="cplay" aria-label="Play or pause"></button>
<div class="cvolwrap"><small>VOLUME</small><input type="range" id="cvol" min="0" max="1" step="0.01" aria-label="Volume"></div></div></div>`;
  document.body.append(...holder.children);
  const cass=document.getElementById('cassette'),panel=document.getElementById('cpanel'),
        playBtn=document.getElementById('cplay'),vol=document.getElementById('cvol');
  vol.value=a.volume;

  const sync=()=>{const on=!a.paused;cass.classList.toggle('playing',on);playBtn.innerHTML=on?PAUSE:PLAY};
  sync();a.addEventListener('play',sync);a.addEventListener('pause',sync);
  playBtn.addEventListener('click',()=>{
    if(a.paused){want=true;LS.set('jm_on','1');a.play().catch(()=>{})}
    else{want=false;LS.set('jm_on','0');a.pause()}
  });
  vol.addEventListener('input',()=>{a.volume=+vol.value;LS.set('jm_vol',String(a.volume))});

  const st0=LS.get('jm_src'),t0=parseFloat(LS.get('jm_t'));
  if(st0===MUSIK&&t0>0)a.addEventListener('loadedmetadata',()=>{if(isFinite(a.duration)&&a.duration>0)a.currentTime=t0%a.duration},{once:true});
  LS.set('jm_src',MUSIK);
  let lastSave=0;const saveT=()=>LS.set('jm_t',String(a.currentTime));
  a.addEventListener('timeupdate',()=>{const n=Date.now();if(n-lastSave>1000){lastSave=n;saveT()}});
  addEventListener('pagehide',saveT);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){saveT();return}
    if(want&&a.paused)a.play().catch(()=>{});
  });
  addEventListener('pageshow',e=>{if(e.persisted&&want&&a.paused)a.play().catch(()=>{})});
  if('mediaSession' in navigator){
    try{
      navigator.mediaSession.metadata=new MediaMetadata({title:'A song for you',artist:'Udeputi'});
      navigator.mediaSession.setActionHandler('play',()=>{want=true;LS.set('jm_on','1');a.play().catch(()=>{})});
      navigator.mediaSession.setActionHandler('pause',()=>{want=false;LS.set('jm_on','0');a.pause()});
    }catch(e){}
  }

  const EVS=['pointerdown','pointerup','touchend','click','keydown'];
  const kick=e=>{
    if(e.target.closest&&e.target.closest('.cassette,.cpanel'))return;
    if(!want){off();return}
    a.play().then(off).catch(()=>{});
  };
  const off=()=>EVS.forEach(ev=>document.removeEventListener(ev,kick,true));
  if(want)a.play().catch(()=>EVS.forEach(ev=>document.addEventListener(ev,kick,true)));

  const M=10;
  let side=LS.get('jm_side')||'r',frac=parseFloat(LS.get('jm_frac'));if(isNaN(frac))frac=.72;
  const VW=()=>document.documentElement.clientWidth,VH=()=>innerHeight;
  function coords(){
    const w=cass.offsetWidth,h=cass.offsetHeight,Wd=VW(),Ht=VH();let px,py;
    if(side==='l'||side==='r'){px=side==='l'?M:Wd-w-M;py=M+frac*(Ht-h-2*M)}
    else{py=side==='t'?M:Ht-h-M;px=M+frac*(Wd-w-2*M)}
    return{x:px,y:py};
  }
  function put(px,py,anim){
    cass.style.transition=anim?'left .55s cubic-bezier(.2,1.15,.3,1),top .55s cubic-bezier(.2,1.15,.3,1)':'none';
    cass.style.left=px+'px';cass.style.top=py+'px';
  }
  const home=anim=>{const p=coords();put(p.x,p.y,anim)};
  function snap(px,py){
    const w=cass.offsetWidth,h=cass.offsetHeight,Wd=VW(),Ht=VH();
    const d={l:px,r:Wd-px-w,t:py,b:Ht-py-h};
    side=Object.keys(d).reduce((m,k)=>d[k]<d[m]?k:m,'l');
    frac=clamp(side==='l'||side==='r'?(py-M)/(Ht-h-2*M):(px-M)/(Wd-w-2*M),0,1);
    LS.set('jm_side',side);LS.set('jm_frac',String(frac));
    home(true);
  }
  home(false);addEventListener('load',()=>home(false));
  addEventListener('resize',()=>{home(false);if(panel.classList.contains('open'))placePanel()});

  let ds=null;
  cass.addEventListener('pointerdown',e=>{
    if(e.button>0)return;
    const r=cass.getBoundingClientRect();
    ds={id:e.pointerId,sx:e.clientX,sy:e.clientY,ox:e.clientX-r.left,oy:e.clientY-r.top,moved:false};
    cass.setPointerCapture(e.pointerId);
  });
  cass.addEventListener('pointermove',e=>{
    if(!ds||e.pointerId!==ds.id)return;
    if(!ds.moved){if(Math.hypot(e.clientX-ds.sx,e.clientY-ds.sy)<6)return;ds.moved=true;closePanel();cass.classList.add('drag')}
    put(clamp(e.clientX-ds.ox,0,VW()-cass.offsetWidth),clamp(e.clientY-ds.oy,0,VH()-cass.offsetHeight),false);
  });
  const end=e=>{
    if(!ds||e.pointerId!==ds.id)return;
    const s=ds;ds=null;cass.classList.remove('drag');
    if(s.moved){const r=cass.getBoundingClientRect();snap(r.left,r.top)}
    else if(e.type==='pointerup')togglePanel();
  };
  cass.addEventListener('pointerup',end);cass.addEventListener('pointercancel',end);
  cass.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();togglePanel()}});


  function placePanel(){
    const r=cass.getBoundingClientRect(),pw=panel.offsetWidth,ph=panel.offsetHeight,Wd=VW(),Ht=VH(),g=12;let px,py,o;
    if(side==='t'){py=r.bottom+g;px=r.left+r.width/2-pw/2;o='center top'}
    else if(side==='b'){py=r.top-ph-g;px=r.left+r.width/2-pw/2;o='center bottom'}
    else{px=side==='l'?r.right+g:r.left-pw-g;py=r.top+r.height/2-ph/2;o=side==='l'?'left center':'right center'}
    panel.style.left=clamp(px,8,Wd-pw-8)+'px';panel.style.top=clamp(py,8,Ht-ph-8)+'px';panel.style.transformOrigin=o;
  }
  function openPanel(){placePanel();panel.classList.add('open');cass.classList.add('active')}
  function closePanel(){panel.classList.remove('open');cass.classList.remove('active')}
  function togglePanel(){panel.classList.contains('open')?closePanel():openPanel()}
  document.addEventListener('pointerdown',e=>{if(panel.classList.contains('open')&&!(e.target.closest&&e.target.closest('.cassette,.cpanel')))closePanel()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closePanel()});
})();

const setup=()=>{
  const page=document.body.dataset.page;
  document.querySelectorAll('.name').forEach(e=>e.textContent=NAME);
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.dataset.p===page));
  document.querySelectorAll('.fade:not(#nextBtn)').forEach((el,i)=>setTimeout(()=>el.classList.add('show'),200+i*200));
  cleanup=pages[page]?pages[page]():null;
};

(function(){
  const PAGE_SEL='main,.final,footer';
  const isPage=u=>u.origin===location.origin&&/\.html?$/.test(u.pathname);
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  let busy=false;
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  const load=async url=>{
    const r=await fetch(url,{credentials:'same-origin'});
    if(!r.ok)throw new Error('bad');
    return new DOMParser().parseFromString(await r.text(),'text/html');
  };
  const go=async(href,push)=>{
    if(busy)return;
    busy=true;
    try{
      const old=[...document.body.children].filter(n=>n.matches(PAGE_SEL));
      old.forEach(n=>{n.style.transition='opacity .3s ease';n.style.opacity='0'});
      const [doc]=await Promise.all([load(href),sleep(300)]);
      const next=[...doc.body.children].filter(n=>n.matches(PAGE_SEL));
      if(!next.length)throw new Error('empty');
      if(cleanup){cleanup();cleanup=null}
      old.forEach(n=>n.remove());
      let ref=document.querySelector('nav');
      next.forEach(n=>{const c=document.importNode(n,true);ref.after(c);ref=c});
      document.title=doc.title;
      document.body.dataset.page=doc.body.dataset.page;
      if(push)history.pushState(null,'',href);
      stopSoft();
      scrollTo(0,0);
      setup();
    }catch(err){
      location.href=href;
    }finally{
      busy=false;
    }
  };
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest&&e.target.closest('a[href]');
    if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
    const u=new URL(a.href,location.href);
    if(!isPage(u))return;
    e.preventDefault();
    if(u.pathname===location.pathname&&u.search===location.search)return;
    go(u.href,true);
  });
  addEventListener('popstate',()=>go(location.href,false));
  setTimeout(()=>document.querySelectorAll('nav a').forEach(a=>{try{fetch(a.href,{credentials:'same-origin'}).catch(()=>{})}catch(e){}}),1500);
})();

setup();