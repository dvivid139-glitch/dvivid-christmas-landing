/**
 * D-VIVID Consultant — Christmas 2026 Study Abroad Lead Capture
 * Google Apps Script Web App (bound to a Google Sheet)
 *
 * Setup steps: see SETUP_GOOGLE_SHEET.md
 */

const SHEET_NAME = "Leads";
const SHARED_SECRET = ""; // Optional: match DVIVID_CONFIG.sharedSecret if used

const HEADERS = [
  "Submitted At (IST)",
  "Full Name",
  "Phone / WhatsApp",
  "Email",
  "City",
  "Preferred Countries",
  "Highest Qualification",
  "Planned Intake",
  "Study Goal / Message",
  "Campaign",
  "Source URL",
  "UTM Source",
  "UTM Medium",
  "UTM Campaign"
];

/**
 * Health check endpoint (open the /exec URL in a browser to verify deployment)
 */
function doGet() {
  return jsonResponse({
    status: "ok",
    service: "D-VIVID Consultant Study Abroad Lead Collector",
    sheet: SHEET_NAME
  });
}

/**
 * Receives lead form submissions from the landing page (JSON text/plain or form-encoded)
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const data = parsePayload_(e);

    if (SHARED_SECRET && data.secret !== SHARED_SECRET) {
      return jsonResponse({ status: "error", message: "Unauthorized request." });
    }

    // Basic honeypot check against bots
    if (data.website && String(data.website).trim() !== "") {
      return jsonResponse({ status: "success", message: "Enquiry received." });
    }

    const fullName = cleanText_(data.fullName, 120);
    const phone = cleanText_(data.phone, 40);
    const email = cleanText_(data.email, 160);
    const city = cleanText_(data.city, 100);
    const countries = Array.isArray(data.countries)
      ? data.countries.map(function (c) { return cleanText_(c, 40); }).filter(Boolean).join(", ")
      : cleanText_(data.countries, 240);

    if (!fullName || !phone || !email || !countries) {
      return jsonResponse({
        status: "error",
        message: "Please fill in all required fields (Name, Phone, Email, and Destination)."
      });
    }

    const sheet = getOrCreateSheet_();
    const timestamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss");

    sheet.appendRow([
      timestamp,
      safeCell_(fullName),
      safeCell_("'" + phone), // Keep leading '+' and zeros intact
      safeCell_(email),
      safeCell_(city),
      safeCell_(countries),
      safeCell_(cleanText_(data.qualification, 80)),
      safeCell_(cleanText_(data.intake, 60)),
      safeCell_(cleanText_(data.message, 1000)),
      safeCell_(cleanText_(data.campaign, 120)),
      safeCell_(cleanText_(data.pageUrl, 300)),
      safeCell_(cleanText_(data.utmSource, 100)),
      safeCell_(cleanText_(data.utmMedium, 100)),
      safeCell_(cleanText_(data.utmCampaign, 100))
    ]);

    return jsonResponse({
      status: "success",
      message: "Thank you! Your study abroad enquiry has been saved."
    });
  } catch (err) {
    return jsonResponse({
      status: "error",
      message: "Server error while saving enquiry: " + err.message
    });
  } finally {
    lock.releaseLock();
  }
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setBackground("#013F91"); // D-VIVID Royal Blue
    headerRange.setFontColor("#FFFFFF");
    headerRange.setFontWeight("bold");
    headerRange.setHorizontalAlignment("left");
    headerRange.setVerticalAlignment("middle");
    sheet.setRowHeight(1, 34);
    sheet.setFrozenRows(1);

    // Helpful column widths
    const widths = [165, 180, 150, 220, 140, 230, 160, 130, 280, 210, 240, 120, 120, 140];
    widths.forEach(function (w, i) {
      sheet.setColumnWidth(i + 1, w);
    });
  }

  return sheet;
}

function parsePayload_(e) {
  if (!e) return {};
  if (e.postData && e.postData.contents) {
    const raw = e.postData.contents;
    try {
      return JSON.parse(raw);
    } catch (_) {
      // Fallback to form parameters
    }
  }
  return e.parameter || {};
}

function cleanText_(val, maxLen) {
  if (val === undefined || val === null) return "";
  return String(val).replace(/\r\n/g, " ").replace(/[\r\n]/g, " ").trim().slice(0, maxLen || 200);
}

/**
 * Prevents Google Sheets formula injection when user input starts with =, +, -, or @
 */
function safeCell_(val) {
  const str = String(val || "");
  if (/^[=+\-@]/.test(str) && str.charAt(0) !== "'") {
    return "'" + str;
  }
  return str;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
