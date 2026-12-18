let config = {
  instagramUrl: "https://www.instagram.com/assignmentwithmee/",
  whatsappNumber: "918103900543"
};

function waUrl(message = "Hi Assignment With Me! I would like to enquire about an assignment or decorative sheets.") {
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

async function loadConfig() {
  try {
    const res = await fetch("/api/config");
    if (res.ok) config = { ...config, ...(await res.json()) };
  } catch (_) {}

  ["instagramCta", "instagramFooter"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = config.instagramUrl;
  });

  ["whatsappFloat", "whatsappFooter", "mobileWhatsapp"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = waUrl();
  });
}

/* ---------- 1. Six Assignment Aesthetic Collections ---------- */
const COLLECTIONS = {
  botanical: {
    index: "01 / 06",
    name: "Botanical Elegance",
    badge: "Featured Signature",
    desc: "Calm, editorial Olive Green headings paired with warm Beige borders and crisp Off-White writing space. Crafted for standout academic submissions.",
    primary: "#68745A",
    secondary: "#D8C8AA",
    surface: "#F7F5EF",
    accent: "#B99A68",
    palette: [
      { label: "Olive Green", hex: "#68745A" },
      { label: "Beige", hex: "#D8C8AA" },
      { label: "Off-White", hex: "#F7F5EF" }
    ]
  },
  royal: {
    index: "02 / 06",
    name: "Royal Elegance",
    badge: "Curated Collection",
    desc: "Rich Burgundy titles accented by soft Dusty Pink highlights and crisp Black body hierarchy for a bold, refined academic look.",
    primary: "#6D2932",
    secondary: "#D9AEB6",
    surface: "#FCF8F8",
    accent: "#292B27",
    palette: [
      { label: "Burgundy", hex: "#6D2932" },
      { label: "Dusty Pink", hex: "#D9AEB6" },
      { label: "Black", hex: "#292B27" }
    ]
  },
  ocean: {
    index: "03 / 06",
    name: "Ocean Blue",
    badge: "Curated Collection",
    desc: "Deep Navy Blue headings paired with airy Sky Blue table accents and crisp Black readability—ideal for science and management files.",
    primary: "#1B3B6F",
    secondary: "#9BC4E2",
    surface: "#F6FAFD",
    accent: "#292B27",
    palette: [
      { label: "Navy Blue", hex: "#1B3B6F" },
      { label: "Sky Blue", hex: "#9BC4E2" },
      { label: "Black", hex: "#292B27" }
    ]
  },
  lavender: {
    index: "04 / 06",
    name: "Lavender Dreams",
    badge: "Curated Collection",
    desc: "Graceful Deep Purple titles softened by pastel Lavender highlights and clean Black structure for creative coursework.",
    primary: "#5E4B8B",
    secondary: "#D5C8ED",
    surface: "#FAF8FD",
    accent: "#292B27",
    palette: [
      { label: "Deep Purple", hex: "#5E4B8B" },
      { label: "Lavender", hex: "#D5C8ED" },
      { label: "Black", hex: "#292B27" }
    ]
  },
  earthy: {
    index: "05 / 06",
    name: "Earthy Tones",
    badge: "Curated Collection",
    desc: "Warm Terracotta accents softened with muted Peach highlights and grounded Dark Brown framing for an organic editorial finish.",
    primary: "#B85D43",
    secondary: "#EBC3AE",
    surface: "#FBF6F2",
    accent: "#4B352A",
    palette: [
      { label: "Terracotta", hex: "#B85D43" },
      { label: "Peach", hex: "#EBC3AE" },
      { label: "Dark Brown", hex: "#4B352A" }
    ]
  },
  classic: {
    index: "06 / 06",
    name: "Classic Luxe",
    badge: "Curated Collection",
    desc: "Timeless Black typography refined with Champagne Gold dividers on soft Cream sheets—minimal, authoritative, and clean.",
    primary: "#1F1F1D",
    secondary: "#C6A96E",
    surface: "#FAF6EE",
    accent: "#C6A96E",
    palette: [
      { label: "Black", hex: "#1F1F1D" },
      { label: "Champagne Gold", hex: "#C6A96E" },
      { label: "Cream", hex: "#FAF6EE" }
    ]
  }
};

let activeCollectionKey = "botanical";

function renderCollection(key) {
  const c = COLLECTIONS[key];
  if (!c) return;
  activeCollectionKey = key;

  document.getElementById("collectionIndex").textContent = c.index;
  document.getElementById("collectionBadge").textContent = c.badge;
  document.getElementById("collectionName").textContent = c.name;
  document.getElementById("collectionDesc").textContent = c.desc;

  document.getElementById("collectionPalette").innerHTML = c.palette
    .map((p) => `<span class="palette-chip"><i style="background:${p.hex}"></i>${p.label}</span>`)
    .join("");

  document.getElementById("sheetPreview").style.background = c.surface;
  document.getElementById("previewBorder").style.borderColor = c.primary;
  document.getElementById("previewKicker").style.color = c.primary;
  document.getElementById("previewKicker").textContent = `${c.name.toUpperCase()}  ·  A4`;
  document.getElementById("previewHeading").style.color = c.primary;
  document.getElementById("previewHighlight").style.borderLeftColor = c.primary;
  document.getElementById("previewHighlight").style.background = `${c.secondary}44`;
  document.getElementById("previewTableHead").style.background = c.primary;
  document.getElementById("previewDecor").style.color = c.accent;

  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    const isActive = btn.dataset.collection === key;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
}

document.querySelectorAll(".swatch-btn").forEach((btn) => {
  btn.addEventListener("click", () => renderCollection(btn.dataset.collection));
});

document.getElementById("useCollectionBtn")?.addEventListener("click", () => {
  const select = document.querySelector('[name="collection"]');
  if (select) select.value = COLLECTIONS[activeCollectionKey].name;
  document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
});

/* ---------- 2. Genuine Ready-to-Write Sheets Catalogue ---------- */
const PRODUCTS = [
  { id: "blue-01", color: "blue", title: "Blue & Teal Collection Set", desc: "4 hand-drawn & watercolour designs", img: "/blue-01.png" },
  { id: "blue-02", color: "blue", title: "Watercolour & Vine", desc: "Teal blobs & botanical leaf vine", img: "/blue-02.png" },
  { id: "blue-03", color: "blue", title: "Gingham Cloud (Blue)", desc: "Sky blue plaid clouds & stars", img: "/blue-03.png" },
  { id: "blue-04", color: "blue", title: "Wavy Star Frame", desc: "Minimal teal hand-drawn border", img: "/blue-04.png" },
  { id: "blue-05", color: "blue", title: "Striped Scallop (Blue)", desc: "Teal top & bottom striped scallop", img: "/blue-05.png" },
  { id: "green-01", color: "green", title: "Green Collection Set", desc: "3 hand-drawn & watercolour designs", img: "/green-01.png" },
  { id: "green-02", color: "green", title: "Gingham Cloud (Green)", desc: "Sage green plaid cloud & stars", img: "/green-02.png" },
  { id: "green-03", color: "green", title: "Striped Scallop (Green)", desc: "Sage striped scallops & stars", img: "/green-03.png" },
  { id: "green-04", color: "green", title: "Wavy Dot Frame", desc: "Leaf green waves & paint drops", img: "/green-04.png" },
  { id: "yellow-01", color: "yellow", title: "Yellow & Floral Set", desc: "5 sunny & botanical designs", img: "/yellow-01.png" },
  { id: "yellow-02", color: "yellow", title: "Striped Wave", desc: "Sunny yellow vertical stripes & dots", img: "/yellow-02.png" },
  { id: "yellow-03", color: "yellow", title: "Scallop Cloud Frame", desc: "Sunny yellow scalloped cloud border", img: "/yellow-03.png" },
  { id: "yellow-04", color: "yellow", title: "Gingham Cloud (Yellow)", desc: "Sunny plaid organic clouds & stars", img: "/yellow-04.png" },
  { id: "yellow-05", color: "yellow", title: "Botanical Swirl", desc: "Yellow spirals & leafy branches", img: "/yellow-05.png" },
  { id: "yellow-06", color: "yellow", title: "Floral Dashed Frame", desc: "Marigold blooms & sky dashed line", img: "/yellow-06.png" }
];

let selectedShopFilter = "all";
let selectedGsm = "80 GSM";
let selectedUnitPrice = 25;

function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const visible = selectedShopFilter === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.color === selectedShopFilter);

  grid.innerHTML = visible
    .map((p) => `
      <article class="product-card">
        <div class="product-img" data-product-id="${p.id}">
          <img src="${p.img}" alt="${p.title}" loading="lazy">
        </div>
        <div class="product-body">
          <span class="product-cat">${p.color} · ${selectedGsm}</span>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="product-foot">
            <span class="product-price">₹${selectedUnitPrice}</span>
            <button class="add-cart-btn" type="button" data-add-id="${p.id}">Add to Bag</button>
          </div>
        </div>
      </article>
    `)
    .join("");

  grid.querySelectorAll(".product-img[data-product-id]").forEach((el) => {
    el.addEventListener("click", () => openProductModal(el.dataset.productId));
  });
  grid.querySelectorAll("[data-add-id]").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.dataset.addId));
  });
}

document.querySelectorAll("[data-shop-filter]").forEach((tab) => {
  tab.addEventListener("click", () => {
    selectedShopFilter = tab.dataset.shopFilter;
    document.querySelectorAll("[data-shop-filter]").forEach((t) => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    renderProducts();
  });
});

document.querySelectorAll(".gsm-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedGsm = btn.dataset.gsm;
    selectedUnitPrice = Number(btn.dataset.price);
    document.querySelectorAll(".gsm-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderProducts();
  });
});

/* ---------- 3. Shopping Cart Drawer ---------- */
let cart = [];

function getCartSubtotal() {
  return cart.reduce((sum, i) => sum + i.qty * i.price, 0);
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const key = `${product.id}_${selectedGsm}`;
  const existing = cart.find((item) => item.key === key);
  if (existing) existing.qty += 1;
  else {
    cart.push({
      key,
      title: product.title,
      img: product.img,
      gsm: selectedGsm,
      price: selectedUnitPrice,
      qty: 1
    });
  }
  updateCartUI();
  openCart(true);
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const subtotalEl = document.getElementById("cartSubtotal");

  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = getCartSubtotal();

  if (countEl) countEl.textContent = String(totalQty);
  if (subtotalEl) subtotalEl.textContent = `₹${subtotal}`;

  if (!itemsEl) return;
  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="cart-empty">Your bag is currently empty. Add ready-to-write decorative sheets from the Shop below.</p>`;
    return;
  }

  itemsEl.innerHTML = cart
    .map((item) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.title}">
        <div>
          <strong>${item.title}</strong>
          <small>${item.gsm} · ₹${item.price}</small>
          <div class="qty-row">
            <button class="qty-btn" type="button" data-qty="${item.key}" data-delta="-1">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" type="button" data-qty="${item.key}" data-delta="1">+</button>
          </div>
        </div>
        <button class="cart-remove" type="button" data-remove="${item.key}" aria-label="Remove">&times;</button>
      </div>
    `)
    .join("");

  itemsEl.querySelectorAll("[data-qty]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = cart.find((i) => i.key === btn.dataset.qty);
      if (!target) return;
      target.qty += Number(btn.dataset.delta);
      if (target.qty <= 0) cart = cart.filter((i) => i.key !== target.key);
      updateCartUI();
    });
  });

  itemsEl.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      cart = cart.filter((i) => i.key !== btn.dataset.remove);
      updateCartUI();
    });
  });
}

function openCart(show) {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  drawer?.classList.toggle("open", show);
  backdrop?.classList.toggle("open", show);
  drawer?.setAttribute("aria-hidden", String(!show));
}

document.getElementById("cartToggle")?.addEventListener("click", () => openCart(true));
document.getElementById("cartClose")?.addEventListener("click", () => openCart(false));
document.getElementById("cartBackdrop")?.addEventListener("click", () => openCart(false));

document.getElementById("cartWhatsappCheckout")?.addEventListener("click", () => {
  if (cart.length === 0) return;
  const subtotal = getCartSubtotal();
  const lines = ["Hi Assignment With Me!", "", "*Ready-to-Write Sheets Order*"];
  cart.forEach((i) => lines.push(`• ${i.title} (${i.gsm}) × ${i.qty} = ₹${i.qty * i.price}`));
  lines.push("", `Estimated Subtotal: ₹${subtotal}`, "Please confirm shipping charges and payment details.");
  window.open(waUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
});

/* ---------- 4. Lightbox ---------- */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

function bindLightboxTriggers() {
  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      lightboxImg.src = el.dataset.lightbox;
      lightboxCaption.textContent = el.dataset.caption || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });
}

function closeLightbox() {
  lightbox?.classList.remove("open");
  lightbox?.setAttribute("aria-hidden", "true");
}

document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

/* ---------- 5. Product Detail Quick-View Modal ---------- */
let pmCurrentProduct = null;
let pmGsm = "80 GSM";
let pmUnitPrice = 25;
let pmQty = 1;

function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  pmCurrentProduct = p;
  pmGsm = selectedGsm;
  pmUnitPrice = selectedUnitPrice;
  pmQty = 1;

  document.getElementById("pmImg").src = p.img;
  document.getElementById("pmImg").alt = p.title;
  document.getElementById("pmCategory").textContent = `${p.color.toUpperCase()} · READY-TO-WRITE SHEET`;
  document.getElementById("pmTitle").textContent = p.title;
  document.getElementById("pmDesc").textContent = p.desc;
  document.getElementById("pmFrontPage").checked = false;
  document.getElementById("pmQtyVal").textContent = "1";

  document.querySelectorAll(".pm-opt").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.pmGsm === pmGsm);
  });

  updatePmPrice();
  const backdrop = document.getElementById("productModalBackdrop");
  backdrop?.classList.add("open");
  backdrop?.setAttribute("aria-hidden", "false");
}

function updatePmPrice() {
  const frontPageAdd = document.getElementById("pmFrontPage")?.checked ? 300 : 0;
  const total = (pmUnitPrice * pmQty) + frontPageAdd;
  document.getElementById("pmPrice").innerHTML = `₹${pmUnitPrice} <small>/ sheet</small>`;
  document.getElementById("pmAddToCartBtn").textContent = `Add to Bag — ₹${total}`;
}

function closeProductModal() {
  const backdrop = document.getElementById("productModalBackdrop");
  backdrop?.classList.remove("open");
  backdrop?.setAttribute("aria-hidden", "true");
}

document.getElementById("pmClose")?.addEventListener("click", closeProductModal);
document.getElementById("productModalBackdrop")?.addEventListener("click", (e) => {
  if (e.target.id === "productModalBackdrop") closeProductModal();
});

document.querySelectorAll(".pm-opt").forEach((btn) => {
  btn.addEventListener("click", () => {
    pmGsm = btn.dataset.pmGsm;
    pmUnitPrice = Number(btn.dataset.pmPrice);
    document.querySelectorAll(".pm-opt").forEach((b) => b.classList.toggle("active", b === btn));
    updatePmPrice();
  });
});

document.getElementById("pmFrontPage")?.addEventListener("change", updatePmPrice);
document.getElementById("pmQtyMinus")?.addEventListener("click", () => {
  pmQty = Math.max(1, pmQty - 1);
  document.getElementById("pmQtyVal").textContent = String(pmQty);
  updatePmPrice();
});
document.getElementById("pmQtyPlus")?.addEventListener("click", () => {
  pmQty += 1;
  document.getElementById("pmQtyVal").textContent = String(pmQty);
  updatePmPrice();
});

document.getElementById("pmAddToCartBtn")?.addEventListener("click", () => {
  if (!pmCurrentProduct) return;
  const size = document.getElementById("pmSize")?.value || "A4";
  const addFrontPage = document.getElementById("pmFrontPage")?.checked;

  const key = `${pmCurrentProduct.id}_${pmGsm}_${size}`;
  const existing = cart.find((i) => i.key === key);
  if (existing) existing.qty += pmQty;
  else {
    cart.push({
      key,
      title: `${pmCurrentProduct.title} (${size})`,
      img: pmCurrentProduct.img,
      gsm: pmGsm,
      price: pmUnitPrice,
      qty: pmQty
    });
  }

  if (addFrontPage) {
    const fpKey = `frontpage_${pmCurrentProduct.id}`;
    const existingFp = cart.find((i) => i.key === fpKey);
    if (existingFp) existingFp.qty += 1;
    else {
      cart.push({
        key: fpKey,
        title: `Custom Front Page — ${pmCurrentProduct.title}`,
        img: pmCurrentProduct.img,
        gsm: "Custom Design",
        price: 300,
        qty: 1
      });
    }
  }

  updateCartUI();
  closeProductModal();
  openCart(true);
});

/* ---------- 6. Checkout & Razorpay Payment Flow ---------- */
function openCheckoutModal() {
  if (cart.length === 0) return;
  openCart(false);

  const subtotal = getCartSubtotal();
  document.getElementById("coSummary").innerHTML = cart
    .map((i) => `<div class="co-summary-row"><span>${i.title} (${i.gsm}) × ${i.qty}</span><strong>₹${i.qty * i.price}</strong></div>`)
    .join("");
  document.getElementById("coSubtotal").textContent = `₹${subtotal}`;
  document.getElementById("coTotal").textContent = `₹${subtotal}`;
  document.getElementById("coStatus").textContent = "";
  document.getElementById("checkoutFormView").style.display = "block";
  document.getElementById("checkoutSuccessView").style.display = "none";

  const backdrop = document.getElementById("checkoutModalBackdrop");
  backdrop?.classList.add("open");
  backdrop?.setAttribute("aria-hidden", "false");
}

function closeCheckoutModal() {
  const backdrop = document.getElementById("checkoutModalBackdrop");
  backdrop?.classList.remove("open");
  backdrop?.setAttribute("aria-hidden", "true");
}

document.getElementById("openCheckoutBtn")?.addEventListener("click", openCheckoutModal);
document.getElementById("coClose")?.addEventListener("click", closeCheckoutModal);
document.getElementById("coDoneBtn")?.addEventListener("click", closeCheckoutModal);
document.getElementById("checkoutModalBackdrop")?.addEventListener("click", (e) => {
  if (e.target.id === "checkoutModalBackdrop") closeCheckoutModal();
});

function showOrderConfirmation({ ref, paymentId, statusLabel, customer, total }) {
  const lines = [
    `Hi Assignment With Me!`,
    ``,
    `*Shop Order (${ref})*`,
    `Payment: ${statusLabel}${paymentId ? ` (${paymentId})` : ""}`,
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}, ${customer.cityState} - ${customer.pincode}`,
    ``,
    ...cart.map((i) => `• ${i.title} (${i.gsm}) × ${i.qty} = ₹${i.qty * i.price}`),
    ``,
    `Total: ₹${total}`
  ];

  document.getElementById("coSuccessText").textContent = paymentId
    ? "Your payment has been verified. Save your reference below or message us on WhatsApp for dispatch updates."
    : "Your order brief is ready. Tap below to confirm payment & dispatch on WhatsApp.";

  document.getElementById("coRefCard").innerHTML = `
    <div><strong>Order Reference:</strong> ${ref}</div>
    <div><strong>Status:</strong> ${statusLabel}</div>
    ${paymentId ? `<div><strong>Payment ID:</strong> ${paymentId}</div>` : ""}
    <div><strong>Total Amount:</strong> ₹${total}</div>
    <div><strong>Deliver To:</strong> ${customer.cityState} (${customer.pincode})</div>
  `;

  document.getElementById("coSuccessWa").href = waUrl(lines.join("\n"));
  document.getElementById("checkoutFormView").style.display = "none";
  document.getElementById("checkoutSuccessView").style.display = "block";
  cart = [];
  updateCartUI();
}

document.getElementById("checkoutForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const statusEl = document.getElementById("coStatus");
  const payBtn = document.getElementById("coPayBtn");
  const customer = Object.fromEntries(new FormData(e.target).entries());
  const total = getCartSubtotal();
  const ref = `AWM-SHOP-${Math.floor(100000 + Math.random() * 900000)}`;

  if (!config.razorpayKeyId || typeof window.Razorpay === "undefined") {
    showOrderConfirmation({
      ref,
      paymentId: "",
      statusLabel: "Awaiting WhatsApp Confirmation",
      customer,
      total
    });
    return;
  }

  try {
    payBtn.disabled = true;
    statusEl.textContent = "Creating secure Razorpay order...";

    const orderRes = await fetch("/api/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: total, customer: { ...customer, service: "Ready-to-Write Sheets" } })
    });
    const order = await orderRes.json();

    if (!orderRes.ok || !order.id) {
      throw new Error(order.error || "Could not create payment order.");
    }

    const rzp = new window.Razorpay({
      key: config.razorpayKeyId,
      amount: order.amount,
      currency: order.currency,
      name: "Assignment With Me",
      description: `Order ${ref}`,
      order_id: order.id,
      prefill: { name: customer.name, email: customer.email, contact: customer.phone },
      theme: { color: "#68745A" },
      handler: async (response) => {
        statusEl.textContent = "Verifying payment...";
        const verifyRes = await fetch("/api/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response)
        });
        const verifyData = await verifyRes.json();
        if (verifyRes.ok && verifyData.verified) {
          showOrderConfirmation({
            ref,
            paymentId: response.razorpay_payment_id,
            statusLabel: "Paid (Verified)",
            customer,
            total
          });
        } else {
          statusEl.textContent = "Payment verification failed. Please contact us on WhatsApp with your payment ID.";
        }
      }
    });

    rzp.on("payment.failed", (resp) => {
      statusEl.textContent = resp.error?.description || "Payment was not completed.";
    });

    rzp.open();
  } catch (err) {
    statusEl.textContent = `${err.message} Falling back to WhatsApp confirmation.`;
    showOrderConfirmation({
      ref,
      paymentId: "",
      statusLabel: "Pending Confirmation",
      customer,
      total
    });
  } finally {
    payBtn.disabled = false;
  }
});

/* ---------- 7. Custom Enquiry Form ---------- */
document.querySelectorAll("[data-prefill-service]").forEach((el) => {
  el.addEventListener("click", () => {
    const select = document.querySelector('[name="service"]');
    if (select) select.value = el.dataset.prefillService;
  });
});

const fileInput = document.querySelector('input[name="attachment"]');
const fileNameEl = document.getElementById("fileName");
fileInput?.addEventListener("change", () => {
  const file = fileInput.files?.[0];
  fileNameEl.textContent = file
    ? `${file.name} selected — please also attach it in the WhatsApp chat.`
    : "No file selected.";
});

document.getElementById("orderForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  const ref = `AWM-${Math.floor(100000 + Math.random() * 900000)}`;

  const lines = [
    `Hi Assignment With Me!`,
    ``,
    `*Custom Assignment Enquiry (${ref})*`,
    `Name: ${data.name}`,
    `WhatsApp: ${data.phone}`,
    data.email ? `Email: ${data.email}` : "",
    `Service: ${data.service}`,
    `Sheet Size: ${data.sheetSize}`,
    `Paper Quality: ${data.gsm}`,
    `Aesthetic Collection: ${data.collection}`,
    data.pageCount ? `Approx. Pages: ${data.pageCount}` : "",
    data.subject ? `Topic / Subject: ${data.subject}` : "",
    data.deadline ? `Deadline: ${data.deadline}` : "",
    data.location ? `Delivery Location: ${data.location}` : "",
    data.details ? `\nInstructions:\n${data.details}` : "",
    ``,
    `Please review and share a custom quotation.`
  ].filter(Boolean);

  document.getElementById("formStatus").innerHTML = `
    <div class="ref-box">
      <strong>Enquiry Reference: ${ref}</strong><br>
      WhatsApp is opening with your brief pre-filled. Please attach any reference files directly inside the chat.
    </div>
  `;
  window.open(waUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
});

/* ---------- 8. Mobile Menu & Scroll Reveal ---------- */
const mobileBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");

mobileBtn?.addEventListener("click", () => {
  const open = mobileDrawer.classList.toggle("open");
  mobileBtn.setAttribute("aria-expanded", String(open));
  mobileDrawer.setAttribute("aria-hidden", String(!open));
});

mobileDrawer?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileDrawer.classList.remove("open");
    mobileBtn.setAttribute("aria-expanded", "false");
    mobileDrawer.setAttribute("aria-hidden", "true");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------- Init ---------- */
renderCollection("botanical");
renderProducts();
bindLightboxTriggers();
loadConfig();
