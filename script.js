/**
 * D-VIVID Consultant — Dark Theme Christmas 2026 Landing Page
 * Features:
 *  - Synced multi-select country pills across Hero, Form, Cards & Footer (all 8 destinations)
 *  - Crisp inline SVG flags (consistent across Windows, macOS, iOS & Android)
 *  - Starry night + gentle snowfall canvas animation
 *  - Interactive Santa Flying Car turbo boost & moon stardust burst
 *  - Cursor-tracking spotlight hover cards + Scroll reveal animations
 *  - Full validation & Google Apps Script Web App submission
 */

(function () {
  "use strict";

  const CONFIG = window.DVIVID_CONFIG || {};

  const DESTINATIONS = [
    {
      id: "USA",
      label: "USA",
      fullName: "United States",
      code: "USA",
      desc: "World-leading research universities, flexible degree pathways, and STEM career opportunities.",
      flagSvg: `
        <svg class="flag-svg" viewBox="0 0 38 26" aria-hidden="true">
          <rect width="38" height="26" fill="#FFFFFF"/>
          <g fill="#B22234">
            <rect y="0" width="38" height="2"/><rect y="4" width="38" height="2"/>
            <rect y="8" width="38" height="2"/><rect y="12" width="38" height="2"/>
            <rect y="16" width="38" height="2"/><rect y="20" width="38" height="2"/>
            <rect y="24" width="38" height="2"/>
          </g>
          <rect width="16" height="14" fill="#3C3B6E"/>
          <g fill="#FFFFFF">
            <circle cx="3" cy="3" r="0.9"/><circle cx="7.5" cy="3" r="0.9"/><circle cx="12" cy="3" r="0.9"/>
            <circle cx="5.2" cy="5.8" r="0.9"/><circle cx="9.8" cy="5.8" r="0.9"/><circle cx="13.6" cy="5.8" r="0.9"/>
            <circle cx="3" cy="8.6" r="0.9"/><circle cx="7.5" cy="8.6" r="0.9"/><circle cx="12" cy="8.6" r="0.9"/>
            <circle cx="5.2" cy="11.3" r="0.9"/><circle cx="9.8" cy="11.3" r="0.9"/>
          </g>
        </svg>`
    },
    {
      id: "Canada",
      label: "Canada",
      fullName: "Canada",
      code: "CA",
      desc: "Welcoming multicultural campuses, practical co-op programs, and strong post-study pathways.",
      flagSvg: `
        <svg class="flag-svg" viewBox="0 0 38 26" aria-hidden="true">
          <rect width="38" height="26" fill="#FFFFFF"/>
          <rect width="9" height="26" fill="#D80621"/>
          <rect x="29" width="9" height="26" fill="#D80621"/>
          <path d="M19 5l1.6 3.5 3.1-1-.9 3.2 2.4 1.6-2.5 1.3.4 2.2-3.4-.6V20h-1.4v-4.8l-3.4.6.4-2.2-2.5-1.3 2.4-1.6-.9-3.2 3.1 1z" fill="#D80621"/>
        </svg>`
    },
    {
      id: "UK",
      label: "UK",
      fullName: "United Kingdom",
      code: "UK",
      desc: "Prestigious historic institutions, accelerated 1-year Master's degrees, and global recognition.",
      flagSvg: `
        <svg class="flag-svg" viewBox="0 0 38 26" aria-hidden="true">
          <rect width="38" height="26" fill="#012169"/>
          <path d="M0 0L38 26M38 0L0 26" stroke="#FFFFFF" stroke-width="5"/>
          <path d="M0 0L38 26M38 0L0 26" stroke="#C8102E" stroke-width="2.4"/>
          <path d="M19 0V26M0 13H38" stroke="#FFFFFF" stroke-width="7"/>
          <path d="M19 0V26M0 13H38" stroke="#C8102E" stroke-width="4.2"/>
        </svg>`
    },
    {
      id: "Australia",
      label: "Australia",
      fullName: "Australia",
      code: "AUS",
      desc: "High quality of life, globally ranked universities, and vibrant student-friendly cities.",
      flagSvg: `
        <svg class="flag-svg" viewBox="0 0 38 26" aria-hidden="true">
          <rect width="38" height="26" fill="#00008B"/>
          <rect width="19" height="13" fill="#012169"/>
          <path d="M0 0L19 13M19 0L0 13" stroke="#FFFFFF" stroke-width="2.8"/>
          <path d="M0 0L19 13M19 0L0 13" stroke="#C8102E" stroke-width="1.3"/>
          <path d="M9.5 0V13M0 6.5H19" stroke="#FFFFFF" stroke-width="3.8"/>
          <path d="M9.5 0V13M0 6.5H19" stroke="#C8102E" stroke-width="2.2"/>
          <g fill="#FFFFFF">
            <circle cx="9.5" cy="19.5" r="2.1"/>
            <circle cx="28" cy="7" r="1.4"/><circle cx="32.5" cy="11.5" r="1.4"/>
            <circle cx="24" cy="12" r="1.4"/><circle cx="28.5" cy="19.5" r="1.5"/>
          </g>
        </svg>`
    },
    {
      id: "New Zealand",
      label: "New Zealand",
      fullName: "New Zealand",
      code: "NZ",
      desc: "Safe, innovative learning environment with hands-on education and supportive campus culture.",
      flagSvg: `
        <svg class="flag-svg" viewBox="0 0 38 26" aria-hidden="true">
          <rect width="38" height="26" fill="#00247D"/>
          <path d="M0 0L19 13M19 0L0 13" stroke="#FFFFFF" stroke-width="2.8"/>
          <path d="M0 0L19 13M19 0L0 13" stroke="#CC142B" stroke-width="1.3"/>
          <path d="M9.5 0V13M0 6.5H19" stroke="#FFFFFF" stroke-width="3.8"/>
          <path d="M9.5 0V13M0 6.5H19" stroke="#CC142B" stroke-width="2.2"/>
          <g fill="#CC142B" stroke="#FFFFFF" stroke-width="0.7">
            <circle cx="29" cy="6.2" r="1.6"/><circle cx="33" cy="11.2" r="1.5"/>
            <circle cx="25.2" cy="11.6" r="1.4"/><circle cx="29" cy="19" r="1.8"/>
          </g>
        </svg>`
    },
    {
      id: "Dubai",
      label: "Dubai",
      fullName: "Dubai (UAE)",
      code: "UAE",
      desc: "Global branch campuses, modern business hub, and exciting career exposure close to home.",
      flagSvg: `
        <svg class="flag-svg" viewBox="0 0 38 26" aria-hidden="true">
          <rect x="10" y="0" width="28" height="8.7" fill="#00732F"/>
          <rect x="10" y="8.7" width="28" height="8.7" fill="#FFFFFF"/>
          <rect x="10" y="17.4" width="28" height="8.6" fill="#000000"/>
          <rect x="0" y="0" width="10" height="26" fill="#FF0000"/>
        </svg>`
    },
    {
      id: "Malaysia",
      label: "Malaysia",
      fullName: "Malaysia",
      code: "MY",
      desc: "Affordable international degrees, UK/Australian branch campuses, and a lively student hub.",
      flagSvg: `
        <svg class="flag-svg" viewBox="0 0 38 26" aria-hidden="true">
          <rect width="38" height="26" fill="#FFFFFF"/>
          <g fill="#CC0001">
            <rect y="0" width="38" height="2.6"/><rect y="5.2" width="38" height="2.6"/>
            <rect y="10.4" width="38" height="2.6"/><rect y="15.6" width="38" height="2.6"/>
            <rect y="20.8" width="38" height="2.6"/>
          </g>
          <rect width="18" height="14.5" fill="#010066"/>
          <circle cx="8" cy="7.2" r="4.1" fill="#FFCC00"/>
          <circle cx="9.4" cy="7.2" r="3.4" fill="#010066"/>
          <circle cx="12.6" cy="7.2" r="1.7" fill="#FFCC00"/>
        </svg>`
    },
    {
      id: "EU",
      label: "EU",
      fullName: "Europe (EU)",
      code: "EU",
      desc: "Diverse English-taught programs, rich culture, and strong academic & career mobility across Europe.",
      flagSvg: `
        <svg class="flag-svg" viewBox="0 0 38 26" aria-hidden="true">
          <rect width="38" height="26" fill="#003399"/>
          <g fill="#FFCC00" transform="translate(19,13)">
            <circle cx="0" cy="-7.5" r="1.15"/><circle cx="3.75" cy="-6.5" r="1.15"/>
            <circle cx="6.5" cy="-3.75" r="1.15"/><circle cx="7.5" cy="0" r="1.15"/>
            <circle cx="6.5" cy="3.75" r="1.15"/><circle cx="3.75" cy="6.5" r="1.15"/>
            <circle cx="0" cy="7.5" r="1.15"/><circle cx="-3.75" cy="6.5" r="1.15"/>
            <circle cx="-6.5" cy="3.75" r="1.15"/><circle cx="-7.5" cy="0" r="1.15"/>
            <circle cx="-6.5" cy="-3.75" r="1.15"/><circle cx="-3.75" cy="-6.5" r="1.15"/>
          </g>
        </svg>`
    }
  ];

  const MAX_COUNTRIES = 3;
  const selectedCountries = new Set();
  let limitWarningTimer = null;

  // DOM References
  const countryPicker = document.getElementById("country-picker");
  const countryCount = document.getElementById("country-count");
  const destinationsGrid = document.getElementById("destinations-grid");
  const heroChips = document.querySelectorAll(".hero-country-chip");
  const footerCountryLinks = document.querySelectorAll("[data-select-country]");

  const formWrapper = document.getElementById("form-wrapper");
  const form = document.getElementById("lead-form");
  const submitBtn = document.getElementById("submit-btn");
  const formAlert = document.getElementById("form-alert");
  const successPanel = document.getElementById("success-panel");
  const successMessage = document.getElementById("success-message");
  const successSummary = document.getElementById("success-summary");
  const demoBanner = document.getElementById("demo-banner");
  const resetBtn = document.getElementById("reset-form-btn");

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Render Country Multi-Select Pills inside the Boarding Pass form
  function renderCountryPicker() {
    if (!countryPicker) return;
    countryPicker.innerHTML = DESTINATIONS.map(
      (d) => `
        <button type="button" class="country-pill" data-country="${d.id}" aria-pressed="false">
          ${d.flagSvg}
          <span>${d.label}</span>
        </button>
      `
    ).join("");

    countryPicker.querySelectorAll(".country-pill").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        toggleCountry(btn.dataset.country);
        if (selectedCountries.has(btn.dataset.country)) {
          spawnStarBurst(e.clientX, e.clientY, 6);
        }
      });
    });
  }

  // Render Destination Cards Grid with Spotlight Hover Effect
  function renderDestinationsGrid() {
    if (!destinationsGrid) return;
    destinationsGrid.innerHTML = DESTINATIONS.map(
      (d) => `
        <article class="dest-card spotlight-card reveal" data-dest-card="${d.id}">
          <div class="dest-top">
            ${d.flagSvg}
            <span class="dest-code">${d.code}</span>
          </div>
          <h3 class="dest-name">${d.fullName}</h3>
          <p class="dest-desc">${d.desc}</p>
          <button type="button" class="dest-action" data-pick-country="${d.id}">
            Select &amp; Enquire &rarr;
          </button>
        </article>
      `
    ).join("");

    destinationsGrid.querySelectorAll("[data-pick-country]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const countryId = btn.dataset.pickCountry;
        if (!selectedCountries.has(countryId) && selectedCountries.size >= MAX_COUNTRIES) {
          showLimitWarning();
          scrollToForm();
          return;
        }
        selectedCountries.add(countryId);
        syncCountryUI();
        clearFieldError("countries");
        spawnStarBurst(e.clientX, e.clientY, 10);
        scrollToForm();
      });
    });

    bindSpotlightCards();
    observeReveals();
  }

  function showLimitWarning() {
    setFieldError("countries", `Maximum ${MAX_COUNTRIES} destinations allowed. Unselect one to choose another.`);
    if (countryPicker) {
      countryPicker.classList.remove("limit-shake");
      void countryPicker.offsetWidth;
      countryPicker.classList.add("limit-shake");
    }
    if (countryCount) {
      countryCount.classList.remove("limit-shake");
      void countryCount.offsetWidth;
      countryCount.classList.add("limit-shake");
    }
    clearTimeout(limitWarningTimer);
    limitWarningTimer = setTimeout(() => {
      if (selectedCountries.size > 0 && selectedCountries.size <= MAX_COUNTRIES) {
        clearFieldError("countries");
      }
    }, 3200);
  }

  function toggleCountry(countryId) {
    if (selectedCountries.has(countryId)) {
      selectedCountries.delete(countryId);
      clearFieldError("countries");
    } else {
      if (selectedCountries.size >= MAX_COUNTRIES) {
        showLimitWarning();
        return;
      }
      selectedCountries.add(countryId);
      clearFieldError("countries");
    }
    syncCountryUI();
  }

  function syncCountryUI() {
    const count = selectedCountries.size;
    const isMax = count >= MAX_COUNTRIES;
    if (countryCount) {
      countryCount.textContent = isMax
        ? `${count} / ${MAX_COUNTRIES} (max)`
        : `${count} / ${MAX_COUNTRIES} selected`;
      countryCount.classList.toggle("is-max", isMax);
    }

    document.querySelectorAll(".country-pill").forEach((btn) => {
      const active = selectedCountries.has(btn.dataset.country);
      btn.classList.toggle("is-selected", active);
      btn.classList.toggle("is-maxed", isMax && !active);
      btn.setAttribute("aria-pressed", String(active));
    });

    heroChips.forEach((chip) => {
      const active = selectedCountries.has(chip.dataset.country);
      chip.classList.toggle("is-selected", active);
      chip.classList.toggle("is-maxed", isMax && !active);
    });

    document.querySelectorAll(".dest-card").forEach((card) => {
      const id = card.dataset.destCard;
      const active = selectedCountries.has(id);
      card.classList.toggle("is-selected", active);
      const actionBtn = card.querySelector(".dest-action");
      if (actionBtn) {
        actionBtn.innerHTML = active
          ? "Selected &#10003; &nbsp;Go to Form"
          : isMax
            ? "Max 3 Selected"
            : "Select &amp; Enquire &rarr;";
      }
    });
  }

  function scrollToForm() {
    const target = document.getElementById("enquiry-form");
    if (!target) return;
    if (!successPanel.hidden) {
      successPanel.hidden = true;
      formWrapper.hidden = false;
    }
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      const nameInput = document.getElementById("fullName");
      if (nameInput && !nameInput.value.trim()) nameInput.focus({ preventScroll: true });
    }, 520);
  }

  heroChips.forEach((chip) => {
    chip.addEventListener("click", (e) => {
      const id = chip.dataset.country;
      const wasSelected = selectedCountries.has(id);
      toggleCountry(id);
      if (!wasSelected && selectedCountries.has(id)) {
        spawnStarBurst(e.clientX, e.clientY, 6);
      }
    });
  });

  footerCountryLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const id = link.dataset.selectCountry;
      if (!selectedCountries.has(id) && selectedCountries.size >= MAX_COUNTRIES) {
        showLimitWarning();
        scrollToForm();
        return;
      }
      selectedCountries.add(id);
      syncCountryUI();
      clearFieldError("countries");
      scrollToForm();
    });
  });

  // Optional Contact Details from config.js
  function applyOptionalConfig() {
    const contactWrap = document.getElementById("footer-contact");
    if (contactWrap) {
      const items = [];
      if (CONFIG.contactPhone) {
        const cleanTel = CONFIG.contactPhone.replace(/[^+\d]/g, "");
        items.push(`<a href="tel:${cleanTel}">Phone: ${escapeHtml(CONFIG.contactPhone)}</a>`);
      }
      if (CONFIG.contactEmail) {
        items.push(`<a href="mailto:${escapeHtml(CONFIG.contactEmail)}">Email: ${escapeHtml(CONFIG.contactEmail)}</a>`);
      }
      if (CONFIG.websiteUrl) {
        items.push(`<a href="${escapeHtml(CONFIG.websiteUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(CONFIG.websiteUrl.replace(/^https?:\/\//, ""))}</a>`);
      }
      contactWrap.innerHTML = items.join("");
    }

    const waFab = document.getElementById("whatsapp-fab");
    if (waFab && CONFIG.whatsappNumber) {
      const digits = String(CONFIG.whatsappNumber).replace(/\D/g, "");
      if (digits.length >= 8) {
        const msg = encodeURIComponent("Merry Christmas! I'd like to enquire about studying abroad with D-VIVID Consultant.");
        waFab.href = `https://wa.me/${digits}?text=${msg}`;
        waFab.hidden = false;
      }
    }
  }

  // Interactive Moon & Santa Car Stardust Burst
  function spawnStarBurst(x, y, count = 12) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!x && !y) return;
    const symbols = ["✦", "★", "•", "✧"];
    const colors = ["#F5D97B", "#FFFFFF", "#FF6E7A", "#7CE8FF"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "burst-star";
      el.textContent = symbols[i % symbols.length];
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.color = colors[i % colors.length];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 36 + Math.random() * 58;
      el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 900);
    }
  }

  const nightMoon = document.getElementById("night-moon");
  if (nightMoon) {
    const triggerMoon = (e) => {
      const rect = nightMoon.getBoundingClientRect();
      const cx = e && e.clientX ? e.clientX : rect.left + rect.width / 2;
      const cy = e && e.clientY ? e.clientY : rect.top + rect.height / 2;
      spawnStarBurst(cx, cy, 16);
    };
    nightMoon.addEventListener("click", triggerMoon);
    nightMoon.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerMoon(e);
      }
    });
  }

  const santaRunner = document.getElementById("santa-car-runner");
  if (santaRunner) {
    santaRunner.addEventListener("click", (e) => {
      spawnStarBurst(e.clientX, e.clientY, 18);
      santaRunner.classList.add("is-boosting");
      window.dispatchEvent(new CustomEvent("dvivid:glitter-boost"));
      setTimeout(() => santaRunner.classList.remove("is-boosting"), 1800);
    });
  }

  // Cursor-Tracking Spotlight Glow
  function bindSpotlightCards() {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  // Smooth Scroll Reveal Animations
  let revealObserver = null;
  function observeReveals() {
    const els = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
    }
    els.forEach((el) => revealObserver.observe(el));
  }

  // Validation helpers
  function setFieldError(name, message) {
    const errEl = document.getElementById(`err-${name}`);
    if (errEl) errEl.textContent = message;
    if (name === "countries") {
      if (countryPicker) countryPicker.classList.add("has-error");
      return;
    }
    const input = document.getElementById(name);
    if (input) input.classList.add("has-error");
  }

  function clearFieldError(name) {
    const errEl = document.getElementById(`err-${name}`);
    if (errEl) errEl.textContent = "";
    if (name === "countries") {
      if (countryPicker) countryPicker.classList.remove("has-error");
      return;
    }
    const input = document.getElementById(name);
    if (input) input.classList.remove("has-error");
  }

  function clearAllErrors() {
    ["fullName", "phone", "email", "city", "countries", "qualification", "intake"].forEach(clearFieldError);
    if (formAlert) {
      formAlert.hidden = true;
      formAlert.textContent = "";
    }
  }

  function validateForm() {
    clearAllErrors();
    let valid = true;

    const fullName = form.fullName.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();
    const city = form.city.value.trim();
    const qualification = form.qualification.value;
    const intake = form.intake.value;

    if (fullName.length < 2) {
      setFieldError("fullName", "Please enter your full name.");
      valid = false;
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setFieldError("phone", "Please enter a valid phone / WhatsApp number.");
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setFieldError("email", "Please enter a valid email address.");
      valid = false;
    }

    if (city.length < 2) {
      setFieldError("city", "Please enter your current city.");
      valid = false;
    }

    if (selectedCountries.size === 0) {
      setFieldError("countries", "Please select at least one destination.");
      valid = false;
    } else if (selectedCountries.size > MAX_COUNTRIES) {
      setFieldError("countries", `Please select no more than ${MAX_COUNTRIES} destinations.`);
      valid = false;
    }

    if (!qualification) {
      setFieldError("qualification", "Please select your highest qualification.");
      valid = false;
    }

    if (!intake) {
      setFieldError("intake", "Please select your planned intake.");
      valid = false;
    }

    return valid;
  }

  ["fullName", "phone", "email", "city", "qualification", "intake"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", () => clearFieldError(id));
    el.addEventListener("change", () => clearFieldError(id));
  });

  function setLoading(isLoading) {
    submitBtn.disabled = isLoading;
    const label = submitBtn.querySelector(".btn-label");
    const spinner = submitBtn.querySelector(".btn-spinner");
    const arrow = submitBtn.querySelector(".btn-arrow");
    if (label) label.textContent = isLoading ? "Saving Your Enquiry..." : "Submit Enquiry & Claim Guidance";
    if (spinner) spinner.hidden = !isLoading;
    if (arrow) arrow.style.display = isLoading ? "none" : "";
  }

  function showFormAlert(msg) {
    if (!formAlert) return;
    formAlert.textContent = msg;
    formAlert.hidden = false;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getUtmParams() {
    const params = new URLSearchParams(window.location.search);
    return {
      utmSource: params.get("utm_source") || "",
      utmMedium: params.get("utm_medium") || "",
      utmCampaign: params.get("utm_campaign") || ""
    };
  }

  function showSuccess(payload, isDemoMode) {
    formWrapper.hidden = true;
    successPanel.hidden = false;

    const rect = successPanel.getBoundingClientRect();
    spawnStarBurst(rect.left + rect.width / 2, rect.top + 60, 18);

    successMessage.textContent = `Thank you, ${payload.fullName}! Wishing you a joyful Christmas and an exciting global 2027. A D-VIVID counsellor will connect with you shortly.`;

    successSummary.innerHTML = `
      <div><strong>Destination(s):</strong> ${escapeHtml(payload.countries.join(", "))}</div>
      <div><strong>Qualification:</strong> ${escapeHtml(payload.qualification)}</div>
      <div><strong>Planned Intake:</strong> ${escapeHtml(payload.intake)}</div>
      <div><strong>Phone:</strong> ${escapeHtml(payload.phone)}</div>
    `;

    demoBanner.hidden = !isDemoMode;
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const utm = getUtmParams();
      const payload = {
        fullName: form.fullName.value.trim(),
        phone: form.phone.value.trim(),
        email: form.email.value.trim(),
        city: form.city.value.trim(),
        countries: Array.from(selectedCountries),
        qualification: form.qualification.value,
        intake: form.intake.value,
        message: form.message.value.trim(),
        website: form.website ? form.website.value : "",
        campaign: CONFIG.campaignName || "Christmas 2026 - Study Abroad Enquiry",
        pageUrl: window.location.href,
        utmSource: utm.utmSource,
        utmMedium: utm.utmMedium,
        utmCampaign: utm.utmCampaign,
        secret: CONFIG.sharedSecret || ""
      };

      const webhookUrl = String(CONFIG.googleSheetWebhookUrl || "").trim();

      if (!webhookUrl) {
        try {
          const prev = JSON.parse(localStorage.getItem("dvivid_preview_leads") || "[]");
          prev.push({ ...payload, submittedAt: new Date().toISOString() });
          localStorage.setItem("dvivid_preview_leads", JSON.stringify(prev));
        } catch (_) {
          // Ignore storage issues
        }
        showSuccess(payload, true);
        return;
      }

      setLoading(true);
      try {
        const response = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error("Could not reach the Google Sheet endpoint.");
        }

        let result = null;
        try {
          result = await response.json();
        } catch (_) {
          throw new Error("Unexpected response from Google Sheet endpoint. Please check Web App deployment settings.");
        }

        if (result && result.status === "error") {
          throw new Error(result.message || "Unable to save your enquiry right now.");
        }

        showSuccess(payload, false);
      } catch (err) {
        showFormAlert(
          err && err.message
            ? `${err.message} Please try again in a moment.`
            : "Something went wrong while submitting your enquiry. Please try again."
        );
      } finally {
        setLoading(false);
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      selectedCountries.clear();
      syncCountryUI();
      clearAllErrors();
      successPanel.hidden = true;
      formWrapper.hidden = false;
    });
  }

  // Starry Sky + Gentle Falling Snow Canvas
  function initNightSky() {
    const canvas = document.getElementById("snow-canvas");
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes = [];
    let stars = [];
    let rafId = null;
    let tick = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = Math.max(1, Math.floor(rect.width));
      height = canvas.height = Math.max(1, Math.floor(rect.height));

      const starCount = Math.min(95, Math.max(40, Math.floor((width * height) / 14000)));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.85,
        r: 0.7 + Math.random() * 1.4,
        baseAlpha: 0.25 + Math.random() * 0.65,
        speed: 0.015 + Math.random() * 0.03,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() > 0.7
      }));

      const flakeCount = Math.min(64, Math.max(24, Math.floor((width * height) / 19000)));
      flakes = Array.from({ length: flakeCount }, () => createFlake(true));
    }

    function createFlake(randomY) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10,
        r: 1.0 + Math.random() * 2.3,
        speedY: 0.35 + Math.random() * 0.72,
        drift: (Math.random() - 0.5) * 0.4,
        alpha: 0.22 + Math.random() * 0.48,
        phase: Math.random() * Math.PI * 2
      };
    }

    function step() {
      tick++;
      ctx.clearRect(0, 0, width, height);

      // Twinkling background stars
      for (const s of stars) {
        const a = Math.max(0.08, s.baseAlpha * (0.65 + 0.35 * Math.sin(tick * s.speed + s.phase)));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.warm ? `rgba(255, 236, 175, ${a})` : `rgba(218, 234, 255, ${a})`;
        ctx.fill();
      }

      // Soft falling snowflakes
      for (const f of flakes) {
        f.phase += 0.012;
        f.y += f.speedY;
        f.x += f.drift + Math.sin(f.phase) * 0.25;

        if (f.y > height + 8) Object.assign(f, createFlake(false));
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(step);
    }

    resize();
    step();
    window.addEventListener("resize", resize);
    window.addEventListener("beforeunload", () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  // Real-Time Golden Glitter Trail Following the Rear End of Santa's Sleigh
  function initSleighGlitterTrail() {
    const canvas = document.getElementById("glitter-canvas");
    const sleighImg = document.querySelector(".santa-sleigh-img");
    const runner = document.getElementById("santa-car-runner");
    if (!canvas || !sleighImg || !runner) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    let boostFrames = 0;

    const palette = [
      "255, 248, 200", // Champagne white-gold
      "255, 224, 102", // Bright 24k gold
      "245, 200, 66",  // Rich holiday gold
      "218, 165, 32",  // Deep metallic gold
      "255, 255, 255"  // Diamond glint
    ];

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = Math.max(1, Math.floor(rect.width));
      height = canvas.height = Math.max(1, Math.floor(rect.height));
    }

    function drawDiamondGlint(x, y, size, alpha, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(${color}, ${alpha})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = "rgba(255, 215, 70, 0.9)";
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(size * 0.18, -size * 0.18, size, 0);
      ctx.quadraticCurveTo(size * 0.18, size * 0.18, 0, size);
      ctx.quadraticCurveTo(-size * 0.18, size * 0.18, -size, 0);
      ctx.quadraticCurveTo(-size * 0.18, -size * 0.18, 0, -size);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function spawnFromRearEnd(emitCount) {
      const hostRect = canvas.getBoundingClientRect();
      const sRect = sleighImg.getBoundingClientRect();
      const opacity = parseFloat(window.getComputedStyle(runner).opacity || "0");

      // Only emit when sleigh is actually visible inside the sky viewport
      if (opacity < 0.08 || sRect.width < 20) return;

      // Minimal, depth-scaled rear-end glitter dust (shrinks & softens as sleigh flies into 3D distance)
      const depth = Math.min(1.08, Math.max(0.32, sRect.width / 520));
      for (let i = 0; i < emitCount; i++) {
        const anchorX = sRect.left - hostRect.left + sRect.width * (0.04 + Math.random() * 0.13);
        const anchorY = sRect.top - hostRect.top + sRect.height * (0.72 + Math.random() * 0.21);
        const isGlint = Math.random() > 0.85;
        particles.push({
          x: anchorX,
          y: anchorY,
          vx: (-0.85 - Math.random() * 1.4) * depth,
          vy: (0.22 + Math.random() * 0.95) * depth,
          life: 1,
          decay: 0.015 + Math.random() * 0.018,
          size: (isGlint ? 2.1 + Math.random() * 2.0 : 0.7 + Math.random() * 1.3) * depth,
          isGlint,
          twinkle: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.14 + Math.random() * 0.16,
          color: palette[Math.floor(Math.random() * palette.length)]
        });
      }

      // Keep trail minimal and refined
      if (particles.length > 85) {
        particles.splice(0, particles.length - 85);
      }
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      const perFrame = boostFrames > 0 ? 4 : Math.random() > 0.35 ? 2 : 1;
      if (boostFrames > 0) boostFrames--;
      spawnFromRearEnd(perFrame);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy += 0.01; // Subtle downward float
        p.life -= p.decay;
        p.twinkle += p.twinkleSpeed;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const shimmer = 0.55 + 0.45 * Math.sin(p.twinkle);
        // Quadratic fade-out so the ending tail feathers lightly & softly into the dark sky
        const alpha = Math.max(0, Math.min(0.68, p.life * p.life * shimmer * 0.75));
        const scale = 0.35 + 0.65 * p.life;

        if (p.isGlint) {
          drawDiamondGlint(p.x, p.y, p.size * scale, alpha, p.color);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * scale, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
          ctx.shadowBlur = 4;
          ctx.shadowColor = "rgba(255, 212, 85, 0.45)";
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      rafId = window.requestAnimationFrame(step);
    }

    window.addEventListener("dvivid:glitter-boost", () => {
      boostFrames = 90;
    });

    resize();
    step();
    window.addEventListener("resize", resize);
    window.addEventListener("beforeunload", () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  // Full-bleed background 3D Santa video: reliable autoplay across all browsers & devices + sound toggle
  function initHeroVideo() {
    const video = document.getElementById("hero-santa-video");
    const soundBtn = document.getElementById("video-sound-btn");
    if (!video) return;

    // Set DOM properties explicitly so Chrome, Edge, Safari & iOS allow instant autoplay
    video.defaultMuted = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const tryPlay = () => {
      if (!video.paused) return;
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    tryPlay();
    video.addEventListener("loadeddata", tryPlay, { once: true });
    video.addEventListener("canplay", tryPlay, { once: true });

    // Resume smoothly if the browser paused it for Battery Saver / Low Power Mode until first gesture
    const unlockPlay = () => {
      tryPlay();
      window.removeEventListener("pointerdown", unlockPlay);
      window.removeEventListener("touchstart", unlockPlay);
      window.removeEventListener("keydown", unlockPlay);
    };
    window.addEventListener("pointerdown", unlockPlay, { passive: true });
    window.addEventListener("touchstart", unlockPlay, { passive: true });
    window.addEventListener("keydown", unlockPlay, { passive: true });

    // Resume when tab becomes visible again
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) tryPlay();
    });

    if (soundBtn) {
      const iconMuted = soundBtn.querySelector(".icon-muted");
      const iconSound = soundBtn.querySelector(".icon-sound");
      const label = soundBtn.querySelector(".sound-label");

      soundBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        video.muted = !video.muted;
        if (!video.muted) {
          const p = video.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        }
        if (iconMuted) iconMuted.hidden = !video.muted;
        if (iconSound) iconSound.hidden = video.muted;
        if (label) label.textContent = video.muted ? "Sound" : "Mute";
        soundBtn.setAttribute("aria-label", video.muted ? "Unmute Christmas video" : "Mute Christmas video");
      });
    }
  }

  // Initialize
  renderCountryPicker();
  renderDestinationsGrid();
  syncCountryUI();
  applyOptionalConfig();
  bindSpotlightCards();
  observeReveals();
  initNightSky();
  initHeroVideo();
})();
