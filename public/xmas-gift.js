/* ===== Assignment With Me — Christmas Red Snow Bursts + 5-Stage Santa Gift Reveal ===== */
(() => {
  const SESSION_KEY = "awm_xmas_gift_seen_v1";
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =====================================================================
     1. FULL-PAGE AMBIENT SNOW + CLICK/TAP CRYSTAL & GOLD SNOW BURST
     ===================================================================== */
  const pageCanvas = document.getElementById("xmasPageSnow");
  if (pageCanvas && !reducedMotion) {
    const pctx = pageCanvas.getContext("2d");
    let pw = 0, ph = 0;
    const resizePage = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      pw = window.innerWidth;
      ph = window.innerHeight;
      pageCanvas.width = pw * dpr;
      pageCanvas.height = ph * dpr;
      pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener("resize", resizePage, { passive: true });
    resizePage();

    const pFlakes = Array.from({ length: 42 }, () => ({
      x: Math.random() * pw,
      y: Math.random() * ph,
      r: Math.random() * 2.4 + 1.0,
      vy: Math.random() * 0.75 + 0.3,
      vx: (Math.random() - 0.5) * 0.32,
      a: Math.random() * 0.5 + 0.25,
      gold: Math.random() < 0.22
    }));
    const pBursts = [];

    const spawnCrystalBurst = (cx, cy, count = 24) => {
      const palette = ["#FFFFFF", "#E8F6FF", "#FFF3C4", "#E4BE67", "#FFE694"];
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const spd = Math.random() * 4.8 + 1.8;
        pBursts.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.4,
          r: Math.random() * 3.8 + 1.8,
          life: 1,
          decay: Math.random() * 0.018 + 0.014,
          color: palette[i % palette.length],
          star: i % 3 === 0
        });
      }
    };

    const drawPageSnow = () => {
      pctx.clearRect(0, 0, pw, ph);
      for (const f of pFlakes) {
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.y * 0.012) * 0.25;
        if (f.y > ph + 6) { f.y = -6; f.x = Math.random() * pw; }
        if (f.x > pw + 6) f.x = -6;
        if (f.x < -6) f.x = pw + 6;
        pctx.beginPath();
        pctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        pctx.fillStyle = f.gold ? `rgba(228, 190, 103, ${f.a})` : `rgba(255, 252, 245, ${f.a})`;
        pctx.fill();
      }
      for (let i = pBursts.length - 1; i >= 0; i--) {
        const b = pBursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.09;
        b.vx *= 0.98;
        b.life -= b.decay;
        if (b.life <= 0) { pBursts.splice(i, 1); continue; }
        pctx.save();
        pctx.globalAlpha = b.life;
        pctx.fillStyle = b.color;
        if (b.star) {
          pctx.translate(b.x, b.y);
          pctx.rotate(b.life * 4);
          pctx.fillRect(-b.r, -b.r * 0.28, b.r * 2, b.r * 0.56);
          pctx.fillRect(-b.r * 0.28, -b.r, b.r * 0.56, b.r * 2);
        } else {
          pctx.beginPath();
          pctx.arc(b.x, b.y, b.r * 0.72, 0, Math.PI * 2);
          pctx.fill();
        }
        pctx.restore();
      }
      requestAnimationFrame(drawPageSnow);
    };
    requestAnimationFrame(drawPageSnow);

    document.addEventListener("pointerdown", (e) => {
      const rootEl = document.getElementById("xmasRoot");
      if (rootEl && rootEl.classList.contains("is-open")) return;
      spawnCrystalBurst(e.clientX, e.clientY, 22);
    }, { passive: true });
  }

  /* =====================================================================
     2. INTERACTIVE 5-STAGE SANTA GIFT-REVEAL EXPERIENCE
     ===================================================================== */
  const root = document.getElementById("xmasRoot");
  if (!root) return;

  const speech = document.getElementById("santaSpeech");
  const speechText = document.getElementById("speechText");
  const speechSub = document.getElementById("speechSub");
  const actionDock = document.getElementById("stageActionDock");
  const soundBtn = document.getElementById("soundToggleBtn");
  const soundIcon = document.getElementById("soundIcon");
  const soundLabel = document.getElementById("soundLabel");
  const stageDots = document.querySelectorAll(".stage-dot");
  const stageStars = document.getElementById("stageStars");
  const toastEl = document.getElementById("toast");

  let timers = [];
  let isMuted = false;
  let audioCtx = null;

  if (stageStars) {
    for (let i = 0; i < 24; i++) {
      const s = document.createElement("span");
      s.className = "stage-star";
      const size = (Math.random() * 3.2 + 2).toFixed(1);
      s.style.cssText = `width:${size}px;height:${size}px;left:${(Math.random() * 94 + 3).toFixed(1)}%;top:${(Math.random() * 58 + 4).toFixed(1)}%;animation-delay:${(Math.random() * 3).toFixed(2)}s;animation-duration:${(Math.random() * 2 + 2).toFixed(2)}s;`;
      stageStars.appendChild(s);
    }
  }

  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  function setDots(num) {
    stageDots.forEach((d, idx) => d.classList.toggle("active", idx < num));
  }
  function schedule(fn, ms) {
    const id = setTimeout(fn, ms);
    timers.push(id);
    return id;
  }
  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  /* Zero-dependency Web Audio Engine (autoplay-safe) */
  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }
  function playBellNote(freq, startOffset, duration = 0.55, volume = 0.14) {
    if (isMuted || !audioCtx) return;
    const now = audioCtx.currentTime + startOffset;
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc1.type = "sine";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2.01, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(audioCtx.destination);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.02);
    osc2.stop(now + duration + 0.02);
  }
  function playSleighJingle(offset = 0) {
    [2637, 3136, 3520, 4186].forEach((f, i) => playBellNote(f, offset + i * 0.055, 0.28, 0.045));
  }
  function playHoHoHo() {
    if (isMuted || !audioCtx) return;
    [
      { t: 0.0, f: 146, end: 118, dur: 0.22 },
      { t: 0.30, f: 138, end: 112, dur: 0.22 },
      { t: 0.60, f: 132, end: 100, dur: 0.30 }
    ].forEach((s) => {
      const now = audioCtx.currentTime + s.t;
      const osc = audioCtx.createOscillator();
      const oscSub = audioCtx.createOscillator();
      const f1 = audioCtx.createBiquadFilter();
      const f2 = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();
      osc.type = "sawtooth";
      oscSub.type = "triangle";
      osc.frequency.setValueAtTime(s.f, now);
      osc.frequency.exponentialRampToValueAtTime(s.end, now + s.dur);
      oscSub.frequency.setValueAtTime(s.f * 0.5, now);
      oscSub.frequency.exponentialRampToValueAtTime(s.end * 0.5, now + s.dur);
      f1.type = "bandpass"; f1.frequency.setValueAtTime(420, now); f1.Q.setValueAtTime(4.2, now);
      f2.type = "bandpass"; f2.frequency.setValueAtTime(760, now); f2.Q.setValueAtTime(5.0, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.24, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + s.dur);
      osc.connect(f1); osc.connect(f2); oscSub.connect(f1);
      f1.connect(gain); f2.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now); oscSub.start(now);
      osc.stop(now + s.dur + 0.02); oscSub.stop(now + s.dur + 0.02);
    });
    playSleighJingle(0.92);
  }
  function playBagRustle() {
    if (isMuted || !audioCtx) return;
    const len = audioCtx.sampleRate * 0.45;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const flt = audioCtx.createBiquadFilter();
    flt.type = "bandpass"; flt.frequency.setValueAtTime(1100, audioCtx.currentTime); flt.Q.setValueAtTime(1.8, audioCtx.currentTime);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.06, audioCtx.currentTime + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.42);
    src.connect(flt); flt.connect(g); g.connect(audioCtx.destination);
    src.start();
  }
  function playGiftEmergeChime() {
    [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98].forEach((n, i) => playBellNote(n, i * 0.085, 0.65, 0.095));
  }
  function playSuccessFanfare() {
    if (!isMuted && audioCtx) {
      const now = audioCtx.currentTime;
      const pop = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      pop.type = "sine";
      pop.frequency.setValueAtTime(220, now);
      pop.frequency.exponentialRampToValueAtTime(640, now + 0.12);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      pop.connect(g); g.connect(audioCtx.destination);
      pop.start(now); pop.stop(now + 0.18);
    }
    [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98].forEach((n, i) => playBellNote(n, 0.08 + i * 0.055, 1.35, 0.11));
    playSleighJingle(0.32);
  }

  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      isMuted = !isMuted;
      if (soundIcon) soundIcon.textContent = isMuted ? "🔇" : "🔊";
      if (soundLabel) soundLabel.textContent = isMuted ? "Muted" : "Sound On";
      if (!isMuted) { ensureAudio(); playSleighJingle(0); }
    });
  }

  /* Stage Snow & Confetti Canvas */
  const canvas = document.getElementById("xmasCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let cw = 0, ch = 0, flakes = [], particles = [], rafId = null;

  function resizeStage() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth;
    ch = window.innerHeight;
    canvas.width = cw * dpr;
    canvas.height = ch * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resizeStage, { passive: true });
  resizeStage();

  flakes = Array.from({ length: 68 }, () => ({
    x: Math.random() * cw, y: Math.random() * ch,
    r: Math.random() * 2.8 + 1.2, vy: Math.random() * 0.9 + 0.45,
    vx: (Math.random() - 0.5) * 0.4, alpha: Math.random() * 0.55 + 0.35
  }));

  function spawnBurst(cx, cy, count = 72) {
    const colors = ["#E4BE67", "#FFF4C2", "#FFFFFF", "#FF6B73", "#38A86C", "#FCE6AA"];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = Math.random() * 7.5 + 2.8;
      particles.push({
        x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 3.2,
        size: Math.random() * 7 + 4, color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 0.25,
        life: 1, decay: Math.random() * 0.011 + 0.008, shape: i % 3 === 0 ? "circle" : "rect"
      });
    }
  }
  function renderStage() {
    if (!ctx) return;
    ctx.clearRect(0, 0, cw, ch);
    for (const f of flakes) {
      f.y += f.vy; f.x += f.vx + Math.sin(f.y * 0.015) * 0.3;
      if (f.y > ch + 6) { f.y = -6; f.x = Math.random() * cw; }
      if (f.x > cw + 6) f.x = -6;
      if (f.x < -6) f.x = cw + 6;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 252, 245, ${f.alpha})`; ctx.fill();
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.14; p.vx *= 0.985;
      p.rot += p.vrot; p.life -= p.decay;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      ctx.save(); ctx.globalAlpha = p.life; ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === "circle") { ctx.beginPath(); ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2); ctx.fill(); }
      else { ctx.fillRect(-p.size * 0.5, -p.size * 0.28, p.size, p.size * 0.56); }
      ctx.restore();
    }
    rafId = requestAnimationFrame(renderStage);
  }
  function startStageCanvas() { if (!rafId && ctx && !reducedMotion) rafId = requestAnimationFrame(renderStage); }
  function stopStageCanvas() { if (rafId) { cancelAnimationFrame(rafId); rafId = null; } }

  const stageEl = document.getElementById("xmasStage");
  if (stageEl) {
    stageEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a, .xmas-offer-card")) return;
      spawnBurst(e.clientX, e.clientY, 16);
    });
  }

  function setSpeech(main, sub = "") {
    if (speechText) speechText.textContent = main;
    if (speechSub) speechSub.textContent = sub;
    if (speech) speech.classList.add("show");
  }
  function openEntry() {
    clearTimers();
    root.classList.remove("gift-pulling", "santa-laughing");
    if (speech) speech.classList.remove("show");
    if (actionDock) actionDock.classList.remove("show");
    root.setAttribute("data-stage", "entry");
    root.classList.add("is-open");
    document.body.classList.add("xmas-locked");
    setDots(1);
  }
  function closeExperience(markSeen = true) {
    clearTimers();
    root.classList.remove("is-open", "gift-pulling", "santa-laughing");
    root.setAttribute("data-stage", "closed");
    if (speech) speech.classList.remove("show");
    if (actionDock) actionDock.classList.remove("show");
    document.body.classList.remove("xmas-locked");
    stopStageCanvas();
    if (markSeen) { try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {} }
  }
  function startSantaEntrance() {
    clearTimers();
    ensureAudio();
    startStageCanvas();
    root.classList.remove("gift-pulling", "santa-laughing");
    if (actionDock) actionDock.classList.remove("show");
    root.setAttribute("data-stage", "entrance");
    setDots(2);
    playSleighJingle(0.15);

    schedule(() => {
      root.classList.add("santa-laughing");
      playHoHoHo();
      setSpeech("Ho Ho Ho! 🎅 Merry Christmas!", "I've got a special gift for you!");
      spawnBurst(cw * 0.5, ch * 0.45, 22);
    }, 700);

    schedule(() => {
      root.classList.remove("santa-laughing");
      root.setAttribute("data-stage", "interact");
      setSpeech("I brought something special in my bag!", "Ready to unwrap your surprise?");
      if (actionDock) actionDock.classList.add("show");
    }, 2300);
  }
  function triggerGiftDelivery() {
    clearTimers();
    ensureAudio();
    if (actionDock) actionDock.classList.remove("show");
    setDots(3);

    root.setAttribute("data-stage", "reaching");
    setSpeech("Let me reach into my bag...", "I picked this one just for you!");
    playBagRustle();

    schedule(() => {
      root.classList.add("gift-pulling");
      playGiftEmergeChime();
      spawnBurst(cw * 0.62, ch * 0.6, 26);
    }, 850);

    schedule(() => {
      root.classList.remove("gift-pulling");
      root.classList.add("santa-laughing");
      root.setAttribute("data-stage", "handover");
      setSpeech("Here you go! 🎁", "Opening your Christmas gift...");
    }, 1900);

    schedule(() => {
      root.classList.remove("santa-laughing");
      if (speech) speech.classList.remove("show");
      root.setAttribute("data-stage", "reveal");
      playSuccessFanfare();
      spawnBurst(cw * 0.5, ch * 0.48, 95);
      schedule(() => spawnBurst(cw * 0.35, ch * 0.42, 40), 220);
      schedule(() => spawnBurst(cw * 0.65, ch * 0.42, 40), 320);
    }, 3150);

    schedule(() => {
      root.setAttribute("data-stage", "offer");
      setDots(4);
      try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
    }, 4250);
  }

  const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener("click", fn); };
  on("startSantaBtn", startSantaEntrance);
  on("seeInsideBtn", triggerGiftDelivery);
  on("entryCloseBtn", () => closeExperience(true));
  on("entrySkipLink", () => closeExperience(true));
  on("stageCloseBtn", () => closeExperience(true));
  on("replayOfferBtn", startSantaEntrance);
  on("xmasFab", openEntry);
  on("bannerReplaySantaBtn", openEntry);

  on("claimOrderBtn", () => {
    closeExperience(true);
    const shop = document.getElementById("shop");
    if (shop) shop.scrollIntoView({ behavior: "smooth" });
    showToast("🎁 Christmas offer unlocked: 5% off ₹599+, 10% off ₹1,199+ & freebies!");
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && root.classList.contains("is-open")) closeExperience(true);
  });

  // Show automatically ONCE per session for new visitors
  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1"; } catch {}
  if (!alreadySeen) {
    setTimeout(openEntry, 650);
  }
})();
