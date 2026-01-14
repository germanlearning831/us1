# ✅ Google Sheets Integration Complete!

I've added Google Sheets integration to save exam results automatically. Here's what has been set up:

## 📋 What's Been Added

### 1. **User Information Forms**
- Added name and email input fields at the top of each exam page
- LESEN.html ✅
- HOREN.html ✅

### 2. **Data Collection**
When students complete the exam and click "Antworten prüfen", the following data is automatically sent to your Google Sheet:
- **Timestamp** - When the exam was submitted
- **Name** - Student's name
- **Email** - Student's email
- **Aufgabe1** - Score for task 1 (0-10 points)
- **Aufgabe2** - Score for task 2 (0-10 points)
- **Aufgabe3** - Score for task 3 (0-10 points)
- **Score** - Total score (0-30 points)

### 3. **Files Created**
- `GoogleSheetScript.js` - The script to paste in Google Apps Script
- `SETUP_GOOGLE_SHEETS.md` - Complete setup instructions

## 🚀 Next Steps (IMPORTANT!)

### You MUST do these steps for it to work:

1. **Open your Google Sheet** (the one you showed me with columns: timestamp, name, email, aufgabe1, aufgabe2, aufgabe3, score)

2. **Create the Apps Script:**
   - In your Google Sheet, click **Extensions** → **Apps Script**
   - Delete any existing code
   - Open the file `GoogleSheetScript.js` I created
   - Copy ALL the code and paste it into Apps Script
   - Click **Save** (💾 icon)

3. **Deploy the Web App:**
   - Click **Deploy** → **New deployment**
   - Click the gear icon → Select **Web app**
   - Set:
     - Execute as: **Me**
     - Who has access: **Anyone**
   - Click **Deploy**
   - **COPY THE WEB APP URL** (looks like: https://script.google.com/macros/s/AKfycby.../exec)

4. **Update Your HTML Files:**
   
   In **LESEN.html**, find this line (around line 306):
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';
   ```
   Replace with your URL:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby.../exec';
   ```

   In **HOREN.html**, find the same line (around line 828) and update it.

## ✨ Features

- ✅ Automatic data submission to Google Sheets
- ✅ Real-time save status shown to students ("Speichern...", then "✓ Ergebnis erfolgreich gespeichert!")
- ✅ Error handling if Google Script URL is not configured
- ✅ Mobile-friendly input fields (16px font size to prevent iOS zoom)
- ✅ Secure HTTPS transmission
- ✅ No page refresh needed - data sent in background

## 📊 Google Sheet Structure

Your sheet should have these columns (which you already have):
| timestamp | name | email | aufgabe1 | aufgabe2 | aufgabe3 | score |
|-----------|------|-------|----------|----------|----------|-------|

New rows will be automatically added when students submit their exams!

## 🧪 Testing

1. Open `LESEN.html` or `HOREN.html` in your browser
2. Fill in name and email
3. Complete the exam and click "Antworten prüfen"
4. You should see "✓ Ergebnis erfolgreich gespeichert!"
5. Check your Google Sheet - new row should appear!

## 📖 Full Documentation

See `SETUP_GOOGLE_SHEETS.md` for complete step-by-step instructions with screenshots details.

---

**Need help?** If you get stuck on any step, let me know and I'll guide you through it!
