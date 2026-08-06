/**
 * Google Apps Script for Team Cycle World Store ID & Password Validation
 * Attach this script to your Google Form via Extensions > Apps Script
 */

const TCW_STORE_CREDENTIALS = {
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

function onFormSubmit(e) {
  var itemResponses = e.response.getItemResponses();
  var storeId = "";
  var password = "";

  for (var i = 0; i < itemResponses.length; i++) {
    var title = itemResponses[i].getItem().getTitle();
    var response = itemResponses[i].getResponse();

    if (title.toLowerCase().includes("store id") || title.toLowerCase().includes("store")) {
      storeId = response.trim().toUpperCase();
    }
    if (title.toLowerCase().includes("password") || title.toLowerCase().includes("pass")) {
      password = response.trim();
    }
  }

  var expectedPassword = TCW_STORE_CREDENTIALS[storeId];

  if (expectedPassword && expectedPassword === password) {
    Logger.log("✓ SUCCESS: Valid credentials for Store ID: " + storeId);
  } else {
    Logger.log("✕ REJECTED: Invalid credentials submitted for Store ID: " + storeId);
  }
}
