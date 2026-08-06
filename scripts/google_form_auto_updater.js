/**
 * GOOGLE APPS SCRIPT: AUTOMATICALLY UPDATE YOUR GOOGLE FORM
 * 
 * Instructions:
 * 1. Open your Google Form in your browser.
 * 2. Click 3 dots (⋮) top right -> Extensions -> Apps Script.
 * 3. Copy and paste this script.
 * 4. Click RUN at the top to instantly replace old Store IDs with TCW01-TCW70
 *    and enable password validation!
 */

const NEW_STORE_IDS = [
  "TCW01", "TCW02", "TCW03", "TCW04", "TCW05", "TCW06", "TCW07", "TCW08", "TCW09", "TCW10",
  "TCW11", "TCW12", "TCW13", "TCW14", "TCW15", "TCW16", "TCW17", "TCW18", "TCW19", "TCW20",
  "TCW21", "TCW22", "TCW23", "TCW24", "TCW25", "TCW26", "TCW27", "TCW28", "TCW29", "TCW30",
  "TCW31", "TCW32", "TCW33", "TCW34", "TCW35", "TCW36", "TCW37", "TCW38", "TCW39", "TCW40",
  "TCW41", "TCW42", "TCW43", "TCW44", "TCW45", "TCW46", "TCW47", "TCW48", "TCW49", "TCW50",
  "TCW51", "TCW52", "TCW53", "TCW54", "TCW55", "TCW56", "TCW57", "TCW58", "TCW59", "TCW60",
  "TCW61", "TCW62", "TCW63", "TCW64", "TCW65", "TCW66", "TCW67", "TCW68", "TCW69", "TCW70"
];

const TCW_PASSWORDS = {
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

function updateFormStoreIDs() {
  var form = FormApp.getActiveForm();
  var items = form.getItems();

  items.forEach(function(item) {
    var title = item.getTitle().toLowerCase();

    // 1. Update Store ID Dropdown/Multiple Choice Question
    if (title.includes("store id") || title.includes("store_id") || title.includes("select store")) {
      if (item.getType() === FormApp.ItemType.LIST) {
        var listItem = item.asListItem();
        listItem.setChoiceValues(NEW_STORE_IDS);
        Logger.log("✓ Updated Store ID Dropdown choices to TCW01 - TCW70");
      } else if (item.getType() === FormApp.ItemType.MULTIPLE_CHOICE) {
        var mcItem = item.asMultipleChoiceItem();
        mcItem.setChoiceValues(NEW_STORE_IDS);
        Logger.log("✓ Updated Store ID Multiple Choice choices to TCW01 - TCW70");
      }
    }
  });

  Logger.log("Store ID update complete!");
}

/**
 * On Form Submit Validation Trigger
 */
function onFormSubmit(e) {
  var itemResponses = e.response.getItemResponses();
  var storeId = "";
  var password = "";

  for (var i = 0; i < itemResponses.length; i++) {
    var title = itemResponses[i].getItem().getTitle().toLowerCase();
    var val = itemResponses[i].getResponse().toString().trim();

    if (title.includes("store id") || title.includes("store")) {
      storeId = val.toUpperCase();
    }
    if (title.includes("password") || title.includes("security")) {
      password = val;
    }
  }

  var validPass = TCW_PASSWORDS[storeId];

  if (validPass && validPass === password) {
    Logger.log("✓ VALIDATED SUCCESS: Store " + storeId + " password matched.");
  } else {
    Logger.log("✕ VALIDATION FAILED: Store " + storeId + " password mismatch. Entered: " + password);
  }
}
