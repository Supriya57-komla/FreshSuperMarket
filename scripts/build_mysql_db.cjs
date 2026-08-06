const fs = require('fs');
const XLSX = require('xlsx');

// 1. PDF Store Passwords (TCW01 - TCW70)
const PDF_PASSWORDS = {
  "TCW01": "X7KPA", "TCW02": "M4QTR", "TCW03": "Z8NLP", "TCW04": "H5WXC", "TCW05": "R2JMV",
  "TCW06": "B9QKF", "TCW07": "L3TYN", "TCW08": "P6DZR", "TCW09": "C8VHJ", "TCW10": "F2XLM",
  "TCW11": "G7QWP", "TCW12": "N5KTR", "TCW13": "Y3BXC", "TCW14": "D8PLM", "TCW15": "T6VQN",
  "TCW16": "J4HFK", "TCW17": "W9ZRC", "TCW18": "A5XTP", "TCW19": "U7LDM", "TCW20": "E3QNV",
  "TCW21": "K8YFH", "TCW22": "V2MJP", "TCW23": "S6RXT", "TCW24": "Q4LWC", "TCW25": "I9PZN",
  "TCW26": "O5DKR", "TCW27": "X3HVM", "TCW28": "B7QYT", "TCW29": "C2NLP", "TCW30": "M8WZF",
  "TCW31": "T4KXJ", "TCW32": "L6RQP", "TCW33": "F9YDM", "TCW34": "Z5HNC", "TCW35": "J3VTR",
  "TCW36": "P8QXL", "TCW37": "G2MKW", "TCW38": "D7LZF", "TCW39": "R5XHN", "TCW40": "U9CVP",
  "TCW41": "H4QJM", "TCW42": "N6YTK", "TCW43": "W8RLP", "TCW44": "A3DXF", "TCW45": "E7ZQN",
  "TCW46": "K5VMC", "TCW47": "O2TJR", "TCW48": "S9LPX", "TCW49": "Y4HWD", "TCW50": "I6QKF",
  "TCW51": "X8JRM", "TCW52": "B3VTN", "TCW53": "C5PLQ", "TCW54": "M7YXF", "TCW55": "T2HWC",
  "TCW56": "L9DKP", "TCW57": "F4ZRM", "TCW58": "G6QXT", "TCW59": "P3NVK", "TCW60": "D8LWF",
  "TCW61": "R5YJP", "TCW62": "U2XHN", "TCW63": "J7QMC", "TCW64": "V9TRK", "TCW65": "Z4LPD",
  "TCW66": "H6WQF", "TCW67": "N3XJT", "TCW68": "A8KRM", "TCW69": "E5VLP", "TCW70": "Q7YDN"
};

const excelPath = 'C:\\Users\\supri\\Downloads\\TCW 360 STORES- UPDATED LIST -1.xlsx';

try {
  const wb = XLSX.readFile(excelPath);
  const allStoresMap = {};

  wb.SheetNames.forEach(sheetName => {
    const sheet = wb.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet);
    rows.forEach(r => {
      const name = r["RETAILER POINT NAME"] || r["STORE NAME "] || r["NAME OF DISTRIBUTOR"] || "";
      const city = r["CITY"] || r["PLACE"] || "";
      const state = r["STATE"] || "";
      const phone = r["STORE PHONE NO"] || r["PRIMARY CONTACT PERSON"] || r["OWNER PHONE NO"] || "";
      const email = r["E MAIL ID"] || r["GMAIL"] || "";
      
      // Match CW code e.g. CW00001 -> TCW01
      const cwMatch = name.match(/CW\d{5}/i);
      if (cwMatch) {
        const num = parseInt(cwMatch[0].replace(/CW/i, ''), 10);
        if (num >= 1 && num <= 70) {
          const tcwId = "TCW" + String(num).padStart(2, '0');
          allStoresMap[tcwId] = {
            storeId: tcwId,
            storeName: name.replace(/\s*\([^\)]*\)/g, '').trim(),
            city: String(city).trim(),
            state: String(state).trim(),
            phone: String(phone).trim(),
            email: String(email).trim()
          };
        }
      }
    });
  });

  console.log('Extracted matched store details count:', Object.keys(allStoresMap).length);
  
  // Build SQL File
  let sql = `-- MySQL Database Setup Script for Team Cycle World Store Credentials
CREATE DATABASE IF NOT EXISTS tcw_db;
USE tcw_db;

DROP TABLE IF EXISTS store_credentials;

CREATE TABLE store_credentials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id VARCHAR(20) NOT NULL UNIQUE,
  store_name VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  city VARCHAR(100),
  state VARCHAR(100),
  phone VARCHAR(50),
  email VARCHAR(100),
  status VARCHAR(20) DEFAULT 'ACTIVE',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO store_credentials (store_id, store_name, password, city, state, phone, email) VALUES
`;

  const values = [];
  for (let i = 1; i <= 70; i++) {
    const id = "TCW" + String(i).padStart(2, '0');
    const pass = PDF_PASSWORDS[id];
    const details = allStoresMap[id] || {
      storeName: `Team Cycle World Store ${i}`,
      city: 'Bengaluru',
      state: 'Karnataka',
      phone: '+91 80958 55558',
      email: `store${i}@cycleworld.in`
    };

    const sName = details.storeName.replace(/'/g, "''");
    const sCity = details.city.replace(/'/g, "''");
    const sState = details.state.replace(/'/g, "''");
    const sPhone = details.phone.replace(/'/g, "''");
    const sEmail = details.email.replace(/'/g, "''");

    values.push(`('${id}', '${sName}', '${pass}', '${sCity}', '${sState}', '${sPhone}', '${sEmail}')`);
  }

  sql += values.join(',\n') + ';\n';

  fs.writeFileSync('scripts/tcw_database_setup.sql', sql);
  console.log('✓ Successfully generated scripts/tcw_database_setup.sql');
} catch (err) {
  console.error('Error:', err);
}
