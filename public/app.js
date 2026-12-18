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
    ["Customised Front Page with 2-Ring Binder", "Personalised front page cover fitted with a 2-ring binder.", "₹299 + shipping"],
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


  // Render ALL 6 Listings in ONE unified grid & mobile infinite-loop carousel
  // Row 1: Blue & Teal Designs, Green Designs, Yellow Designs
  // Row 2: Front Page with 12 Sheets, Customised Front Page with 2-Ring Binder, Writing Order
  const productGrid = document.getElementById("productGrid");
  const sheetCardsHtml = PRODUCTS.map((p) => `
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
          <span class="price-unit">+ Shipping confirmed on WhatsApp</span>
        </div>
        <div class="product-controls">
          <select class="product-select" id="gsm-${p.id}" data-price-target="price-${p.id}" aria-label="Select GSM for ${p.name}">
            ${GSM_OPTIONS.map((g) => `<option value="${g.id}" data-price="${g.price}">${g.label} — ₹${g.price}</option>`).join("")}
          </select>
          <button type="button" class="btn btn-sm full-btn" data-add-id="${p.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");

  const extraCardsHtml = `
    <article class="product-card">
      <div class="product-img-wrap">
        <img src="/thumb-frontpage-12.jpg" alt="Front page with 12 decorated A4 sheets" loading="lazy" />
        <span class="product-tag">Front Page + 12 Sheets</span>
      </div>
      <div class="product-body">
        <h3>Front Page with 12 Sheets</h3>
        <p>Handcrafted custom front page paired with 12 matching A4 sheets for a complete submission.</p>
        <div class="price-row">
          <span class="price-main">₹699</span>
          <span class="price-unit">+ Shipping confirmed on WhatsApp</span>
        </div>
        <div class="product-controls">
          <button type="button" class="btn btn-sm full-btn" data-custom-add="fp-12">Add to Cart</button>
        </div>
      </div>
    </article>

    <article class="product-card">
      <div class="product-img-wrap">
        <img src="/featured-frontpages.jpg" alt="Customised front page with 2-ring binder" loading="lazy" />
        <span class="product-tag">With 2-Ring Binder</span>
      </div>
      <div class="product-body">
        <h3>Customised Front Page with 2-Ring Binder</h3>
        <p>Personalised front page cover prepared and fitted neatly with a sturdy 2-ring binder.</p>
        <div class="price-row">
          <span class="price-main">₹299</span>
          <span class="price-unit">+ Shipping confirmed on WhatsApp</span>
        </div>
        <div class="product-controls">
          <button type="button" class="btn btn-sm full-btn" data-custom-add="fp-binder">Add to Cart</button>
        </div>
      </div>
    </article>

    <article class="product-card">
      <div class="product-img-wrap">
        <img src="/featured-written-colors.jpg" alt="Handwritten assignment, project file, practical file, diagrams and charts" loading="lazy" />
        <span class="product-tag">Writing &amp; Custom Work</span>
      </div>
      <div class="product-body">
        <h3>Writing Order</h3>
        <p>Assignments, project &amp; practical files (₹30/₹40 per page incl. sheets). Diagrams, charts &amp; fine arts charges vary — confirm on WhatsApp.</p>
        <div class="price-row">
          <span class="price-main" id="writingPricePreview">₹30 / page</span>
          <span class="price-unit" id="writingPriceUnit">+ Shipping confirmed on WhatsApp</span>
        </div>
        <div class="product-controls">
          <select class="product-select" id="writingCategory" aria-label="Writing order category">
            <option value="Assignment">Category: Assignment</option>
            <option value="Project File">Category: Project File</option>
            <option value="Practical File">Category: Practical File</option>
            <option value="Diagram">Category: Diagram (charges vary)</option>
            <option value="Charts">Category: Charts (charges vary)</option>
            <option value="Fine Arts">Category: Fine Arts (charges vary)</option>
            <option value="Other">Category: Other (charges vary)</option>
          </select>
          <select class="product-select" id="writingGsm" aria-label="Sheet GSM and rate per page">
            <option value="30" data-label="100 GSM included (₹30/page)">100 GSM Sheets Included — ₹30 / page</option>
            <option value="40" data-label="180 GSM included (₹40/page)">180 GSM Sheets Included — ₹40 / page</option>
          </select>
          <input type="number" class="product-select optional-pages-input" id="writingPages" min="1" placeholder="Optional: Enter page count" aria-label="Optional page count" />
          <button type="button" class="btn btn-sm full-btn" id="addWritingOrderBtn">Add to Cart</button>
        </div>
      </div>
    </article>
  `;

  productGrid.innerHTML = sheetCardsHtml + extraCardsHtml;

  productGrid.querySelectorAll("select[data-price-target]").forEach((sel) => {
    sel.addEventListener("change", () => {
      const target = document.getElementById(sel.dataset.priceTarget);
      const opt = sel.options[sel.selectedIndex];
      if (target && opt) target.textContent = `₹${opt.dataset.price}`;
    });
  });

  // Mobile product carousel — seamless infinite loop with cloned edge cards
  // Desktop (>= 768px) hides clones via CSS and keeps the exact 3-column grid.
  const prodDotsEl = document.getElementById("prodDots");
  const prodPrevBtn = document.getElementById("prodPrevBtn");
  const prodNextBtn = document.getElementById("prodNextBtn");
  const realProductCards = Array.from(productGrid.querySelectorAll(".product-card"));
  const totalRealProducts = realProductCards.length;

  function isMobileCarousel() {
    return window.matchMedia("(max-width: 767px)").matches;
  }

  function wrapIndex(i, len) {
    return ((i % len) + len) % len;
  }

  if (prodDotsEl && totalRealProducts > 0) {
    prodDotsEl.innerHTML = realProductCards.map((_, idx) =>
      `<button type="button" class="carousel-dot ${idx === 0 ? "active" : ""}" data-slide="${idx}" aria-label="Go to product ${idx + 1}"></button>`
    ).join("");

    const dotBtns = Array.from(prodDotsEl.querySelectorAll(".carousel-dot"));
    let activeSlide = 0; // 0 .. totalRealProducts - 1
    let scrollSettleTimer = null;
    let isJumping = false;

    // Clone edge cards once for seamless infinite mobile wrap
    // DOM order on mobile: [lastClone, real0, real1, ..., real(N-1), firstClone]
    if (totalRealProducts > 1 && !productGrid.querySelector('[data-clone="true"]')) {
      const firstClone = realProductCards[0].cloneNode(true);
      const lastClone = realProductCards[totalRealProducts - 1].cloneNode(true);
      [firstClone, lastClone].forEach((clone) => {
        clone.setAttribute("data-clone", "true");
        clone.setAttribute("aria-hidden", "true");
        clone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
        clone.querySelectorAll("button, select, a").forEach((el) => el.setAttribute("tabindex", "-1"));
      });
      productGrid.insertBefore(lastClone, realProductCards[0]);
      productGrid.appendChild(firstClone);
    }

    function allCards() {
      return Array.from(productGrid.querySelectorAll(".product-card"));
    }

    function getVisibleCards() {
      return isMobileCarousel() ? allCards() : realProductCards;
    }

    function cardLeft(card) {
      return card.offsetLeft - productGrid.offsetLeft;
    }

    function updateDots(realIdx) {
      activeSlide = wrapIndex(realIdx, totalRealProducts);
      dotBtns.forEach((d, i) => d.classList.toggle("active", i === activeSlide));
    }

    function jumpInstantTo(card) {
      if (!card) return;
      isJumping = true;
      const prevBehavior = productGrid.style.scrollBehavior;
      productGrid.style.scrollBehavior = "auto";
      productGrid.scrollLeft = cardLeft(card);
      productGrid.style.scrollBehavior = prevBehavior;
      window.requestAnimationFrame(() => { isJumping = false; });
    }

    function alignToFirstRealIfMobile() {
      if (!isMobileCarousel() || totalRealProducts < 2) return;
      jumpInstantTo(realProductCards[activeSlide]);
    }

    function goToRealSlide(targetIdx) {
      if (!isMobileCarousel()) {
        updateDots(targetIdx);
        return;
      }
      if (totalRealProducts < 2) {
        updateDots(0);
        return;
      }
      const wrapped = wrapIndex(targetIdx, totalRealProducts);
      const cards = allCards();
      // Special wrap: moving forward past last real -> animate to firstClone (last DOM item)
      if (activeSlide === totalRealProducts - 1 && targetIdx >= totalRealProducts) {
        productGrid.scrollTo({ left: cardLeft(cards[cards.length - 1]), behavior: "smooth" });
        updateDots(0);
        scheduleSettle();
        return;
      }
      // Special wrap: moving backward before first real -> animate to lastClone (index 0 in DOM)
      if (activeSlide === 0 && targetIdx < 0) {
        productGrid.scrollTo({ left: cardLeft(cards[0]), behavior: "smooth" });
        updateDots(totalRealProducts - 1);
        scheduleSettle();
        return;
      }
      productGrid.scrollTo({ left: cardLeft(realProductCards[wrapped]), behavior: "smooth" });
      updateDots(wrapped);
    }

    function handleScrollSettled() {
      if (isJumping || !isMobileCarousel() || totalRealProducts < 2) return;
      const cards = getVisibleCards();
      const currentLeft = productGrid.scrollLeft;
      let closestIdx = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const dist = Math.abs(cardLeft(card) - currentLeft);
        if (dist < bestDist) {
          bestDist = dist;
          closestIdx = i;
        }
      });

      // If landed on leading clone (last product), silently jump to real last product
      if (closestIdx === 0) {
        updateDots(totalRealProducts - 1);
        jumpInstantTo(realProductCards[totalRealProducts - 1]);
        return;
      }
      // If landed on trailing clone (first product), silently jump to real first product
      if (closestIdx === cards.length - 1) {
        updateDots(0);
        jumpInstantTo(realProductCards[0]);
        return;
      }
      updateDots(closestIdx - 1);
    }

    function scheduleSettle() {
      window.clearTimeout(scrollSettleTimer);
      scrollSettleTimer = window.setTimeout(handleScrollSettled, 130);
    }

    dotBtns.forEach((btn) => {
      btn.addEventListener("click", () => goToRealSlide(Number(btn.dataset.slide)));
    });
    if (prodPrevBtn) prodPrevBtn.addEventListener("click", () => goToRealSlide(activeSlide - 1));
    if (prodNextBtn) prodNextBtn.addEventListener("click", () => goToRealSlide(activeSlide + 1));

    productGrid.addEventListener("scroll", () => {
      if (isJumping) return;
      scheduleSettle();
    }, { passive: true });
    if ("onscrollend" in window) {
      productGrid.addEventListener("scrollend", handleScrollSettled, { passive: true });
    }

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(alignToFirstRealIfMobile, 120);
    }, { passive: true });

    // Start cleanly on the first real product (index 0) on mobile
    window.requestAnimationFrame(alignToFirstRealIfMobile);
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
  const cartDiscountRowEl = document.getElementById("cartDiscountRow");
  const cartDiscountLabelEl = document.getElementById("cartDiscountLabel");
  const cartDiscountEl = document.getElementById("cartDiscount");
  const cartXmasNoteEl = document.getElementById("cartXmasNote");

  function getXmasDiscount(subtotal) {
    if (subtotal > 1199) return { pct: 10, amount: Math.round(subtotal * 0.10) };
    if (subtotal > 599) return { pct: 5, amount: Math.round(subtotal * 0.05) };
    return { pct: 0, amount: 0 };
  }

  function renderCart() {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = cart.reduce((s, i) => s + (i.price ? i.price * i.qty : 0), 0);
    const hasUnpriced = cart.some((i) => !i.price);
    const disc = getXmasDiscount(subtotal);
    const afterDisc = Math.max(0, subtotal - disc.amount);

    cartCountEl.textContent = String(totalQty);
    cartSubtotalEl.textContent = hasUnpriced ? (subtotal > 0 ? `₹${subtotal} + quote` : "To be confirmed") : `₹${subtotal}`;

    if (cartDiscountRowEl && cartDiscountEl && cartDiscountLabelEl) {
      if (disc.pct > 0) {
        cartDiscountRowEl.style.display = "flex";
        cartDiscountLabelEl.textContent = `Christmas Offer (${disc.pct}% OFF)`;
        cartDiscountEl.textContent = `-₹${disc.amount}`;
      } else {
        cartDiscountRowEl.style.display = "none";
      }
    }

    if (cartXmasNoteEl) {
      if (!cart.length) {
        cartXmasNoteEl.textContent = "🎁 5% off ₹599+ · 10% off ₹1,199+ · Freebies in every parcel!";
      } else if (disc.pct === 10) {
        cartXmasNoteEl.textContent = "🎉 10% Christmas Discount unlocked + Freebies in your parcel!";
      } else if (disc.pct === 5) {
        cartXmasNoteEl.textContent = `🎄 5% OFF unlocked! Add ₹${1200 - subtotal} more for 10% OFF + Freebies!`;
      } else {
        cartXmasNoteEl.textContent = `🎁 Freebies included! Add ₹${600 - subtotal} more to unlock 5% OFF.`;
      }
    }

    if (cartShippingEl) cartShippingEl.textContent = cart.length ? "Confirmed on WhatsApp" : "—";
    if (cartTotalEl) cartTotalEl.textContent = cart.length
      ? (hasUnpriced ? (afterDisc > 0 ? `₹${afterDisc} + quote & shipping` : "Confirmed on WhatsApp") : `₹${afterDisc} + shipping`)
      : "₹0";

    if (!cart.length) {
      cartItemsEl.innerHTML = `<p class="muted-text" style="text-align:center;margin-top:40px;">Your cart is empty.</p>`;
      return;
    }

    cartItemsEl.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <div>
          <strong style="display:block;">${item.name}</strong>
          <span class="muted-text" style="font-size:12px;">${item.aesthetic} · ${item.price ? `₹${item.price} × ${item.qty}` : `Qty ${item.qty} (Confirm pages on WhatsApp)`}</span>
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
    const lines = cart.map((i) => i.price
      ? `- ${i.name} (${i.aesthetic}) × ${i.qty} = ₹${i.price * i.qty}`
      : `- ${i.name} (${i.aesthetic}) × ${i.qty} — Page count & total to confirm on WhatsApp`
    );
    const subtotal = cart.reduce((s, i) => s + (i.price ? i.price * i.qty : 0), 0);
    const hasUnpriced = cart.some((i) => !i.price);
    const subtotalText = hasUnpriced ? (subtotal > 0 ? `₹${subtotal} + Writing Order quote` : "To be confirmed on WhatsApp") : `₹${subtotal}`;
    const disc = getXmasDiscount(subtotal);
    const afterDisc = Math.max(0, subtotal - disc.amount);
    const discLine = disc.pct > 0 ? `\nChristmas Discount (${disc.pct}% OFF): -₹${disc.amount}\nTotal After Discount: ₹${afterDisc}${hasUnpriced ? " + Writing Order quote" : ""}` : "";
    const msg = `Hello Assignment With Me! I'd like to order:\n${lines.join("\n")}\nEstimated Subtotal: ${subtotalText}${discLine}\nChristmas Freebies: Included in parcel\nShipping: Please confirm shipping charges`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  // Services
  const servicesGridEl = document.getElementById("servicesGrid");
  if (servicesGridEl) servicesGridEl.innerHTML = SERVICES.map(([title, desc, price]) => `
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


  // New listings handlers (Front Page + 12 Sheets, 2-Ring Binder, Writing Order w/ variable-charge categories)
  const CUSTOM_FIXED_PRODUCTS = {
    "fp-12": { name: "Front Page with 12 Sheets", aesthetic: "Custom Front Page + 12 A4 Sheets", price: 699 },
    "fp-binder": { name: "Customised Front Page with 2-Ring Binder", aesthetic: "Personalised Cover + 2-Ring Binder", price: 299 }
  };
  const VARIABLE_CATEGORIES = new Set(["Diagram", "Charts", "Fine Arts", "Other"]);

  productGrid.querySelectorAll("[data-custom-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = CUSTOM_FIXED_PRODUCTS[btn.dataset.customAdd];
      if (!p) return;
      const key = btn.dataset.customAdd;
      const existing = cart.find((item) => item.key === key);
      if (existing) existing.qty += 1;
      else cart.push({ key, name: p.name, aesthetic: p.aesthetic, price: p.price, qty: 1 });
      renderCart();
      showToast(`Added ${p.name}`);
    });
  });

  const writingCatEl = document.getElementById("writingCategory");
  const writingGsmEl = document.getElementById("writingGsm");
  const writingPagesEl = document.getElementById("writingPages");
  const writingPriceEl = document.getElementById("writingPricePreview");
  const writingUnitEl = document.getElementById("writingPriceUnit");
  const addWritingBtn = document.getElementById("addWritingOrderBtn");

  function isVariableWritingCategory() {
    return writingCatEl ? VARIABLE_CATEGORIES.has(writingCatEl.value) : false;
  }

  function updateWritingPreview() {
    if (!writingPriceEl) return;
    if (isVariableWritingCategory()) {
      writingPriceEl.textContent = "Charges vary";
      if (writingUnitEl) writingUnitEl.textContent = "Confirm on WhatsApp";
      if (writingGsmEl) writingGsmEl.style.display = "none";
      if (writingPagesEl) writingPagesEl.style.display = "none";
      return;
    }
    if (writingGsmEl) writingGsmEl.style.display = "";
    if (writingPagesEl) writingPagesEl.style.display = "";
    const rate = Number(writingGsmEl ? writingGsmEl.value : 30);
    const pages = parseInt(writingPagesEl && writingPagesEl.value ? writingPagesEl.value : "", 10);
    if (pages > 0) {
      writingPriceEl.textContent = `₹${pages * rate}`;
      if (writingUnitEl) writingUnitEl.textContent = `(${pages} pages × ₹${rate}) + Shipping on WhatsApp`;
    } else {
      writingPriceEl.textContent = `₹${rate} / page`;
      if (writingUnitEl) writingUnitEl.textContent = "+ Shipping confirmed on WhatsApp";
    }
  }

  if (writingCatEl) writingCatEl.addEventListener("change", updateWritingPreview);
  if (writingGsmEl) writingGsmEl.addEventListener("change", updateWritingPreview);
  if (writingPagesEl) writingPagesEl.addEventListener("input", updateWritingPreview);
  updateWritingPreview();

  if (addWritingBtn) {
    addWritingBtn.addEventListener("click", () => {
      const cat = writingCatEl ? writingCatEl.value : "Assignment";
      if (isVariableWritingCategory()) {
        const key = `writing__${cat}__variable`;
        const label = `${cat} · Charges vary — confirm on WhatsApp`;
        const existing = cart.find((item) => item.key === key);
        if (existing) existing.qty += 1;
        else cart.push({ key, name: "Writing / Custom Order", aesthetic: label, price: 0, qty: 1 });
        renderCart();
        showToast(`Added ${cat} (confirm charges on WhatsApp)`);
        return;
      }

      const rate = Number(writingGsmEl ? writingGsmEl.value : 30);
      const gsmOpt = writingGsmEl ? writingGsmEl.options[writingGsmEl.selectedIndex] : null;
      const gsmLabel = gsmOpt && gsmOpt.dataset.label ? gsmOpt.dataset.label : `₹${rate}/page`;
      const pages = parseInt(writingPagesEl && writingPagesEl.value ? writingPagesEl.value : "", 10);

      if (pages > 0) {
        const key = `writing__${cat}__${rate}__${pages}`;
        const label = `${cat} · ${pages} pages · ${gsmLabel}`;
        const existing = cart.find((item) => item.key === key);
        if (existing) existing.qty += 1;
        else cart.push({ key, name: "Writing Order", aesthetic: label, price: pages * rate, qty: 1 });
        renderCart();
        showToast(`Added Writing Order (${pages} pages — ₹${pages * rate})`);
      } else {
        const key = `writing__${cat}__${rate}__open`;
        const label = `${cat} · ${gsmLabel} · Page count optional`;
        const existing = cart.find((item) => item.key === key);
        if (existing) existing.qty += 1;
        else cart.push({ key, name: "Writing Order", aesthetic: label, price: 0, qty: 1 });
        renderCart();
        showToast(`Added Writing Order (${cat})`);
      }
    });
  }


  // Returns & Refund Policy Modal
  const policyModal = document.getElementById("policyModal");
  const openPolicyBtn = document.getElementById("openPolicyBtn");
  const openPolicyFromCart = document.getElementById("openPolicyFromCart");
  const closePolicyBtn = document.getElementById("closePolicyBtn");
  function openPolicy() { if (policyModal) policyModal.classList.add("open"); }
  function closePolicy() { if (policyModal) policyModal.classList.remove("open"); }
  if (openPolicyBtn) openPolicyBtn.addEventListener("click", openPolicy);
  if (openPolicyFromCart) openPolicyFromCart.addEventListener("click", openPolicy);
  if (closePolicyBtn) closePolicyBtn.addEventListener("click", closePolicy);
  if (policyModal) policyModal.addEventListener("click", (e) => { if (e.target === policyModal) closePolicy(); });

  loadConfig();
  renderCart();
})();

// Hero 4-Slide Infinite Crossfade Slideshow (3.5s interval, swipe, arrows, pause/resume)
(function initHeroSlideshow() {
  const container = document.getElementById("heroSlideshow");
  if (!container) return;
  const slides = Array.from(container.querySelectorAll(".hero-slide"));
  const dots = Array.from(container.querySelectorAll(".hero-slide-dot"));
  const prevBtn = document.getElementById("heroPrevBtn");
  const nextBtn = document.getElementById("heroNextBtn");
  const total = slides.length;
  if (total < 2) return;

  let current = 0;
  let timer = null;
  let resumeTimer = null;
  let isHovered = false;
  let isTouching = false;
  let touchStartX = 0;
  let touchDeltaX = 0;
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const INTERVAL_MS = 3500;
  const RESUME_DELAY_MS = 1800;

  // Pre-decode all slides to prevent blank flicker on first cycle
  slides.forEach((img) => {
    if (img.decode) img.decode().catch(() => {});
  });

  function wrap(idx) {
    return ((idx % total) + total) % total;
  }

  function showSlide(index) {
    current = wrap(index);
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === current));
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function stopAuto() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
    if (resumeTimer) {
      window.clearTimeout(resumeTimer);
      resumeTimer = null;
    }
  }

  function startAuto() {
    if (reduceMotion || isHovered || isTouching || document.hidden || timer) return;
    timer = window.setInterval(() => showSlide(current + 1), INTERVAL_MS);
  }

  function scheduleResume() {
    stopAuto();
    if (reduceMotion || isHovered || isTouching || document.hidden) return;
    resumeTimer = window.setTimeout(() => {
      resumeTimer = null;
      startAuto();
    }, RESUME_DELAY_MS);
  }

  function navigate(nextIdx) {
    showSlide(nextIdx);
    scheduleResume();
  }

  if (prevBtn) prevBtn.addEventListener("click", () => navigate(current - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => navigate(current + 1));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => navigate(Number(dot.dataset.slide || 0)));
  });

  container.addEventListener("mouseenter", () => {
    isHovered = true;
    stopAuto();
  });
  container.addEventListener("mouseleave", () => {
    isHovered = false;
    startAuto();
  });

  container.addEventListener("touchstart", (e) => {
    isTouching = true;
    touchStartX = e.touches[0].clientX;
    touchDeltaX = 0;
    stopAuto();
  }, { passive: true });

  container.addEventListener("touchmove", (e) => {
    if (!isTouching) return;
    touchDeltaX = e.touches[0].clientX - touchStartX;
  }, { passive: true });

  function finishTouch() {
    if (!isTouching) return;
    isTouching = false;
    if (Math.abs(touchDeltaX) > 40) {
      showSlide(touchDeltaX < 0 ? current + 1 : current - 1);
    }
    touchDeltaX = 0;
    scheduleResume();
  }

  container.addEventListener("touchend", finishTouch, { passive: true });
  container.addEventListener("touchcancel", finishTouch, { passive: true });

  container.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") navigate(current - 1);
    if (e.key === "ArrowRight") navigate(current + 1);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAuto();
    else startAuto();
  });

  startAuto();
})();
