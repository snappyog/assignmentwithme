// Christmas theme - delete this file and its link in index.html to remove.

(() => {
  const STORAGE_KEY = "awm_christmas_snow";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Update announcement bar text without editing index.html
  const announcement = document.querySelector(".announcement");
  if (announcement) {
    announcement.textContent =
      "🎄 Merry Christmas from Assignment With Me! Hand-decorated sheets ready for your festive assignments ✨";
  }

  // Create snowfall canvas
  const canvas = document.createElement("canvas");
  canvas.className = "christmas-snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Determine initial snow state (respects prefers-reduced-motion and localStorage)
  const savedPref = localStorage.getItem(STORAGE_KEY);
  let snowEnabled = savedPref
    ? savedPref === "on"
    : !reducedMotion.matches;

  // Create bottom-left Snow On/Off toggle button
  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "snow-toggle";
  document.body.appendChild(toggleBtn);

  function updateToggleUI() {
    toggleBtn.setAttribute("aria-pressed", String(snowEnabled));
    toggleBtn.textContent = snowEnabled ? "❄️ Snow: On" : "❄️ Snow: Off";
  }

  let width = 0;
  let height = 0;
  let flakes = [];
  let rafId = null;

  // Heavier snowfall: 120 flakes on desktop, 55 on mobile
  function targetFlakeCount() {
    return window.innerWidth >= 768 ? 120 : 55;
  }

  function createFlake(randomY = true) {
    const big = Math.random() < 0.25;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -12,
      r: big ? 3.2 + Math.random() * 2.4 : 1.4 + Math.random() * 2.2,
      vy: big ? 1.15 + Math.random() * 1.1 : 0.75 + Math.random() * 1.1,
      vx: (Math.random() - 0.5) * 0.65,
      driftPhase: Math.random() * Math.PI * 2,
      alpha: big ? 0.65 + Math.random() * 0.3 : 0.45 + Math.random() * 0.45
    };
  }

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const count = targetFlakeCount();
    if (flakes.length < count) {
      while (flakes.length < count) flakes.push(createFlake(true));
    } else if (flakes.length > count) {
      flakes.length = count;
    }
  }

  function drawFrame() {
    if (!snowEnabled || document.hidden || reducedMotion.matches) {
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.driftPhase += 0.016;
      f.x += f.vx + Math.sin(f.driftPhase) * 0.48;
      f.y += f.vy;

      if (f.y > height + 10) {
        f.y = -10;
        f.x = Math.random() * width;
      }
      if (f.x > width + 10) f.x = -10;
      if (f.x < -10) f.x = width + 10;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.fill();
    }

    rafId = requestAnimationFrame(drawFrame);
  }

  function startSnow() {
    canvas.style.display = "block";
    if (!rafId && !reducedMotion.matches) {
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  function stopSnow() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    ctx.clearRect(0, 0, width, height);
    canvas.style.display = "none";
  }

  toggleBtn.addEventListener("click", () => {
    snowEnabled = !snowEnabled;
    localStorage.setItem(STORAGE_KEY, snowEnabled ? "on" : "off");
    updateToggleUI();
    if (snowEnabled && !reducedMotion.matches) {
      startSnow();
    } else {
      stopSnow();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && snowEnabled && !reducedMotion.matches) {
      startSnow();
    }
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeCanvas, 150);
  });

  resizeCanvas();
  updateToggleUI();
  if (snowEnabled && !reducedMotion.matches) {
    startSnow();
  } else {
    stopSnow();
  }
})();