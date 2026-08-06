const fs = require('fs');
const XLSX = require('xlsx');

const excelPath = 'C:\\Users\\supri\\Downloads\\TCW 360 STORES- UPDATED LIST -1.xlsx';

try {
  const wb = XLSX.readFile(excelPath);
  console.log('Sheet Names:', wb.SheetNames);
  
  wb.SheetNames.forEach(sheetName => {
    console.log(`\n=== SHEET: ${sheetName} ===`);
    const sheet = wb.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet);
    console.log(`Total Rows in ${sheetName}:`, rows.length);
    if (rows.length > 0) {
      console.log('Columns:', Object.keys(rows[0]));
      console.log('First 5 rows:', JSON.stringify(rows.slice(0, 5), null, 2));
    }
  });
} catch (err) {
  console.error('Error reading excel file:', err.message);
}
