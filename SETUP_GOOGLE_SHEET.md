# Connect D-VIVID Study Abroad Form to Google Sheets

This landing page saves every submitted lead directly into a **Google Sheet** using a free, built-in **Google Apps Script Web App** — no paid third-party tools or backend server required.

---

## Step 1: Open Your Ready-Made Google Sheet
Your spreadsheet is already created and formatted for you:
- **Sheet Name:** `D-VIVID Christmas 2026 Leads`
- **Link:** [Open D-VIVID Christmas 2026 Leads](https://docs.google.com/spreadsheets/d/1uwi9yhClZAN-pRpLcn5rUGAPTl2hbAFXioESp3o8yq0/edit)
- **Spreadsheet ID:** `1uwi9yhClZAN-pRpLcn5rUGAPTl2hbAFXioESp3o8yq0`

*(The `Leads` tab, column headers, D-VIVID Royal Blue formatting, frozen header row, column widths, and `Asia/Kolkata` timezone are already configured.)*

## Step 2: Add the Apps Script Code
1. In your spreadsheet menu, click **Extensions → Apps Script**.
2. Delete any default `function myFunction() {}` code in `Code.gs`.
3. Open [google-apps-script/Code.gs](google-apps-script/Code.gs) from this folder, copy everything, and paste it into the Apps Script editor.
4. Click **Save** (`Ctrl + S`).

## Step 3: Deploy as a Web App
1. Click **Deploy → New deployment** (top right).
2. Click the gear icon beside **Select type** and choose **Web app**.
3. Set:
   - **Description:** `D-VIVID Christmas Lead Form`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Click **Deploy**.
5. When prompted, click **Authorize access**, choose your Google account, click **Advanced → Go to ... (unsafe)** (standard warning for your own script), and click **Allow**.
6. Copy the **Web app URL** (it looks like `https://script.google.com/macros/s/AKfycb.../exec`).

## Step 4: Paste the URL Into `config.js`
1. Open [config.js](config.js).
2. Paste your copied URL into `googleSheetWebhookUrl`:
   ```js
   googleSheetWebhookUrl: "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec",
   ```
3. Optional: fill in `contactPhone`, `contactEmail`, `websiteUrl`, or `whatsappNumber` in `config.js` if you want them displayed in the page header/footer.

## Step 5: Test It!
1. Open the Web app URL directly in your browser — you should see:
   ```json
   {"status":"ok","service":"D-VIVID Consultant Study Abroad Lead Collector","sheet":"Leads"}
   ```
2. Open `index.html` in your browser, submit a test enquiry, and check your Google Sheet!
3. The script automatically creates a **`Leads`** tab with a styled **D-VIVID Royal Blue** header row containing:
   - Submitted At (IST)
   - Full Name
   - Phone / WhatsApp
   - Email
   - City
   - Preferred Countries (`USA, Canada, UK, Australia, New Zealand, Dubai, Malaysia, EU`)
   - Highest Qualification
   - Planned Intake
   - Study Goal / Message
   - Campaign
   - Source URL, UTM Source, UTM Medium, UTM Campaign

---

## Deploying Online (Optional)
You can host the whole folder (`index.html`, `styles.css`, `script.js`, `config.js`, and `assets/`) on:
- **Netlify** (drag & drop the folder)
- **Vercel**
- **GitHub Pages**
- Any standard **cPanel / shared web hosting** (`public_html`)

> **Note:** Whenever you edit `Code.gs` later, deploy a **New version** under **Deploy → Manage deployments** so the live URL runs your updated code.
