(function () {
  "use strict";

  const cfg = window.STUDIO_CONFIG;
  if (!cfg) return;

  const state = {
    selectedEventId: cfg.eventTypes[0].id,
    selectedTier: "Essential",
    lastReceiptText: ""
  };

  // DOM References
  const eventsGrid = document.getElementById("events-grid");
  const eventPillGrid = document.getElementById("event-pill-grid");
  const eventSelect = document.getElementById("event-type-select");
  const tierButtons = document.querySelectorAll(".tier-option");
  const tierDetailText = document.getElementById("tier-detail-text");

  const dateInput = document.getElementById("event-date");
  const venueInput = document.getElementById("event-venue");
  const nameInput = document.getElementById("customer-name");
  const phoneInput = document.getElementById("customer-phone");
  const notesInput = document.getElementById("event-notes");

  const orderForm = document.getElementById("event-order-form");
  const orderWaBtn = document.getElementById("order-whatsapp-btn");
  const receiptBox = document.getElementById("order-receipt");
  const receiptRef = document.getElementById("receipt-ref");
  const receiptMessage = document.getElementById("receipt-message");
  const receiptWaLink = document.getElementById("receipt-wa-link");
  const copyReceiptBtn = document.getElementById("copy-receipt-btn");

  // Summary DOM
  const summaryImage = document.getElementById("summary-image");
  const summaryBadge = document.getElementById("summary-badge");
  const summaryTitle = document.getElementById("summary-title");
  const summaryDeliverables = document.getElementById("summary-deliverables");
  const summaryTier = document.getElementById("summary-tier");
  const summaryDate = document.getElementById("summary-date");
  const summaryVenue = document.getElementById("summary-venue");

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  function getShareUrl() {
    if (cfg.websiteLink && cfg.websiteLink.trim()) {
      return cfg.websiteLink.trim();
    }
    return window.location.href.split("#")[0];
  }

  function buildWhatsAppUrl(text) {
    const encoded = encodeURIComponent(text);
    return `https://wa.me/${cfg.whatsappDigits}?text=${encoded}`;
  }

  function getSelectedEvent() {
    return (
      cfg.eventTypes.find((item) => item.id === state.selectedEventId) ||
      cfg.eventTypes[0]
    );
  }

  function hydrateStudioDetails() {
    // Populate simple text targets
    document.querySelectorAll("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (cfg[key]) el.textContent = cfg[key];
    });

    const defaultWaUrl = buildWhatsAppUrl(
      `Hello ${cfg.name} (Tanuku)! I would like to inquire about booking an event shoot.`
    );

    const waTargets = [
      "nav-whatsapp",
      "hero-whatsapp-btn",
      "strip-wa-link",
      "summary-wa-pill",
      "card-wa-link",
      "footer-wa"
    ];
    waTargets.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = defaultWaUrl;
    });

    const igTargets = [
      "hero-ig-btn",
      "strip-ig-link",
      "summary-ig-pill",
      "card-ig-link",
      "footer-ig"
    ];
    igTargets.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = cfg.instagramUrl;
    });

    const mapTargets = ["card-map-link", "directions-btn", "footer-map"];
    mapTargets.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = cfg.mapsLink;
    });

    const mapFrame = document.getElementById("tanuku-map-frame");
    if (mapFrame && cfg.mapsEmbedQuery) {
      mapFrame.src = `https://maps.google.com/maps?q=${encodeURIComponent(
        cfg.mapsEmbedQuery
      )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
    }

    const siteDisplay = document.getElementById("display-site-link");
    if (siteDisplay) {
      const url = getShareUrl();
      siteDisplay.textContent = url.startsWith("http")
        ? url.replace(/^https?:\/\//, "")
        : "Click Photo Studio · Tanuku";
    }
  }

  function renderEventCards() {
    eventsGrid.innerHTML = cfg.eventTypes
      .map(
        (ev) => `
        <article class="event-card" data-event-id="${ev.id}">
          <div class="event-card-media">
            <img src="${ev.image}" alt="${ev.title} photography by ${cfg.name}" loading="lazy" />
            <span class="event-badge">${ev.badge}</span>
          </div>
          <div class="event-card-body">
            <h3>${ev.title}</h3>
            <p>${ev.shortDesc}</p>
            <div class="event-deliverables">${ev.deliverables}</div>
            <div class="event-card-actions">
              <button type="button" class="btn btn-primary btn-sm select-event-btn" data-select-event="${ev.id}">
                Order ${ev.title.split("&")[0].trim()} →
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    eventsGrid.querySelectorAll("[data-select-event]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-select-event");
        selectEvent(id);
        document.getElementById("order").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderOrderSelectors() {
    eventPillGrid.innerHTML = cfg.eventTypes
      .map(
        (ev) => `
        <button
          type="button"
          class="event-pill ${ev.id === state.selectedEventId ? "is-active" : ""}"
          data-pill-event="${ev.id}"
        >
          ${ev.title}
        </button>
      `
      )
      .join("");

    eventSelect.innerHTML = cfg.eventTypes
      .map((ev) => `<option value="${ev.id}">${ev.title}</option>`)
      .join("");
    eventSelect.value = state.selectedEventId;

    eventPillGrid.querySelectorAll("[data-pill-event]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectEvent(btn.getAttribute("data-pill-event"));
      });
    });

    eventSelect.addEventListener("change", (e) => {
      selectEvent(e.target.value);
    });

    tierButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedTier = btn.getAttribute("data-tier");
        tierButtons.forEach((b) =>
          b.classList.toggle("is-active", b.getAttribute("data-tier") === state.selectedTier)
        );
        updateSummary();
      });
    });
  }

  function selectEvent(eventId) {
    state.selectedEventId = eventId;
    eventSelect.value = eventId;
    eventPillGrid.querySelectorAll("[data-pill-event]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-pill-event") === eventId);
    });
    updateSummary();
  }

  function updateSummary() {
    const ev = getSelectedEvent();
    tierDetailText.textContent = `${state.selectedTier}: ${ev.packages[state.selectedTier]}`;

    summaryImage.src = ev.image;
    summaryImage.alt = ev.title;
    summaryBadge.textContent = ev.badge;
    summaryTitle.textContent = ev.title;
    summaryDeliverables.textContent = ev.deliverables;
    summaryTier.textContent = state.selectedTier;

    summaryDate.textContent = dateInput.value
      ? new Date(dateInput.value + "T00:00:00").toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric"
        })
      : "Not selected yet";

    summaryVenue.textContent = venueInput.value.trim() || "Tanuku & Surrounding Areas";
  }

  function buildOrderMessage(refCode) {
    const ev = getSelectedEvent();
    const lines = [
      `Hello ${cfg.name} (Tanuku)!`,
      `I would like to order event photography:`,
      ``,
      `• Order Ref: ${refCode}`,
      `• Event Type: ${ev.title}`,
      `• Package: ${state.selectedTier} (${ev.packages[state.selectedTier]})`,
      `• Event Date: ${dateInput.value || "To be decided"}`,
      `• Venue / Area: ${venueInput.value.trim() || "Tanuku"}`,
      `• Customer Name: ${nameInput.value.trim() || "Guest"}`,
      `• Phone / WhatsApp: ${phoneInput.value.trim() || "Not provided"}`
    ];
    if (notesInput.value.trim()) {
      lines.push(`• Notes: ${notesInput.value.trim()}`);
    }
    return lines.join("\n");
  }

  function generateRefCode() {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `CPS-${num}`;
  }

  function validateOrderInputs() {
    if (!nameInput.value.trim()) {
      nameInput.focus();
      showToast("Please enter your name to continue.");
      return false;
    }
    if (!phoneInput.value.trim()) {
      phoneInput.focus();
      showToast("Please enter your phone or WhatsApp number.");
      return false;
    }
    return true;
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (_) {
      showToast("Could not copy automatically — please select and copy.");
    }
    document.body.removeChild(temp);
  }

  function bindEvents() {
    [dateInput, venueInput].forEach((input) => {
      input.addEventListener("input", updateSummary);
    });

    // Default minimum date to today
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;

    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateOrderInputs()) return;

      const refCode = generateRefCode();
      const message = buildOrderMessage(refCode);
      state.lastReceiptText = message;

      receiptRef.textContent = `Ref: ${refCode}`;
      receiptMessage.textContent = message;
      receiptWaLink.href = buildWhatsAppUrl(message);
      receiptBox.hidden = false;

      showToast("Order summary created! Send via WhatsApp or copy details.");
    });

    orderWaBtn.addEventListener("click", () => {
      const refCode = generateRefCode();
      const message = buildOrderMessage(refCode);
      window.open(buildWhatsAppUrl(message), "_blank", "noopener");
    });

    copyReceiptBtn.addEventListener("click", () => {
      if (state.lastReceiptText) {
        copyText(state.lastReceiptText, "Order summary copied!");
      }
    });

    const copyLinkHandler = () => {
      copyText(getShareUrl(), "Studio link copied to clipboard!");
    };

    document.getElementById("copy-studio-link-btn").addEventListener("click", copyLinkHandler);
    document.getElementById("card-copy-link").addEventListener("click", copyLinkHandler);
  }

  // Initialize
  hydrateStudioDetails();
  renderEventCards();
  renderOrderSelectors();
  updateSummary();
  bindEvents();
})();
