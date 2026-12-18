(() => {
  let WHATSAPP_NUMBER = "918103900543";
  let INSTAGRAM_URL = "https://www.instagram.com/assignmentwithmee/";

  const COLLECTIONS = [
    {
      id: "garnet-wisteria",
      index: "01 / 07",
      name: "Garnet & Wisteria",
      bgWord: "GARNET",
      featured: true,
      desc: "A bold yet playful stationery palette combining deep Dark Garnet headings, airy Wisteria Blue frames, and warm Vanilla Custard highlights.",
      primary: "#62180B",
      secondary: "#9CADF2",
      canvas: "#FDF9EE",
      text: "#2B1814",
      accent: "#62180B",
      swatches: [["Dark Garnet", "#62180B"], ["Wisteria Blue", "#9CADF2"], ["Vanilla Custard", "#FCE6AA"]],
      headLabel: "Dark Garnet serif",
      paperLabel: "Vanilla tint + Wisteria border"
    },
    {
      id: "botanical",
      index: "02 / 07",
      name: "Botanical Elegance",
      bgWord: "BOTANICAL",
      featured: false,
      desc: "Calm, organic aesthetic combining olive green typography, beige framing, and breathable off-white pages.",
      primary: "#68745A",
      secondary: "#D8C8AA",
      canvas: "#F7F5EF",
      text: "#292B27",
      accent: "#B99A68",
      swatches: [["Olive Green", "#68745A"], ["Beige", "#D8C8AA"], ["Off-White", "#F7F5EF"]],
      headLabel: "Olive Green serif",
      paperLabel: "Off-White + Beige border"
    },
    {
      id: "royal",
      index: "03 / 07",
      name: "Royal Elegance",
      bgWord: "ROYAL",
      featured: false,
      desc: "Rich burgundy headings balanced with soft dusty pink highlights and crisp black ink.",
      primary: "#6D2337",
      secondary: "#D8AEB7",
      canvas: "#FAF5F6",
      text: "#1F1E1E",
      accent: "#6D2337",
      swatches: [["Burgundy", "#6D2337"], ["Dusty Pink", "#D8AEB7"], ["Black", "#1F1E1E"]],
      headLabel: "Burgundy serif",
      paperLabel: "Soft cream + Dusty Pink accent"
    },
    {
      id: "ocean",
      index: "04 / 07",
      name: "Ocean Blue",
      bgWord: "OCEAN",
      featured: false,
      desc: "Structured navy headings with airy sky blue diagrams and clear black body text.",
      primary: "#1E3557",
      secondary: "#8FB6D9",
      canvas: "#F4F8FB",
      text: "#1D2228",
      accent: "#1E3557",
      swatches: [["Navy Blue", "#1E3557"], ["Sky Blue", "#8FB6D9"], ["Black", "#1D2228"]],
      headLabel: "Navy Blue serif",
      paperLabel: "Cool white + Sky Blue rules"
    },
    {
      id: "lavender",
      index: "05 / 07",
      name: "Lavender Dreams",
      bgWord: "LAVENDER",
      featured: false,
      desc: "Poised deep purple headings paired with gentle lavender borders and clean black text.",
      primary: "#4F3869",
      secondary: "#C6B7DD",
      canvas: "#F8F5FB",
      text: "#211E24",
      accent: "#4F3869",
      swatches: [["Deep Purple", "#4F3869"], ["Lavender", "#C6B7DD"], ["Black", "#211E24"]],
      headLabel: "Deep Purple serif",
      paperLabel: "Mist white + Lavender border"
    },
    {
      id: "earthy",
      index: "06 / 07",
      name: "Earthy Tones",
      bgWord: "EARTHY",
      featured: false,
      desc: "Warm terracotta titles, soft peach highlights, and dark brown outlines for cozy handmade work.",
      primary: "#A95C42",
      secondary: "#E6BFA5",
      canvas: "#FAF4EE",
      text: "#3C2B23",
      accent: "#A95C42",
      swatches: [["Terracotta", "#A95C42"], ["Peach", "#E6BFA5"], ["Dark Brown", "#3C2B23"]],
      headLabel: "Terracotta serif",
      paperLabel: "Warm cream + Peach frame"
    },
    {
      id: "classic",
      index: "07 / 07",
      name: "Classic Luxe",
      bgWord: "CLASSIC",
      featured: false,
      desc: "Timeless black typography accented with champagne gold borders over warm cream paper.",
      primary: "#1E1D1B",
      secondary: "#C5A56A",
      canvas: "#F5EFE4",
      text: "#1E1D1B",
      accent: "#C5A56A",
      swatches: [["Black", "#1E1D1B"], ["Champagne Gold", "#C5A56A"], ["Cream", "#F5EFE4"]],
      headLabel: "Black serif",
      paperLabel: "Cream + Champagne Gold rule"
    }
  ];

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

  const PORTFOLIO = [
    { title: "Blue Border 01", cat: "blue", label: "Blue & Teal", img: "/blue-01.png" },
    { title: "Blue Border 02", cat: "blue", label: "Blue & Teal", img: "/blue-02.png" },
    { title: "Blue Border 03", cat: "blue", label: "Blue & Teal", img: "/blue-03.png" },
    { title: "Blue Border 04", cat: "blue", label: "Blue & Teal", img: "/blue-04.png" },
    { title: "Blue Border 05", cat: "blue", label: "Blue & Teal", img: "/blue-05.png" },
    { title: "Green Border 01", cat: "green", label: "Green", img: "/green-01.png" },
    { title: "Green Border 02", cat: "green", label: "Green", img: "/green-02.png" },
    { title: "Green Border 03", cat: "green", label: "Green", img: "/green-03.png" },
    { title: "Green Border 04", cat: "green", label: "Green", img: "/green-04.png" },
    { title: "Yellow Border 01", cat: "yellow", label: "Yellow", img: "/yellow-01.png" },
    { title: "Yellow Border 02", cat: "yellow", label: "Yellow", img: "/yellow-02.png" },
    { title: "Yellow Border 03", cat: "yellow", label: "Yellow", img: "/yellow-03.png" },
    { title: "Yellow Border 04", cat: "yellow", label: "Yellow", img: "/yellow-04.png" },
    { title: "Yellow Border 05", cat: "yellow", label: "Yellow", img: "/yellow-05.png" },
    { title: "Yellow Border 06", cat: "yellow", label: "Yellow", img: "/yellow-06.png" }
  ];

  let activeCollection = COLLECTIONS[0];
  let cart = [];
  let currentLightboxTitle = "";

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

  // Render 7 Aesthetic Collections
  const colPills = document.getElementById("collectionPills");
  function renderCollection(col) {
    activeCollection = col;
    const showcase = document.getElementById("collectionShowcase");
    showcase.style.background = `linear-gradient(135deg, ${col.canvas} 0%, ${col.secondary}35 100%)`;
    showcase.style.borderColor = `${col.primary}38`;

    const bgWord = document.getElementById("colBgWord");
    bgWord.textContent = col.bgWord;
    bgWord.style.color = col.primary;

    document.getElementById("colIndex").textContent = col.index;
    document.getElementById("colIndexWrap").style.color = col.primary;
    const badge = document.getElementById("colBadge");
    badge.style.display = col.featured ? "inline-block" : "none";
    badge.style.background = col.primary;
    badge.style.color = "#FFFFFF";

    document.getElementById("colTitle").textContent = col.name;
    document.getElementById("colDesc").textContent = col.desc;

    document.getElementById("colSwatches").innerHTML = col.swatches.map(([label, hex]) =>
      `<span class="swatch-chip"><span class="swatch-dot" style="background:${hex}"></span>${label}</span>`
    ).join("");

    const preview = document.getElementById("sheetPreview");
    preview.style.background = col.canvas;
    const inner = document.getElementById("sheetInner");
    inner.style.border = `1.5px solid ${col.secondary}`;
    inner.style.color = col.text;
    inner.querySelectorAll(".sheet-corner").forEach((c) => { c.style.borderColor = col.primary; });
    document.getElementById("sheetKicker").style.color = col.accent;
    document.getElementById("sheetHeading").style.color = col.primary;
    const sub = document.getElementById("sheetSub");
    sub.style.color = col.primary;
    sub.style.borderColor = col.secondary;
    const hi = document.getElementById("sheetHighlight");
    hi.style.borderColor = col.primary;
    hi.style.background = `${col.secondary}38`;
    inner.querySelectorAll(".sheet-flow-node").forEach((n) => {
      n.style.borderColor = col.primary;
      n.style.color = col.primary;
      n.style.background = `${col.secondary}26`;
    });
    inner.querySelectorAll("#sheetTable th").forEach((th) => {
      th.style.background = `${col.primary}18`;
      th.style.color = col.primary;
    });
    document.getElementById("tblHead").textContent = col.headLabel;
    document.getElementById("tblPaper").textContent = col.paperLabel;

    colPills.innerHTML = COLLECTIONS.map((item) => `
      <button type="button" class="collection-pill ${item.id === col.id ? "active" : ""}"
        data-col-id="${item.id}"
        style="${item.id === col.id ? `background:${item.primary};` : ""}">
        <span class="swatch-dot" style="background:${item.primary};width:10px;height:10px;"></span>
        ${item.name}
      </button>
    `).join("");

    colPills.querySelectorAll(".collection-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = COLLECTIONS.find((x) => x.id === btn.dataset.colId);
        if (found) renderCollection(found);
      });
    });
  }

  document.getElementById("useAestheticBtn").addEventListener("click", () => {
    document.getElementById("custAesthetic").value = activeCollection.name;
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
    showToast(`Selected "${activeCollection.name}" for your enquiry`);
  });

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

  // Portfolio (15 Real Sheets)
  const portfolioGrid = document.getElementById("portfolioGrid");
  const lightbox = document.getElementById("lightboxModal");
  function renderPortfolio(filter = "all") {
    const list = filter === "all" ? PORTFOLIO : PORTFOLIO.filter((i) => i.cat === filter);
    portfolioGrid.innerHTML = list.map((item) => `
      <div class="portfolio-item" data-title="${item.title}" data-img="${item.img}">
        <img src="${item.img}" alt="${item.title}" loading="lazy" />
        <div class="portfolio-caption">
          <strong>${item.title}</strong>
          <span>${item.label}</span>
        </div>
      </div>
    `).join("");

    portfolioGrid.querySelectorAll(".portfolio-item").forEach((card) => {
      card.addEventListener("click", () => {
        currentLightboxTitle = card.dataset.title;
        document.getElementById("lightboxImg").src = card.dataset.img;
        document.getElementById("lightboxImg").alt = card.dataset.title;
        document.getElementById("lightboxTitle").textContent = card.dataset.title;
        lightbox.classList.add("open");
      });
    });
  }

  document.querySelectorAll("#portfolioFilters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#portfolioFilters .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPortfolio(btn.dataset.filter);
    });
  });

  document.getElementById("closeLightbox").addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.classList.remove("open"); });
  document.getElementById("lightboxUseStyle").addEventListener("click", () => {
    document.getElementById("custStyle").value = currentLightboxTitle;
    document.getElementById("custService").value = "Ready-to-Write Decorated Sheets";
    lightbox.classList.remove("open");
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
    showToast(`Selected "${currentLightboxTitle}"`);
  });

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
  renderCollection(COLLECTIONS[0]);
  renderPortfolio("all");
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
