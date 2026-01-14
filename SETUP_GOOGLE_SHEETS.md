# Google Sheets Integration Setup Guide

## Step 1: Set up Google Apps Script

1. Open your Google Sheet (LES)
2. Click on **Extensions** → **Apps Script**
3. Delete any existing code in the editor
4. Copy and paste the entire content from `GoogleSheetScript.js` file
5. Click the **Save** icon (💾)
6. Name your project (e.g., "LES Exam Data Handler")

## Step 2: Deploy the Web App

1. In the Apps Script editor, click **Deploy** → **New deployment**
2. Click the gear icon (⚙️) next to "Select type"
3. Choose **Web app**
4. Fill in the settings:
   - **Description**: "LES Exam Data Collector" (or any name)
   - **Execute as**: **Me** (your email)
   - **Who has access**: **Anyone**
5. Click **Deploy**
6. You may need to authorize the app:
   - Click **Authorize access**
   - Choose your Google account
   - Click **Advanced** → **Go to [Project Name] (unsafe)**
   - Click **Allow**
7. **IMPORTANT**: Copy the **Web App URL** that appears
   - It should look like: `https://script.google.com/macros/s/AKfycby.../exec`

## Step 3: Update Your HTML Files

### For LESEN.html:
1. Open `LESEN.html` in your code editor
2. Find this line (around line 306):
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';
   ```
3. Replace `'YOUR_GOOGLE_SCRIPT_URL_HERE'` with your Web App URL:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby.../exec';
   ```

### For HOREN.html, horen_ubungssatz.html, lesen_ubungssatz.html:
- Repeat the same process for each file
- Find the `GOOGLE_SCRIPT_URL` line and update it with your Web App URL

## Step 4: Test the Integration

1. Open `LESEN.html` in your browser
2. Fill in your name and email
3. Complete the exam
4. Click "Antworten prüfen"
5. You should see "✓ Ergebnis erfolgreich gespeichert!" in the result modal
6. Check your Google Sheet - a new row should appear with:
   - Timestamp
   - Name
   - Email
   - Aufgabe1 score
   - Aufgabe2 score
   - Aufgabe3 score
   - Total score

## Troubleshooting

### If data is not appearing in the sheet:
1. Make sure the sheet name is exactly "LES" (case-sensitive)
2. Verify the Web App URL is correct and ends with `/exec`
3. Check that "Who has access" is set to "Anyone" in deployment settings
4. Try re-deploying: Deploy → Manage deployments → Edit → New version → Deploy

### If you see "Google Script URL nicht konfiguriert":
- You haven't updated the `GOOGLE_SCRIPT_URL` in your HTML file yet

### To update the script after making changes:
1. Make your changes in Apps Script editor
2. Click **Deploy** → **Manage deployments**
3. Click the pencil icon (✏️) to edit
4. Click **Version**: New version
5. Click **Deploy**
6. The URL stays the same, no need to update HTML files again

## Data Privacy Note

The data is stored in your personal Google Sheet and is only accessible to you (and anyone you share the sheet with). Users' data is transmitted securely via HTTPS.
