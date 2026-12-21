/**
 * D-VIVID Consultant — Christmas Study Abroad Campaign Configuration
 *
 * 1. Follow SETUP_GOOGLE_SHEET.md to deploy google-apps-script/Code.gs
 *    as a Google Apps Script Web App.
 * 2. Paste your deployed Web App URL below (it ends with /exec).
 */
window.DVIVID_CONFIG = {
  // Paste your Google Apps Script Web App URL here:
  // Example: "https://script.google.com/macros/s/AKfycbx.../exec"
  googleSheetWebhookUrl: "https://script.google.com/macros/s/AKfycbzKfK90xscpK_loBCvtyGzBVQAyoZels5vL13z1z_ECG5xKt4T9oeCHPhEyj21G2avO/exec",

  // Optional: set a shared secret token matching SHARED_SECRET in Code.gs
  // Leave empty ("") if you haven't set one in Code.gs.
  sharedSecret: "",

  // Campaign metadata saved alongside every lead in Google Sheets
  campaignName: "Christmas 2026 - Study Abroad Enquiry",

  // Optional contact details shown in the header/footer if filled in
  // Leave blank ("") to keep them hidden.
  contactPhone: "+91 75750 20920",
  contactEmail: "",
  websiteUrl: "",
  whatsappNumber: "917575020920" // Digits only with country code, e.g. "919876543210"
};
