// Google Apps Script for Google Sheet
// Instructions:
// 1. Open your Google Sheet
// 2. Go to Extensions > Apps Script
// 3. Delete any existing code and paste this entire script
// 4. Click "Deploy" > "New deployment"
// 5. Select type: "Web app"
// 6. Execute as: "Me"
// 7. Who has access: "Anyone"
// 8. Click "Deploy" and copy the Web App URL
// 9. Paste the URL in your HTML files where indicated

function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Get the sheet name from the data (either 'LES' or 'HOR')
    const sheetName = data.sheet || 'LES';
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
    
    if (!sheet) {
      return ContentService.createTextOutput(JSON.stringify({
        'status': 'error',
        'message': `Sheet "${sheetName}" not found`
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Get current timestamp
    const timestamp = new Date();
    
    // Append the data to the sheet
    sheet.appendRow([
      timestamp,
      data.name || '',
      data.email || '',
      data.aufgabe1 || 0,
      data.aufgabe2 || 0,
      data.aufgabe3 || 0,
      data.score || 0
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'success',
      'message': 'Data saved successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    const action = e.parameter.action;
    
    if (action === 'getData') {
      // Get data from both sheets
      const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
      const lesSheet = spreadsheet.getSheetByName('LES');
      const horSheet = spreadsheet.getSheetByName('HOR');
      
      let allData = [];
      
      // Get LES data
      if (lesSheet) {
        const lesData = lesSheet.getDataRange().getValues();
        // Skip header row (index 0)
        for (let i = 1; i < lesData.length; i++) {
          const row = lesData[i];
          if (row[0]) { // Check if timestamp exists
            allData.push({
              timestamp: row[0],
              name: row[1],
              email: row[2],
              aufgabe1: row[3],
              aufgabe2: row[4],
              aufgabe3: row[5],
              score: row[6],
              sheet: 'LES'
            });
          }
        }
      }
      
      // Get HOR data
      if (horSheet) {
        const horData = horSheet.getDataRange().getValues();
        // Skip header row (index 0)
        for (let i = 1; i < horData.length; i++) {
          const row = horData[i];
          if (row[0]) { // Check if timestamp exists
            allData.push({
              timestamp: row[0],
              name: row[1],
              email: row[2],
              aufgabe1: row[3],
              aufgabe2: row[4],
              aufgabe3: row[5],
              score: row[6],
              sheet: 'HOR'
            });
          }
        }
      }
      
      // Sort by timestamp descending (newest first)
      allData.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      
      return ContentService.createTextOutput(JSON.stringify({
        'status': 'success',
        'data': allData
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'success',
      'message': 'Google Sheets API is working'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
