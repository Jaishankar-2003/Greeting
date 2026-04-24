/* features.js — Enhancement Pack for Birthday Love Experience */

/* ── Helpers ──────────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const ease = 'cubic-bezier(0.16,1,0.3,1)';

function showToast(msg) {
  const t = $('hidden-toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  t.classList.add('show');
  clearTimeout(showToast._tid);
  showToast._tid = setTimeout(() => { t.classList.remove('show'); setTimeout(()=>t.classList.add('hidden'),600); }, 3200);
}

/* ══════════════════════════════════════════════════════════
   FEATURE 1: UNLOCK SCREEN
══════════════════════════════════════════════════════════ */
(function initUnlock() {
  const screen = $('unlock-screen');
  const input  = $('unlock-input');
  const btn    = $('unlock-btn');
  const err    = $('unlock-error');
  const lock   = $('unlock-lock');
  const valid  = ['krithika','24041992','love','my love','jaishankar','kk'];

  // Particles on unlock canvas
  const uc = $('unlock-particles');
  const ux = uc.getContext('2d');
  uc.width = window.innerWidth; uc.height = window.innerHeight;
  const ups = Array.from({length:40},()=>({
    x:Math.random()*uc.width, y:Math.random()*uc.height,
    vy:-(0.3+Math.random()*0.7), size:8+Math.random()*14,
    emoji:['❤️','🌸','💕','✨'][Math.floor(Math.random()*4)],
    alpha:Math.random()*0.5
  }));
  (function uAnim(){
    ux.clearRect(0,0,uc.width,uc.height);
    ups.forEach(p=>{ p.y+=p.vy; if(p.y<-30){p.y=uc.height+10;p.x=Math.random()*uc.width;}
      ux.save(); ux.globalAlpha=p.alpha; ux.font=p.size+'px serif'; ux.fillText(p.emoji,p.x,p.y); ux.restore();
    }); requestAnimationFrame(uAnim);
  })();

  function tryUnlock() {
    const val = input.value.trim().toLowerCase();
    if (!val) return;
    if (valid.some(v => val.includes(v))) {
      lock.classList.add('unlocked');
      lock.textContent = '💖';
      err.classList.add('hidden');
      // Heart burst
      for(let i=0;i<12;i++) spawnBurst(window.innerWidth/2, window.innerHeight/2);
      setTimeout(() => {
        screen.classList.add('unlocking');
        setTimeout(() => {
          screen.style.display = 'none';
          startCinematicIntro();
        }, 1000);
      }, 800);
    } else {
      input.classList.remove('shake');
      void input.offsetWidth;
      input.classList.add('shake');
      err.classList.remove('hidden');
      setTimeout(()=>input.classList.remove('shake'),500);
    }
  }

  btn.addEventListener('click', tryUnlock);
  input.addEventListener('keydown', e => { if(e.key==='Enter') tryUnlock(); });

  function spawnBurst(x,y) {
    const el = document.createElement('div');
    const a = Math.random()*360;
    const d = 40+Math.random()*80;
    el.style.cssText=`position:fixed;left:${x}px;top:${y}px;font-size:${14+Math.random()*10}px;
      pointer-events:none;z-index:10001;animation:spark 0.9s ease-out forwards;
      --dx:${Math.cos(a*Math.PI/180)*d}px;--dy:${Math.sin(a*Math.PI/180)*d}px;`;
    el.textContent=['❤️','💕','🌸','✨'][Math.floor(Math.random()*4)];
    document.body.appendChild(el);
    setTimeout(()=>el.remove(),1000);
  }
})();

/* ══════════════════════════════════════════════════════════
   FEATURE 2: CINEMATIC INTRO
══════════════════════════════════════════════════════════ */
function startCinematicIntro() {
  const intro = $('cinematic-intro');
  const lines = [intro.querySelector('#intro-line1'), intro.querySelector('#intro-line2'), intro.querySelector('#intro-line3')];
  const skip  = $('intro-skip');
  intro.classList.remove('hidden');

  // Intro particles
  const ic = $('intro-particles');
  const ix = ic.getContext('2d');
  ic.width = window.innerWidth; ic.height = window.innerHeight;
  const ips = Array.from({length:30},()=>({
    x:Math.random()*ic.width, y:Math.random()*ic.height,
    vy:-(0.2+Math.random()*0.5), size:6+Math.random()*10,
    emoji:['✨','💫','🌟','⭐'][Math.floor(Math.random()*4)], alpha:Math.random()*0.4
  }));
  let introRunning=true;
  (function iAnim(){
    if(!introRunning)return;
    ix.clearRect(0,0,ic.width,ic.height);
    ips.forEach(p=>{ p.y+=p.vy; if(p.y<-20){p.y=ic.height;p.x=Math.random()*ic.width;}
      ix.save(); ix.globalAlpha=p.alpha; ix.font=p.size+'px serif'; ix.fillText(p.emoji,p.x,p.y); ix.restore();
    }); requestAnimationFrame(iAnim);
  })();

  function finishIntro(){
    introRunning=false;
    lines.forEach(l=>{l.classList.add('hide'); l.classList.remove('show');});
    setTimeout(()=>{ intro.style.opacity='0'; intro.style.transition='opacity 1.2s ease';
      setTimeout(()=>intro.style.display='none',1300); },400);
  }

  skip.addEventListener('click',finishIntro);

  let t=0;
  const seq=[
    ()=>lines[0].classList.add('show'),
    ()=>{lines[0].classList.add('hide'); setTimeout(()=>lines[1].classList.add('show'),800);},
    ()=>{lines[1].classList.add('hide'); setTimeout(()=>lines[2].classList.add('show'),800);},
    ()=>finishIntro()
  ];
  seq[0](); t=3200;
  for(let i=1;i<seq.length;i++){ setTimeout(seq[i], t); t+=3000; }
}

/* ══════════════════════════════════════════════════════════
   FEATURE 3: LOVE LETTER GENERATOR
══════════════════════════════════════════════════════════ */
(function initLetterGen() {
  const messages = [
    "Every time I look at you, I fall in love all over again — like the very first time, but deeper, and more certain.",
    "You are the poem I never knew how to write, the song I always wanted to hear, and the answer to every question I forgot I had.",
    "In the middle of the ordinary, you are my extraordinary. In the middle of the noise, you are my quiet.",
    "If I could write a thousand letters, none of them would capture how much you mean to me. So I'll just love you instead.",
    "You are the reason I believe in magic — not the kind in fairytales, but the kind that happens when two souls are meant to find each other.",
    "I love the version of me that exists because of you. You made me softer, braver, and more alive.",
    "Home isn't a place to me anymore. Home is wherever you are — your laugh, your warmth, your presence.",
    "You have a way of making everything feel lighter. Like the whole world sighs with relief when you walk into a room.",
    "Loving you is the easiest thing I've ever done and the greatest thing I'll ever be known for.",
    "Some loves are quiet and enduring — mine for you is both. It asks for nothing, because it already has everything."
  ];
  let lastIdx = -1;
  const btn = $('gen-letter-btn');
  const box = $('gen-letter-box');
  const txt = $('gen-letter-text');

  btn.addEventListener('click', () => {
    let idx; do { idx = Math.floor(Math.random()*messages.length); } while(idx===lastIdx);
    lastIdx = idx;
    box.classList.remove('hidden');
    txt.style.animation='none'; void txt.offsetWidth;
    txt.style.animation='letterReveal 0.8s cubic-bezier(0.16,1,0.3,1) both';
    txt.textContent = messages[idx];
  });
})();

/* ══════════════════════════════════════════════════════════
   FEATURE 4: STAR MAP
══════════════════════════════════════════════════════════ */
(function initStarMap() {
  const canvas = $('starmap-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const popup = $('star-popup');
  const popupText = $('star-popup-text');
  const popupClose = $('star-popup-close');

  const memories = [
    "The night you first smiled at me 💫",
    "Our first late-night conversation that never wanted to end 🌙",
    "The moment I knew you were the one ❤️",
    "Dancing in the kitchen to our favourite song 🎵",
    "Every road trip with your hand in mine 🚗",
    "The look you gave me on our wedding day 💍",
    "Waking up next to you, every single morning 🌅",
    "Your laugh that makes everything okay 😊",
    "The first time you said 'I love you' back 🌸",
    "Every ordinary Tuesday that felt extraordinary with you ✨",
    "Watching the sunset together, in comfortable silence 🌇",
    "The way you hold my hand when I'm worried 🤝"
  ];

  const stars = [];
  function setup() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    stars.length = 0;
    // Background stars
    for(let i=0;i<120;i++) stars.push({
      x:Math.random()*canvas.width, y:Math.random()*canvas.height,
      r:0.5+Math.random()*1.5, twinkle:Math.random()*Math.PI*2, speed:0.02+Math.random()*0.04,
      memory:null, glow:false
    });
    // Memory stars
    memories.forEach((m,i)=>{
      stars.push({
        x:30+Math.random()*(canvas.width-60), y:30+Math.random()*(canvas.height-60),
        r:4+Math.random()*5, twinkle:Math.random()*Math.PI*2, speed:0.03+Math.random()*0.02,
        memory:m, glow:true, color:['#f8a5c2','#a29bfe','#fdcb6e','#fd79a8'][i%4]
      });
    });
  }
  setup();
  window.addEventListener('resize',()=>{ setTimeout(setup,100); });

  let activePopup = null;
  (function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // deep space gradient
    const grad=ctx.createRadialGradient(canvas.width/2,canvas.height/2,0,canvas.width/2,canvas.height/2,canvas.width*0.8);
    grad.addColorStop(0,'#0e0520'); grad.addColorStop(1,'#020008');
    ctx.fillStyle=grad; ctx.fillRect(0,0,canvas.width,canvas.height);

    stars.forEach(s=>{
      s.twinkle+=s.speed;
      const alpha=0.4+0.6*Math.abs(Math.sin(s.twinkle));
      ctx.beginPath();
      if(s.glow){
        ctx.shadowBlur=12; ctx.shadowColor=s.color;
        ctx.fillStyle=s.color; ctx.globalAlpha=alpha;
        ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      } else {
        ctx.shadowBlur=0; ctx.fillStyle='#fff'; ctx.globalAlpha=alpha*0.7;
        ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      }
      ctx.fill();
      ctx.shadowBlur=0; ctx.globalAlpha=1;
    });
    requestAnimationFrame(draw);
  })();

  canvas.addEventListener('click',e=>{
    const rect=canvas.getBoundingClientRect();
    const mx=(e.clientX-rect.left)*(canvas.width/rect.width);
    const my=(e.clientY-rect.top)*(canvas.height/rect.height);
    const hit=stars.find(s=>s.memory&&Math.hypot(s.x-mx,s.y-my)<s.r+12);
    if(hit){
      const px=(hit.x/canvas.width*100).toFixed(1)+'%';
      const py=(hit.y/canvas.height*100).toFixed(1)+'%';
      popup.style.left=px; popup.style.top=py;
      popupText.textContent=hit.memory;
      popup.classList.remove('hidden'); popup.classList.add('visible');
      activePopup=hit;
    }
  });
  popupClose.addEventListener('click',()=>{ popup.classList.add('hidden'); popup.classList.remove('visible'); });
})();

/* ══════════════════════════════════════════════════════════
   FEATURE 5: HEART CATCH GAME
══════════════════════════════════════════════════════════ */
(function initGame() {
  const arena   = $('game-arena');
  const startOv = $('game-start-overlay');
  const endOv   = $('game-end-overlay');
  const startBtn= $('game-start-btn');
  const restBtn = $('game-restart-btn');
  const scoreEl = $('game-score');
  const timerEl = $('game-timer');
  const livesEl = $('game-lives');
  const endMsg  = $('game-end-msg');
  const finalSc = $('game-final-score');

  let score=0, timeLeft=20, lives=3, running=false, spawnId, tickId, hearts=[];
  const emojis=['❤️','💕','💖','🩷','💗'];

  function reset(){
    score=0; timeLeft=20; lives=3; hearts=[];
    scoreEl.textContent=0; timerEl.textContent=20; livesEl.textContent='❤️❤️❤️';
    arena.querySelectorAll('.game-heart').forEach(h=>h.remove());
  }

  function start(){
    reset();
    startOv.classList.add('hidden');
    endOv.classList.add('hidden');
    running=true;
    spawnId=setInterval(spawnHeart, 700);
    tickId=setInterval(tick,1000);
  }

  function end(){
    running=false;
    clearInterval(spawnId); clearInterval(tickId);
    arena.querySelectorAll('.game-heart').forEach(h=>h.remove());
    endMsg.textContent = score>=15 ? 'You caught my heart forever ❤️' :
                         score>=8  ? 'So close… my heart was almost yours 💕' :
                                     'My heart keeps slipping away… try again? 🌸';
    finalSc.textContent = `Score: ${score} hearts caught`;
    endOv.classList.remove('hidden');
  }

  function tick(){
    if(!running) return;
    timeLeft--;
    timerEl.textContent=timeLeft;
    if(timeLeft<=0) end();
  }

  function spawnHeart(){
    if(!running) return;
    const h=document.createElement('div');
    h.className='game-heart';
    h.textContent=emojis[Math.floor(Math.random()*emojis.length)];
    const aW=arena.offsetWidth;
    h.style.left=(10+Math.random()*(aW-60))+'px';
    const dur=2.5+Math.random()*2;
    h.style.animationDuration=dur+'s';
    h.style.fontSize=(1.5+Math.random()*1.2)+'rem';
    arena.appendChild(h);
    h.addEventListener('click',()=>catchHeart(h));
    const tid=setTimeout(()=>{ if(h.parentElement){ h.remove(); if(running&&lives>0){ lives--; livesEl.textContent='❤️'.repeat(lives); if(lives<=0)end(); } }}, dur*1000);
    hearts.push({el:h,tid});
  }

  function catchHeart(h){
    if(!running) return;
    score++; scoreEl.textContent=score;
    h.classList.add('caught');
    setTimeout(()=>h.remove(),400);
  }

  startBtn.addEventListener('click',start);
  restBtn.addEventListener('click',start);
})();

/* ══════════════════════════════════════════════════════════
   FEATURE 6: HIDDEN MESSAGES
══════════════════════════════════════════════════════════ */
(function initHidden() {
  document.querySelectorAll('.hidden-heart').forEach(el=>{
    el.addEventListener('click',()=>showToast(el.dataset.msg||'You found a hidden love note 💕'));
  });
  document.querySelectorAll('.polaroid[data-hidden-msg]').forEach(p=>{
    p.addEventListener('dblclick',()=>showToast(p.dataset.hiddenMsg));
  });
  document.querySelectorAll('.timeline-dot.hidden-heart').forEach(el=>{
    el.addEventListener('click',e=>{
      e.stopPropagation();
      showToast(el.dataset.msg||'A secret moment ❤️');
    });
  });
})();

/* ══════════════════════════════════════════════════════════
   FEATURE 7: RELATIONSHIP TIME COUNTER
══════════════════════════════════════════════════════════ */
(function initTimeCounter() {
  const start = new Date('2020-01-01T00:00:00'); // ← Change to actual anniversary date
  let animated=false;

  function calc(){
    const now=new Date();
    const diff=now-start;
    const totalDays=Math.floor(diff/86400000);
    const years=Math.floor(totalDays/365);
    const months=Math.floor((totalDays%365)/30);
    const days=totalDays%30;
    const hours=Math.floor((diff%86400000)/3600000);
    return {years,months,days,hours};
  }

  function animateNum(el,target,dur=1200){
    const start=0, startTime=performance.now();
    function step(now){
      const p=Math.min((now-startTime)/dur,1);
      const eased=1-Math.pow(1-p,3);
      el.textContent=Math.round(eased*target);
      el.classList.add('counting');
      if(p<1) requestAnimationFrame(step);
      else { el.textContent=target; el.classList.remove('counting'); }
    }
    requestAnimationFrame(step);
  }

  const obs=new IntersectionObserver(entries=>{
    if(entries[0].isIntersecting&&!animated){
      animated=true;
      const {years,months,days,hours}=calc();
      setTimeout(()=>animateNum($('tc-years'),years),0);
      setTimeout(()=>animateNum($('tc-months'),months),200);
      setTimeout(()=>animateNum($('tc-days'),days),400);
      setTimeout(()=>animateNum($('tc-hours'),hours),600);
      obs.disconnect();
    }
  },{threshold:0.3});
  const sec=$('time-counter'); if(sec) obs.observe(sec);
})();

/* ══════════════════════════════════════════════════════════
   FEATURE 8: NAME REVEAL MOMENT
══════════════════════════════════════════════════════════ */
(function initNameReveal() {
  const overlay  = $('name-reveal-overlay');
  const closeBtn = $('close-reveal-btn');
  const trigBtn  = $('name-reveal-btn');
  const fwCanvas = $('reveal-fireworks-canvas');
  const fctx     = fwCanvas.getContext('2d');
  let fwRunning  = false, fwPieces = [];

  function resizeFW(){ fwCanvas.width=window.innerWidth; fwCanvas.height=window.innerHeight; }
  resizeFW(); window.addEventListener('resize',resizeFW);

  function launchFW(){
    fwRunning=true; fwPieces=[];
    const colors=['#f8a5c2','#e84393','#a29bfe','#fdcb6e','#fd79a8','#fff'];
    for(let b=0;b<8;b++){
      const bx=100+Math.random()*(fwCanvas.width-200);
      const by=60+Math.random()*(fwCanvas.height*0.6);
      for(let i=0;i<24;i++){
        const a=(i/24)*Math.PI*2;
        const sp=3+Math.random()*5;
        fwPieces.push({x:bx,y:by,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,
          alpha:1,color:colors[Math.floor(Math.random()*colors.length)],size:3+Math.random()*4});
      }
    }
    animFW();
  }
  function animFW(){
    if(!fwRunning) return;
    fctx.clearRect(0,0,fwCanvas.width,fwCanvas.height);
    fwPieces.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy; p.vy+=0.08; p.alpha-=0.012;
      if(p.alpha<=0) return;
      fctx.save(); fctx.globalAlpha=p.alpha; fctx.fillStyle=p.color;
      fctx.shadowBlur=8; fctx.shadowColor=p.color;
      fctx.beginPath(); fctx.arc(p.x,p.y,p.size,0,Math.PI*2); fctx.fill();
      fctx.restore();
    });
    fwPieces=fwPieces.filter(p=>p.alpha>0);
    if(fwPieces.length>0) requestAnimationFrame(animFW);
    else fwRunning=false;
  }

  function openReveal(){
    overlay.classList.remove('hidden');
    overlay.setAttribute('aria-hidden','false');
    launchFW();
    setTimeout(launchFW,1200); setTimeout(launchFW,2400);
  }
  function closeReveal(){
    overlay.classList.add('hidden');
    overlay.setAttribute('aria-hidden','true');
    fwRunning=false; fctx.clearRect(0,0,fwCanvas.width,fwCanvas.height);
  }

  if(trigBtn) trigBtn.addEventListener('click',openReveal);
  if(closeBtn) closeBtn.addEventListener('click',closeReveal);
  overlay.addEventListener('click',e=>{ if(e.target===overlay) closeReveal(); });
})();

/* ══════════════════════════════════════════════════════════
   FEATURE 9: FINAL SURPRISE
══════════════════════════════════════════════════════════ */
(function initFinalSurprise() {
  const finalBtn = $('final-surprise-btn');
  const overlay  = $('final-overlay');
  const closeBtn = $('close-final-btn');
  const line1    = $('final-line1');
  const line2    = $('final-line2');
  const msgBox   = $('final-message-box');

  if(!finalBtn) return;

  // Reveal after scroll
  const obs=new IntersectionObserver(entries=>{
    if(entries[0].isIntersecting){ finalBtn.style.animation='fadeIn 1s ease both'; finalBtn.style.opacity='1'; obs.disconnect(); }
  },{threshold:0.5});
  obs.observe(finalBtn);

  finalBtn.addEventListener('click',()=>{
    overlay.classList.remove('hidden');
    overlay.setAttribute('aria-hidden','false');
    line1.classList.remove('show'); line2.classList.remove('show'); msgBox.classList.add('hidden');
    setTimeout(()=>line1.classList.add('show'),500);
    setTimeout(()=>line2.classList.add('show'),2500);
    setTimeout(()=>{ line1.style.opacity='0'; line2.style.opacity='0'; line1.style.transition='opacity 1s'; line2.style.transition='opacity 1s'; },5000);
    setTimeout(()=>{ line1.style.display='none'; line2.style.display='none'; msgBox.classList.remove('hidden'); },6200);
    // Set text
    line1.textContent='This is not just a website…';
    line2.textContent='This is my heart.';
  });

  if(closeBtn) closeBtn.addEventListener('click',()=>{
    overlay.classList.add('hidden');
    line1.style.display=''; line2.style.display='';
    line1.style.opacity=''; line2.style.opacity='';
    line1.classList.remove('show'); line2.classList.remove('show');
    msgBox.classList.add('hidden');
  });
  overlay.addEventListener('click',e=>{ if(e.target===overlay) closeBtn.click(); });
})();

/* ══════════════════════════════════════════════════════════
   FEATURE 10: SCROLL SYNC BACKGROUND
══════════════════════════════════════════════════════════ */
(function initScrollSync() {
  const palette=[
    {r:26,g:10,b:15},   // hero dark
    {r:43,g:13,b:30},   // message
    {r:30,g:10,b:22},   // gallery
    {r:14,g:5,b:32},    // starmap
    {r:26,g:10,b:15},   // timeline
    {r:26,g:0,b:16},    // game
    {r:13,g:2,b:8},     // countdown
    {r:10,g:0,b:8},     // footer
  ];
  const sections=['hero','message','gallery','starmap','timeline','game-section','countdown','footer'];

  function lerp(a,b,t){ return Math.round(a+(b-a)*t); }

  window.addEventListener('scroll',()=>{
    const sy=window.scrollY;
    const wh=window.innerHeight;
    const total=document.body.scrollHeight-wh;
    const prog=Math.min(sy/total,1)*(palette.length-1);
    const idx=Math.floor(prog);
    const t=prog-idx;
    const c1=palette[idx]||palette[palette.length-1];
    const c2=palette[Math.min(idx+1,palette.length-1)];
    document.body.style.backgroundColor=
      `rgb(${lerp(c1.r,c2.r,t)},${lerp(c1.g,c2.g,t)},${lerp(c1.b,c2.b,t)})`;
  });
})();

/* ══════════════════════════════════════════════════════════
   FEATURE 11: NAME GLOW (already CSS-driven)
   Ensure all .name-glow spans are interactive
══════════════════════════════════════════════════════════ */
document.querySelectorAll('.name-glow').forEach(el=>{
  el.addEventListener('mouseenter',()=>{
    el.style.textShadow='0 0 40px rgba(248,165,194,1),0 0 100px rgba(232,67,147,1),0 0 180px rgba(192,57,43,0.8)';
    el.style.transition='text-shadow 0.3s';
  });
  el.addEventListener('mouseleave',()=>{ el.style.textShadow=''; });
});

/* ── Also reveal final-surprise-btn via AOS observer ──── */
const fsBtn=$('final-surprise-btn');
if(fsBtn){
  const o=new IntersectionObserver(e=>{
    if(e[0].isIntersecting){fsBtn.style.opacity='1';o.disconnect();}
  },{threshold:0.4});
  o.observe(fsBtn);
}
