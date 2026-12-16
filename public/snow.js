// Christmas theme - delete these files and the two lines in index.html to remove it

(() => {
  const STORAGE_KEY = "awm_christmas_snow";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Helper to create lazy, non-blocking decorative images with graceful fallback
  function makeDecorImg(src, className) {
    const img = document.createElement("img");
    img.src = src;
    img.className = className;
    img.alt = "";
    img.loading = "lazy";
    img.setAttribute("aria-hidden", "true");
    img.addEventListener("error", () => img.remove());
    return img;
  }

  // 2. Update announcement bar text without editing index.html
  const announcement = document.querySelector(".announcement");
  if (announcement) {
    announcement.textContent =
      "🎄 Merry Christmas from Assignment With Me ✨ Hand-decorated sheets for your festive assignments";
  }

  // 3. Hero: xmas-tree.png beside phone mockup + xmas-santa.png peeking from bottom corner
  const heroVisual = document.querySelector(".hero-visual");
  if (heroVisual) {
    heroVisual.appendChild(makeDecorImg("/xmas-tree.png", "xmas-tree"));
    heroVisual.appendChild(makeDecorImg("/xmas-santa.png", "xmas-santa"));
  }

  // 4. Garland across top of #work section and above footer
  const workSection = document.getElementById("work");
  if (workSection) {
    workSection.prepend(makeDecorImg("/xmas-garland.png", "xmas-garland xmas-garland-work"));
  }

  const footer = document.querySelector("footer");
  if (footer && footer.parentNode) {
    footer.parentNode.insertBefore(
      makeDecorImg("/xmas-garland.png", "xmas-garland xmas-garland-footer"),
      footer
    );

    // 9. Footer Christmas wish line
    const footerBottom = footer.querySelector(".footer-bottom");
    const wish = document.createElement("p");
    wish.className = "xmas-footer-wish";
    wish.textContent = "Wishing you a Merry Christmas and a Happy New Year ✨";
    if (footerBottom) {
      footer.insertBefore(wish, footerBottom);
    } else {
      footer.appendChild(wish);
    }
  }

  // 5. Flying sleigh across top + reindeer near "Decorative Border Sheets" heading
  document.body.appendChild(makeDecorImg("/xmas-sleigh.png", "xmas-sleigh"));

  const workHeading = document.querySelector("#work .section-head h2");
  if (workHeading) {
    workHeading.appendChild(makeDecorImg("/xmas-reindeer.png", "xmas-reindeer"));
  }

  // 6. Corner ornaments on pricing cards & order form
  document.querySelectorAll(".price-card, #orderForm").forEach((el) => {
    el.appendChild(makeDecorImg("/xmas-decor.png", "xmas-corner-decor"));
  });

  // 1 & 10. Snowfall canvas (120 desktop / 55 mobile) + bottom-left toggle remembered in localStorage
  const canvas = document.createElement("canvas");
  canvas.className = "christmas-snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const savedPref = localStorage.getItem(STORAGE_KEY);
  let snowEnabled = savedPref
    ? savedPref === "on"
    : !reducedMotion.matches;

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
    return window.innerWidth >= 768 ? 120 : 55;
  }

  function createFlake(randomY = true) {
    const sizeRoll = Math.random();
    const r = sizeRoll < 0.2 ? 3.4 + Math.random() * 2.0 : sizeRoll < 0.65 ? 2.0 + Math.random() * 1.4 : 1.1 + Math.random() * 0.9;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -12,
      r,
      vy: 0.65 + (r * 0.26) + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.55,
      driftPhase: Math.random() * Math.PI * 2,
      alpha: 0.45 + Math.random() * 0.48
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
      f.driftPhase += 0.015;
      f.x += f.vx + Math.sin(f.driftPhase) * 0.45;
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
