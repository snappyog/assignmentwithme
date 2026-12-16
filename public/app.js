let config = {
  instagramUrl: "https://www.instagram.com/assignmentwithmee/",
  whatsappNumber: "918103900543"
};

const SHEET_PRICES = {
  "100 GSM": { "Single Sheet": 18, "Pack of 20": 320 },
  "180 GSM": { "Single Sheet": 28, "Pack of 20": 510 }
};

function waUrl(message = "Hi Assignment With Me! ✨ I want to discuss a project.") {
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

async function loadConfig() {
  try {
    const res = await fetch("/api/config");
    if (res.ok) config = { ...config, ...(await res.json()) };
  } catch (_) {}

  ["instagramTop", "instagramWork", "instagramFooter"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = config.instagramUrl;
  });

  ["whatsappFooter", "whatsappFloat", "heroWhatsapp"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = waUrl();
  });
}

document.querySelectorAll(".pricing-wa[data-package]").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const packageName = link.dataset.package;
    const message = [
      "Hi Assignment With Me! ✨",
      "",
      `I’m interested in the *${packageName}* package.`,
      "",
      "Approx. pages: ",
      "Subject / project: ",
      "Deadline: ",
      "",
      "Please share the details and final quote."
    ].join("\n");
    window.open(waUrl(message), "_blank", "noopener,noreferrer");
  });
});

document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const select = document.querySelector('[name="service"]');
    if (select) select.value = link.dataset.service;
  });
});

// Colour filter tabs above the 3 sections
const colourTabs = document.querySelectorAll(".colour-tab[data-filter]");
const colourSections = document.querySelectorAll(".colour-section[data-colour-section]");

colourTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;
    colourTabs.forEach(t => {
      const isActive = t === tab;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });
    colourSections.forEach(section => {
      const show = filter === "all" || section.dataset.colourSection === filter;
      section.classList.toggle("is-hidden", !show);
    });
  });
});

// Auto-update sheet price & total price from GSM + Pack + Quantity
const gsmSelect = document.querySelector('[name="gsm"]');
const packSelect = document.querySelector('[name="pack"]');
const sheetQtyInput = document.querySelector('[name="sheetQuantity"]');
const priceInput = document.querySelector('[name="price"]');
const totalPriceInput = document.querySelector('[name="totalPrice"]');

function updateSheetPrice() {
  if (!gsmSelect || !packSelect || !priceInput || !totalPriceInput) return;
  const unitPrice = SHEET_PRICES[gsmSelect.value]?.[packSelect.value];
  if (!unitPrice) {
    priceInput.value = "";
    totalPriceInput.value = "";
    return;
  }
  const qty = Math.max(1, parseInt(sheetQtyInput?.value, 10) || 1);
  priceInput.value = `₹${unitPrice}`;
  totalPriceInput.value = `₹${unitPrice * qty}`;
}

gsmSelect?.addEventListener("change", updateSheetPrice);
packSelect?.addEventListener("change", updateSheetPrice);
sheetQtyInput?.addEventListener("input", updateSheetPrice);
sheetQtyInput?.addEventListener("change", updateSheetPrice);

// Pre-fill Colour, Service, and Style when "Use Style" is clicked
document.querySelectorAll("[data-border-style]").forEach(link => {
  link.addEventListener("click", () => {
    const serviceSelect = document.querySelector('[name="service"]');
    if (serviceSelect) serviceSelect.value = "Decorative Border Sheets";

    const colourSelect = document.querySelector('[name="colour"]');
    if (colourSelect && link.dataset.colour) {
      colourSelect.value = link.dataset.colour;
    }

    const styleInput = document.querySelector('[name="style"]');
    if (styleInput && link.dataset.borderStyle) {
      styleInput.value = link.dataset.borderStyle;
    }
  });
});

const fileInput = document.querySelector('input[name="attachment"]');
const fileName = document.getElementById("fileName");
if (fileInput && fileName) {
  fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    fileName.textContent = file
      ? `${file.name} selected. Send it in the WhatsApp chat after opening it.`
      : "Optional — attach a reference if helpful, or send it directly on WhatsApp.";
  });
}

const form = document.getElementById("orderForm");
const statusEl = document.getElementById("formStatus");

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  const fields = [
    ["Name", data.name],
    ["Their WhatsApp", data.phone],
    ["Email", data.email],
    ["For", data.audience],
    ["Service", data.service],
    ["Colour", data.colour],
    ["Style", data.style],
    ["GSM", data.gsm],
    ["Pack", data.pack],
    ["Sheets / packs", data.price ? data.sheetQuantity : ""],
    ["Sheet price", data.price],
    ["Total price", data.totalPrice],
    ["Pages/Slides", data.quantity],
    ["Deadline", data.deadline],
    ["Budget", data.budget]
  ].filter(([, value]) => value && String(value).trim());

  const lines = ["Hi Assignment With Me! ✨", "", "*Project Enquiry*"];
  fields.forEach(([label, value]) => lines.push(`${label}: ${value}`));
  if (data.details?.trim()) {
    lines.push("", "*Requirement:*", data.details.trim());
  }
  lines.push("", "I’d like to discuss the details and get a quote.");

  statusEl.innerHTML = `WhatsApp is opening with your message. <strong>You can add photos/files directly in the chat.</strong>`;
  window.open(waUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
});

loadConfig();
