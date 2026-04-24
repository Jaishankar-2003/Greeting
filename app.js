/* ═══════════════════════════════════════════════════════════
   app.js — Birthday Love Experience
   Jaishankar → Krithika
═══════════════════════════════════════════════════════════ */

/* ─── Cursor ────────────────────────────────────────────── */
const cursor = document.getElementById('cursor');
const trailContainer = document.getElementById('cursor-trail-container');
let mx = -200, my = -200;
let heartClickCount = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  spawnTrailHeart(mx, my);
});

document.addEventListener('mousedown', () => cursor.classList.add('clicking'));
document.addEventListener('mouseup',   () => cursor.classList.remove('clicking'));

let lastTrail = 0;
function spawnTrailHeart(x, y) {
  const now = Date.now();
  if (now - lastTrail < 70) return;
  lastTrail = now;
  const el = document.createElement('div');
  el.className = 'cursor-heart';
  el.style.left = x + 'px';
  el.style.top  = y + 'px';
  el.textContent = ['❤️','🩷','💕','💖','✨'][Math.floor(Math.random()*5)];
  trailContainer.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

/* ─── Easter Egg: click cursor 5× for secret ───────────── */
document.addEventListener('click', e => {
  if (e.target === cursor || e.target.closest('#cursor')) return;
  // count clicks on hero name
});
const heroName = document.querySelector('.hero-name');
heroName.style.cursor = 'none';
heroName.addEventListener('click', () => {
  heartClickCount++;
  if (heartClickCount === 5) {
    showEasterEgg();
    heartClickCount = 0;
  }
});

function showEasterEgg() {
  const el = document.createElement('div');
  el.style.cssText = `
    position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
    background:rgba(30,5,20,0.95); border:1px solid rgba(255,255,255,0.2);
    backdrop-filter:blur(20px); border-radius:20px; padding:2.5rem 3rem;
    z-index:5000; text-align:center; max-width:380px;
    animation:surpriseBoxIn 0.6s cubic-bezier(0.16,1,0.3,1) both;
    font-family:'Cormorant Garamond',serif;
  `;
  el.innerHTML = `
    <div style="font-size:3rem;margin-bottom:1rem">🌹</div>
    <h3 style="font-family:'Great Vibes',cursive;font-size:2.5rem;color:#f8a5c2;margin-bottom:1rem">Secret Found!</h3>
    <p style="color:rgba(255,245,247,0.9);font-style:italic;font-size:1.1rem;line-height:1.8">
      "I hid this just for you, because I know you — curious, magical, mine. You found it. Just like you found my heart."
    </p>
    <button onclick="this.parentElement.remove()" style="
      margin-top:1.5rem;background:linear-gradient(135deg,#e84393,#c0392b);
      border:none;border-radius:50px;color:#fff;padding:0.6rem 1.8rem;
      font-size:0.95rem;cursor:none;
    ">Close 💕</button>
  `;
  document.body.appendChild(el);
  setTimeout(() => { if (el.parentElement) el.remove(); }, 8000);
}

/* ─── Particle Canvas (Hero) ────────────────────────────── */
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let W, H;

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(true); }
  reset(init = false) {
    this.x  = Math.random() * W;
    this.y  = init ? Math.random() * H : H + 20;
    this.vy = -(0.4 + Math.random() * 1.2);
    this.vx = (Math.random() - 0.5) * 0.5;
    this.size  = 4 + Math.random() * 8;
    this.alpha = 0;
    this.targetAlpha = 0.3 + Math.random() * 0.5;
    this.emoji = ['❤️','🩷','💕','✨','🌸','💫'][Math.floor(Math.random()*6)];
    this.wobble = Math.random() * Math.PI * 2;
    this.wobbleSpeed = 0.02 + Math.random() * 0.03;
  }
  update() {
    this.alpha = Math.min(this.alpha + 0.008, this.targetAlpha);
    this.wobble += this.wobbleSpeed;
    this.x += this.vx + Math.sin(this.wobble) * 0.4;
    this.y += this.vy;
    if (this.y < -40) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.font = `${this.size}px serif`;
    ctx.fillText(this.emoji, this.x, this.y);
    ctx.restore();
  }
}

for (let i = 0; i < 50; i++) particles.push(new Particle());

/* Mouse repulsion */
let pmx = W / 2, pmy = H / 2;
document.addEventListener('mousemove', e => { pmx = e.clientX; pmy = e.clientY; });

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  for (const p of particles) {
    const dx = p.x - pmx, dy = p.y - pmy;
    const dist = Math.sqrt(dx*dx + dy*dy);
    if (dist < 100) {
      p.x += (dx / dist) * 1.5;
      p.y += (dy / dist) * 1.5;
    }
    p.update();
    p.draw();
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ─── Floating Hearts (Hero layer) ─────────────────────── */
const hero = document.getElementById('hero');
function spawnFloatingHeart() {
  const h = document.createElement('div');
  h.className = 'floating-heart';
  h.textContent = ['❤️','🩷','💕','💖','🌸'][Math.floor(Math.random()*5)];
  h.style.left = Math.random() * 100 + '%';
  h.style.bottom = '-60px';
  const dur = 8 + Math.random() * 8;
  h.style.animationDuration = dur + 's';
  h.style.animationDelay    = (Math.random() * 4) + 's';
  h.style.fontSize = (0.8 + Math.random() * 1.4) + 'rem';
  hero.appendChild(h);
  setTimeout(() => h.remove(), (dur + 4) * 1000);
}
setInterval(spawnFloatingHeart, 900);

/* ─── Typing Animation ──────────────────────────────────── */
const typedEl = document.getElementById('typed-text');
const fullMessage = `My dearest Krithika, every year you grow more beautiful — not just in face, but in spirit, in grace, in the warmth you carry into every room. On your birthday, I want you to know that loving you is the greatest privilege of my life. You are my peace in chaos, my joy in stillness, my reason to be better every single day.`;

let typedIndex = 0;
let typingStarted = false;

function typeMessage() {
  if (typedIndex < fullMessage.length) {
    typedEl.textContent += fullMessage[typedIndex];
    typedIndex++;
    const delay = fullMessage[typedIndex - 1] === ',' || fullMessage[typedIndex - 1] === '.' ? 280 :
                  fullMessage[typedIndex - 1] === ' ' ? 40 : 35;
    setTimeout(typeMessage, delay);
  } else {
    document.getElementById('read-more-btn').classList.remove('hidden');
  }
}

/* ─── Read More ─────────────────────────────────────────── */
const readMoreBtn = document.getElementById('read-more-btn');
const readMoreContainer = document.getElementById('read-more-container');
readMoreBtn.classList.add('hidden');
readMoreBtn.addEventListener('click', () => {
  readMoreContainer.classList.remove('hidden');
  setTimeout(() => readMoreContainer.classList.add('open'), 10);
});

/* ─── Voice Playback ────────────────────────────────────── */
const voiceBtn = document.getElementById('voice-btn');
voiceBtn.addEventListener('click', () => {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(
    'My dearest Krithika. Every year you grow more beautiful — not just in face, but in spirit, in grace, in the warmth you carry into every room. Loving you is the greatest privilege of my life. Happy Birthday, my love.'
  );
  utter.rate  = 0.82;
  utter.pitch = 1.05;
  const voices = window.speechSynthesis.getVoices();
  const female = voices.find(v => v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('samantha') || v.name.toLowerCase().includes('victoria'));
  if (female) utter.voice = female;
  window.speechSynthesis.speak(utter);
  voiceBtn.textContent = '🔊 Speaking...';
  utter.onend = () => { voiceBtn.textContent = '🔊 Hear My Heart'; };
});

/* ─── Lightbox (Polaroids) ──────────────────────────────── */
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lightbox-img');
const lbCap    = document.getElementById('lightbox-caption');
const lbClose  = document.getElementById('lightbox-close');

document.querySelectorAll('.polaroid').forEach(p => {
  p.addEventListener('click', () => {
    const bg = p.querySelector('.polaroid-img').style.background;
    lbImg.style.background = bg;
    lbCap.textContent = p.dataset.caption;
    lightbox.classList.remove('hidden');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});
lbClose.addEventListener('click', closeLightbox);
lightbox.querySelector('.lightbox-overlay').addEventListener('click', closeLightbox);
function closeLightbox() {
  lightbox.classList.add('hidden');
  lightbox.setAttribute('aria-hidden', 'true');
}

/* ─── Surprise Overlay ──────────────────────────────────── */
const surpriseBtn     = document.getElementById('open-surprise-btn');
const surpriseOverlay = document.getElementById('surprise-overlay');
const closeSurpriseBtn = document.getElementById('close-surprise-btn');
const confettiCanvas  = document.getElementById('confetti-canvas');
const surpriseHearts  = document.getElementById('surprise-hearts');

surpriseBtn.addEventListener('click', openSurprise);
closeSurpriseBtn.addEventListener('click', closeSurprise);
surpriseOverlay.addEventListener('click', e => {
  if (e.target === surpriseOverlay) closeSurprise();
});

function openSurprise() {
  surpriseOverlay.classList.remove('hidden');
  surpriseOverlay.classList.add('show');
  surpriseHearts.textContent = '❤️ 🌹 💕 🌸 💖 ✨';
  launchConfetti();
}
function closeSurprise() {
  surpriseOverlay.classList.add('hidden');
  surpriseOverlay.classList.remove('show');
  stopConfetti();
}

/* Confetti */
const cctx = confettiCanvas.getContext('2d');
let confettiPieces = [];
let confettiRunning = false;

function resizeConfetti() {
  confettiCanvas.width  = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
resizeConfetti();
window.addEventListener('resize', resizeConfetti);

function launchConfetti() {
  confettiRunning = true;
  confettiPieces = [];
  for (let i = 0; i < 120; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: -20 - Math.random() * 200,
      vx: (Math.random() - 0.5) * 4,
      vy: 2 + Math.random() * 4,
      size: 6 + Math.random() * 10,
      color: ['#f8a5c2','#e84393','#a29bfe','#fdcb6e','#fff','#fd79a8'][Math.floor(Math.random()*6)],
      rot: Math.random() * 360,
      rotV: (Math.random() - 0.5) * 6,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
    });
  }
  animateConfetti();
}

function animateConfetti() {
  if (!confettiRunning) return;
  cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  for (const p of confettiPieces) {
    p.x  += p.vx;
    p.y  += p.vy;
    p.rot += p.rotV;
    cctx.save();
    cctx.translate(p.x, p.y);
    cctx.rotate(p.rot * Math.PI / 180);
    cctx.fillStyle = p.color;
    cctx.globalAlpha = 0.88;
    if (p.shape === 'rect') {
      cctx.fillRect(-p.size/2, -p.size/4, p.size, p.size/2);
    } else {
      cctx.beginPath();
      cctx.arc(0, 0, p.size/2, 0, Math.PI*2);
      cctx.fill();
    }
    cctx.restore();
    if (p.y > confettiCanvas.height + 20) {
      p.y = -20;
      p.x = Math.random() * confettiCanvas.width;
    }
  }
  requestAnimationFrame(animateConfetti);
}
function stopConfetti() {
  confettiRunning = false;
  cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
}

/* ─── Footer Hearts Canvas ──────────────────────────────── */
const footerCanvas = document.getElementById('footer-hearts-canvas');
const fctx = footerCanvas.getContext('2d');
let footerHearts = [];

function resizeFooter() {
  footerCanvas.width  = footerCanvas.offsetWidth;
  footerCanvas.height = footerCanvas.offsetHeight;
}

const footerObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    resizeFooter();
    initFooterHearts();
    animateFooterHearts();
    footerObs.disconnect();
  }
});
footerObs.observe(document.getElementById('footer'));

function initFooterHearts() {
  for (let i = 0; i < 30; i++) {
    footerHearts.push({
      x: Math.random() * footerCanvas.width,
      y: Math.random() * footerCanvas.height,
      vy: -(0.3 + Math.random() * 0.8),
      size: 10 + Math.random() * 18,
      alpha: Math.random() * 0.5,
      emoji: ['❤️','🩷','💕'][Math.floor(Math.random()*3)],
    });
  }
}

function animateFooterHearts() {
  fctx.clearRect(0, 0, footerCanvas.width, footerCanvas.height);
  for (const h of footerHearts) {
    h.y  += h.vy;
    h.alpha = Math.max(0, Math.min(0.6, h.alpha));
    fctx.save();
    fctx.globalAlpha = h.alpha;
    fctx.font = h.size + 'px serif';
    fctx.fillText(h.emoji, h.x, h.y);
    fctx.restore();
    if (h.y < -30) {
      h.y = footerCanvas.height + 10;
      h.x = Math.random() * footerCanvas.width;
    }
  }
  requestAnimationFrame(animateFooterHearts);
}

/* ─── Countdown ─────────────────────────────────────────── */
function updateCountdown() {
  const now = new Date();
  // Next birthday: April 24 (change month/day to Krithika's actual birthday if known)
  let next = new Date(now.getFullYear(), 3, 24); // April = month 3 (0-indexed)
  if (now >= next) next = new Date(now.getFullYear() + 1, 3, 24);
  const diff = next - now;
  const days  = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins  = Math.floor((diff % 3600000)  / 60000);
  const secs  = Math.floor((diff % 60000)    / 1000);
  document.getElementById('cd-days').textContent  = String(days).padStart(3,'0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2,'0');
  document.getElementById('cd-mins').textContent  = String(mins).padStart(2,'0');
  document.getElementById('cd-secs').textContent  = String(secs).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ─── Scroll Reveal (AOS) ───────────────────────────────── */
const scrollEls = document.querySelectorAll('.aos-fade-up, .aos-timeline');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // stagger siblings
      const siblings = [...entry.target.parentElement.querySelectorAll('.aos-fade-up')];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('in-view');
        if (!typingStarted && entry.target === typedEl.closest('.glass-card')) {
          typingStarted = true;
          setTimeout(typeMessage, 400);
        }
      }, idx * 80);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

scrollEls.forEach(el => revealObs.observe(el));

// Typing starts when message card is visible
const msgCard = document.querySelector('.message-card');
const typingObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !typingStarted) {
    typingStarted = true;
    setTimeout(typeMessage, 600);
    typingObs.disconnect();
  }
}, { threshold: 0.3 });
typingObs.observe(msgCard);

/* ─── Music (Web Audio oscillator as fallback) ──────────── */
const musicBtn  = document.getElementById('music-btn');
const musicIcon = document.getElementById('music-icon');
let audioCtx = null;
let musicNodes = [];
let musicOn = false;

function buildTone() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  stopTone();
  // Gentle chord: root + fifth + octave pads
  const freqs = [261.63, 329.63, 392.00, 523.25]; // C4 E4 G4 C5
  const master = audioCtx.createGain();
  master.gain.setValueAtTime(0, audioCtx.currentTime);
  master.gain.linearRampToValueAtTime(0.06, audioCtx.currentTime + 2);
  master.connect(audioCtx.destination);

  freqs.forEach(freq => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.value = 0.04;
    osc.connect(gain);
    gain.connect(master);
    osc.start();
    musicNodes.push(osc, gain);
  });
  musicNodes.push(master);
}

function stopTone() {
  musicNodes.forEach(n => { try { n.stop ? n.stop() : n.disconnect(); } catch(e){} });
  musicNodes = [];
}

musicBtn.addEventListener('click', () => {
  musicOn = !musicOn;
  if (musicOn) {
    buildTone();
    musicIcon.textContent = '🔇';
  } else {
    if (audioCtx) {
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.06, audioCtx.currentTime);
      g.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.5);
      setTimeout(stopTone, 1600);
    }
    musicIcon.textContent = '🎵';
  }
});

/* ─── Parallax on scroll ────────────────────────────────── */
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.transform = `translateY(${sy * 0.35}px)`;
    heroContent.style.opacity   = Math.max(0, 1 - sy / 500);
  }
});

/* ─── Page-load fireworks ───────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    for (let i = 0; i < 6; i++) {
      setTimeout(() => spawnFirework(), i * 350);
    }
  }, 1800);
});

function spawnFirework() {
  const colors = ['#f8a5c2','#e84393','#a29bfe','#fdcb6e','#fd79a8','#fff'];
  const x = 15 + Math.random() * 70;
  const y = 10 + Math.random() * 40;
  for (let i = 0; i < 16; i++) {
    const spark = document.createElement('div');
    const angle = (i / 16) * 360;
    const dist  = 40 + Math.random() * 60;
    const color = colors[Math.floor(Math.random()*colors.length)];
    spark.style.cssText = `
      position:fixed;left:${x}vw;top:${y}vh;
      width:6px;height:6px;border-radius:50%;
      background:${color};
      z-index:9990;pointer-events:none;
      box-shadow:0 0 6px ${color};
      animation:spark 0.9s ease-out forwards;
      --dx:${Math.cos(angle*Math.PI/180)*dist}px;
      --dy:${Math.sin(angle*Math.PI/180)*dist}px;
    `;
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 950);
  }
}

// Inject keyframe for spark
const style = document.createElement('style');
style.textContent = `
@keyframes spark {
  0%   { opacity:1; transform:translate(0,0) scale(1); }
  100% { opacity:0; transform:translate(var(--dx),var(--dy)) scale(0.2); }
}`;
document.head.appendChild(style);

/* ─── Keyboard: Escape closes overlays ─────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeSurprise();
    closeLightbox();
  }
});
