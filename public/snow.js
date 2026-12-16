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

  function targetFlakeCount() {
    return window.innerWidth >= 768 ? 60 : 30;
  }

  function createFlake(randomY = true) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      r: 1.5 + Math.random() * 3.2,
      vy: 0.45 + Math.random() * 0.95,
      vx: (Math.random() - 0.5) * 0.45,
      driftPhase: Math.random() * Math.PI * 2,
      alpha: 0.45 + Math.random() * 0.45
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
      f.driftPhase += 0.012;
      f.x += f.vx + Math.sin(f.driftPhase) * 0.35;
      f.y += f.vy;

      if (f.y > height + 8) {
        f.y = -8;
        f.x = Math.random() * width;
      }
      if (f.x > width + 8) f.x = -8;
      if (f.x < -8) f.x = width + 8;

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