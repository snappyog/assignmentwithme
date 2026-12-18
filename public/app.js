(() => {
  let WHATSAPP_NUMBER = "918103900543";
  let INSTAGRAM_URL = "https://www.instagram.com/assignmentwithmee/";

  const SHIPPING_FEE = 99;
  const GSM_OPTIONS = [
    { id: "100gsm", label: "100 GSM · 20 Sheets", price: 299 },
    { id: "180gsm", label: "180 GSM · 20 Sheets", price: 399 }
  ];

  const PRODUCTS = [
    {
      id: "blue-teal",
      name: "Blue & Teal Designs",
      tag: "20 Sheets Pack",
      desc: "Hand-decorated blank-center A4 border sheets in blue and teal themes.",
      img: "/blue-01.png"
    },
    {
      id: "green-designs",
      name: "Green Designs",
      tag: "20 Sheets Pack",
      desc: "Hand-decorated blank-center A4 border sheets in soft botanical green themes.",
      img: "/green-01.png"
    },
    {
      id: "yellow-designs",
      name: "Yellow Designs",
      tag: "20 Sheets Pack",
      desc: "Hand-decorated blank-center A4 border sheets in warm yellow themes.",
      img: "/yellow-01.png"
    }
  ];

  const SERVICES = [
    ["Handwritten Assignments", "Neat, consistent handwriting tailored to your chosen colour aesthetic.", "Custom Quote"],
    ["College & School Projects", "Complete academic project files with structured content and layout.", "Custom Quote"],
    ["Practical Files", "Cleanly organised lab/practical records with crisp margins and indexing.", "Custom Quote"],
    ["Project Reports", "Formatted academic or business reports built for readability.", "Custom Quote"],
    ["Creative Front Pages", "Individually designed cover pages with borders and lettering.", "₹300 each"],
    ["Charts, Diagrams & Tables", "Flowcharts, labelled diagrams, and tidy reference tables.", "Custom Quote"],
    ["Formatting & Content Prep", "Our content team can prepare topic material if you don't have notes yet.", "Custom Quote"],
    ["Custom Assignment Making", "End-to-end creation based on your deadline, subject, and page count.", "Custom Quote"],
    ["PPTs & Presentations", "Minimal, presentation-ready slide decks matching your assignment theme.", "Custom Quote"],
    ["Ready-to-Write Sheets", "Pre-decorated blank-center A4 sheets shipped directly to you.", "From ₹299 / 20 sheets"]
  ];

  let cart = [];

  // Load config from Express backend (/api/config) when available
  async function loadConfig() {
    try {
      const res = await fetch("/api/config");
      if (!res.ok) return;
      const cfg = await res.json();
      if (cfg.whatsappNumber) WHATSAPP_NUMBER = cfg.whatsappNumber;
      if (cfg.instagramUrl) INSTAGRAM_URL = cfg.instagramUrl;
      ["instagramTop", "instagramWork", "instagramFooter"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.href = INSTAGRAM_URL;
      });
      ["whatsappFooter", "whatsappFloat", "heroWhatsapp"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.href = `https://wa.me/${WHATSAPP_NUMBER}`;
      });
    } catch {
      // Safe fallback to verified defaults
    }
  }

  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  });

  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  menuToggle.addEventListener("click", () => mobileMenu.classList.toggle("open"));
  mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => mobileMenu.classList.remove("open")));

  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }


  // Render Products (Blue & Teal, Green, Yellow — 100 GSM ₹299 / 180 GSM ₹399)
  const productGrid = document.getElementById("productGrid");
  productGrid.innerHTML = PRODUCTS.map((p) => `
    <article class="product-card">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <span class="product-tag">${p.tag}</span>
      </div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="price-row">
          <span class="price-main" id="price-${p.id}">₹299</span>
          <span class="price-unit">+ ₹99 shipping</span>
        </div>
        <div class="product-controls">
          <select class="product-select" id="gsm-${p.id}" data-price-target="price-${p.id}" aria-label="Choose GSM for ${p.name}">
            ${GSM_OPTIONS.map((g) => `<option value="${g.id}" data-price="${g.price}">${g.label} — ₹${g.price}</option>`).join("")}
          </select>
          <button type="button" class="btn btn-sm" data-add-id="${p.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");

  productGrid.querySelectorAll("select[data-price-target]").forEach((sel) => {
    sel.addEventListener("change", () => {
      const opt = sel.options[sel.selectedIndex];
      const target = document.getElementById(sel.dataset.priceTarget);
      if (target && opt) target.textContent = `₹${opt.dataset.price}`;
    });
  });

  // Mobile product carousel pagination & arrows
  const prodDotsEl = document.getElementById("prodDots");
  const prodPrevBtn = document.getElementById("prodPrevBtn");
  const prodNextBtn = document.getElementById("prodNextBtn");
  const productCards = Array.from(productGrid.querySelectorAll(".product-card"));

  if (prodDotsEl && productCards.length) {
    prodDotsEl.innerHTML = productCards.map((_, idx) =>
      `<button type="button" class="carousel-dot ${idx === 0 ? "active" : ""}" data-slide="${idx}" aria-label="Go to product ${idx + 1}"></button>`
    ).join("");

    const dotBtns = Array.from(prodDotsEl.querySelectorAll(".carousel-dot"));
    let activeSlide = 0;

    function setActiveDot(idx) {
      activeSlide = Math.max(0, Math.min(productCards.length - 1, idx));
      dotBtns.forEach((d, i) => d.classList.toggle("active", i === activeSlide));
    }

    function scrollToSlide(idx) {
      const clamped = Math.max(0, Math.min(productCards.length - 1, idx));
      const card = productCards[clamped];
      if (card) {
        productGrid.scrollTo({ left: card.offsetLeft - productGrid.offsetLeft, behavior: "smooth" });
        setActiveDot(clamped);
      }
    }

    dotBtns.forEach((btn) => {
      btn.addEventListener("click", () => scrollToSlide(Number(btn.dataset.slide)));
    });
    if (prodPrevBtn) prodPrevBtn.addEventListener("click", () => scrollToSlide(activeSlide - 1));
    if (prodNextBtn) prodNextBtn.addEventListener("click", () => scrollToSlide(activeSlide + 1));

    let scrollTimer;
    productGrid.addEventListener("scroll", () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const currentLeft = productGrid.scrollLeft;
        let closest = 0;
        let bestDist = Infinity;
        productCards.forEach((card, i) => {
          const dist = Math.abs((card.offsetLeft - productGrid.offsetLeft) - currentLeft);
          if (dist < bestDist) {
            bestDist = dist;
            closest = i;
          }
        });
        setActiveDot(closest);
      }, 60);
    }, { passive: true });
  }

    productGrid.querySelectorAll("[data-add-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prod = PRODUCTS.find((x) => x.id === btn.dataset.addId);
      const sel = document.getElementById(`gsm-${prod.id}`);
      const gsmObj = GSM_OPTIONS.find((g) => g.id === sel.value) || GSM_OPTIONS[0];
      const key = `${prod.id}__${gsmObj.id}`;
      const existing = cart.find((item) => item.key === key);
      if (existing) existing.qty += 1;
      else cart.push({ key, name: prod.name, aesthetic: gsmObj.label, price: gsmObj.price, qty: 1 });
      renderCart();
      showToast(`Added ${prod.name} (${gsmObj.label})`);
    });
  });

  // Cart Drawer
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartItemsEl = document.getElementById("cartItems");
  const cartCountEl = document.getElementById("cartCount");
  const cartSubtotalEl = document.getElementById("cartSubtotal");

  const cartShippingEl = document.getElementById("cartShipping");
  const cartTotalEl = document.getElementById("cartTotal");

  function renderCart() {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = cart.length ? SHIPPING_FEE : 0;
    const total = subtotal + shipping;
    cartCountEl.textContent = String(totalQty);
    cartSubtotalEl.textContent = `₹${subtotal}`;
    if (cartShippingEl) cartShippingEl.textContent = `₹${shipping}`;
    if (cartTotalEl) cartTotalEl.textContent = `₹${total}`;

    if (!cart.length) {
      cartItemsEl.innerHTML = `<p class="muted-text" style="text-align:center;margin-top:40px;">Your cart is empty.</p>`;
      return;
    }

    cartItemsEl.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <div>
          <strong style="display:block;">${item.name}</strong>
          <span class="muted-text" style="font-size:12px;">${item.aesthetic} · ₹${item.price} × ${item.qty}</span>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="icon-btn" data-dec="${item.key}" style="padding:4px 9px;">−</button>
          <button type="button" class="icon-btn" data-inc="${item.key}" style="padding:4px 9px;">+</button>
        </div>
      </div>
    `).join("");

    cartItemsEl.querySelectorAll("[data-dec]").forEach((b) => {
      b.addEventListener("click", () => {
        const it = cart.find((x) => x.key === b.dataset.dec);
        if (!it) return;
        it.qty -= 1;
        if (it.qty <= 0) cart = cart.filter((x) => x.key !== b.dataset.dec);
        renderCart();
      });
    });
    cartItemsEl.querySelectorAll("[data-inc]").forEach((b) => {
      b.addEventListener("click", () => {
        const it = cart.find((x) => x.key === b.dataset.inc);
        if (it) it.qty += 1;
        renderCart();
      });
    });
  }

  document.getElementById("openCartBtn").addEventListener("click", () => cartBackdrop.classList.add("open"));
  document.getElementById("closeCartBtn").addEventListener("click", () => cartBackdrop.classList.remove("open"));
  cartBackdrop.addEventListener("click", (e) => { if (e.target === cartBackdrop) cartBackdrop.classList.remove("open"); });

  document.getElementById("cartWhatsappBtn").addEventListener("click", () => {
    if (!cart.length) {
      showToast("Add an item first");
      return;
    }
    const lines = cart.map((i) => `- ${i.name} (${i.aesthetic}) × ${i.qty} = ₹${i.price * i.qty}`);
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const total = subtotal + SHIPPING_FEE;
    const msg = `Hello Assignment With Me! I'd like to order:\n${lines.join("\n")}\nSubtotal: ₹${subtotal}\nShipping: ₹${SHIPPING_FEE}\nTotal: ₹${total}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  // Services
  document.getElementById("servicesGrid").innerHTML = SERVICES.map(([title, desc, price]) => `
    <div class="service-row">
      <div>
        <h3>${title}</h3>
        <p>${desc}</p>
      </div>
      <span class="service-price">${price}</span>
    </div>
  `).join("");


  // Custom Enquiry Form
  document.getElementById("enquiryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const ref = `AWM-${Math.floor(100000 + Math.random() * 900000)}`;
    const msg = [
      `Hello Assignment With Me!`,
      `Enquiry Ref: ${ref}`,
      `Name: ${fd.get("name")}`,
      `WhatsApp: ${fd.get("phone")}`,
      `Service: ${fd.get("service")}`,
      `Aesthetic: ${fd.get("aesthetic")}`,
      `GSM: ${fd.get("gsm")}`,
      fd.get("pages") ? `Pages: ${fd.get("pages")}` : "",
      fd.get("deadline") ? `Deadline: ${fd.get("deadline")}` : "",
      fd.get("topic") ? `Topic & City: ${fd.get("topic")}` : "",
      fd.get("style") ? `Border Style: ${fd.get("style")}` : "",
      fd.get("notes") ? `Notes: ${fd.get("notes")}` : ""
    ].filter(Boolean).join("\n");

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    const status = document.getElementById("enquiryStatus");
    status.innerHTML = `
      <strong>Enquiry prepared · Reference ${ref}</strong>
      <p style="margin:6px 0 10px;">Final quotation will be confirmed manually after reviewing your requirements. Click below to send this directly on WhatsApp.</p>
      <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-sm">Continue on WhatsApp ↗</a>
    `;
    status.classList.add("show");
    showToast(`Enquiry ref ${ref} ready`);
  });

  loadConfig();
  renderCart();
})();

// Hero 3-Slide Crossfade Slideshow (3.5s interval, pause on hover, respects reduced motion)
(function initHeroSlideshow() {
  const container = document.getElementById("heroSlideshow");
  if (!container) return;
  const slides = Array.from(container.querySelectorAll(".hero-slide"));
  const dots = Array.from(container.querySelectorAll(".hero-slide-dot"));
  if (slides.length < 2) return;

  let current = 0;
  let timer = null;
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === current));
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function startAuto() {
    if (reduceMotion || timer) return;
    timer = window.setInterval(() => showSlide(current + 1), 3500);
  }

  function stopAuto() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.slide || 0);
      showSlide(idx);
      stopAuto();
      startAuto();
    });
  });

  container.addEventListener("mouseenter", stopAuto);
  container.addEventListener("mouseleave", startAuto);
  container.addEventListener("touchstart", stopAuto, { passive: true });
  container.addEventListener("touchend", startAuto, { passive: true });

  startAuto();
})();
