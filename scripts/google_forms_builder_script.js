/**
 * GOOGLE APPS SCRIPT FORM BUILDER FOR TEAM CYCLE WORLD
 * 
 * Run this script inside Google Apps Script (script.google.com) to automatically
 * create all 3 White-Theme Google Forms with TCW01-TCW70 Validation!
 */

const TCW_STORES = [
  "TCW01", "TCW02", "TCW03", "TCW04", "TCW05", "TCW06", "TCW07", "TCW08", "TCW09", "TCW10",
  "TCW11", "TCW12", "TCW13", "TCW14", "TCW15", "TCW16", "TCW17", "TCW18", "TCW19", "TCW20",
  "TCW21", "TCW22", "TCW23", "TCW24", "TCW25", "TCW26", "TCW27", "TCW28", "TCW29", "TCW30",
  "TCW31", "TCW32", "TCW33", "TCW34", "TCW35", "TCW36", "TCW37", "TCW38", "TCW39", "TCW40",
  "TCW41", "TCW42", "TCW43", "TCW44", "TCW45", "TCW46", "TCW47", "TCW48", "TCW49", "TCW50",
  "TCW51", "TCW52", "TCW53", "TCW54", "TCW55", "TCW56", "TCW57", "TCW58", "TCW59", "TCW60",
  "TCW61", "TCW62", "TCW63", "TCW64", "TCW65", "TCW66", "TCW67", "TCW68", "TCW69", "TCW70"
];

function createForm1_DigitalMarketing() {
  var form = FormApp.create("TCW - Store Digital Marketing Implementation Form");
  form.setDescription("Official Store Digital Campaign & Promotion Reporting Form\nWhite Theme Validation");

  // Store ID Dropdown
  var storeItem = form.addListItem();
  storeItem.setTitle("Select Store ID (TCW01 - TCW70)");
  storeItem.setChoiceValues(TCW_STORES);
  storeItem.setRequired(true);

  // Store Password
  var passItem = form.addTextItem();
  passItem.setTitle("Store Security Password");
  passItem.setRequired(true);

  // Manager Name
  var managerItem = form.addTextItem();
  managerItem.setTitle("Store Manager Name");
  managerItem.setRequired(true);

  // Channel Select
  var channelItem = form.addListItem();
  channelItem.setTitle("Digital Marketing Channel");
  channelItem.setChoiceValues([
    "Meta Ads (Facebook & Instagram Local Hyper-Targeting)",
    "Google My Business & Maps Local SEO Setup",
    "WhatsApp Business Broadcast & Offers Campaign",
    "Local Influencer & Cycling Community Ride Event"
  ]);
  channelItem.setRequired(true);

  // Budget
  var budgetItem = form.addTextItem();
  budgetItem.setTitle("Campaign Budget Spent (₹)");
  budgetItem.setRequired(true);

  Logger.log("✓ Created Form 1 URL: " + form.getPublishedUrl());
}

function createForm2_DailyUpdate() {
  var form = FormApp.create("TCW - Daily Store Update & Performance Form");
  form.setDescription("Official Daily Retail Sales, Visitor Traffic & Revenue Reporting\nWhite Theme Validation");

  // Store ID Dropdown
  var storeItem = form.addListItem();
  storeItem.setTitle("Select Store ID (TCW01 - TCW70)");
  storeItem.setChoiceValues(TCW_STORES);
  storeItem.setRequired(true);

  // Store Password
  var passItem = form.addTextItem();
  passItem.setTitle("Store Security Password");
  passItem.setRequired(true);

  // Manager Name
  var managerItem = form.addTextItem();
  managerItem.setTitle("Store Manager Name");
  managerItem.setRequired(true);

  // Sales
  var salesItem = form.addTextItem();
  salesItem.setTitle("Bicycles Sold Today");
  salesItem.setRequired(true);

  // Traffic
  var trafficItem = form.addTextItem();
  trafficItem.setTitle("Footfall Traffic Today");
  trafficItem.setRequired(true);

  // Revenue
  var revItem = form.addTextItem();
  revItem.setTitle("Daily Revenue (₹)");
  revItem.setRequired(true);

  Logger.log("✓ Created Form 2 URL: " + form.getPublishedUrl());
}

function createForm3_StoreOperations() {
  var form = FormApp.create("TCW - Store Operations & Inventory Report Form");
  form.setDescription("Stock Replenishment, Service Station & Franchise Operational Audit\nWhite Theme Validation");

  // Store ID Dropdown
  var storeItem = form.addListItem();
  storeItem.setTitle("Select Store ID (TCW01 - TCW70)");
  storeItem.setChoiceValues(TCW_STORES);
  storeItem.setRequired(true);

  // Store Password
  var passItem = form.addTextItem();
  passItem.setTitle("Store Security Password");
  passItem.setRequired(true);

  // Manager Name
  var managerItem = form.addTextItem();
  managerItem.setTitle("Store Manager Name");
  managerItem.setRequired(true);

  // Urgency
  var urgencyItem = form.addListItem();
  urgencyItem.setTitle("Stock Replenishment Urgency");
  urgencyItem.setChoiceValues([
    "High (Out of Stock on E-Bikes)",
    "Medium (Standard Monthly Order)",
    "Low (Sufficient Inventory)"
  ]);
  urgencyItem.setRequired(true);

  Logger.log("✓ Created Form 3 URL: " + form.getPublishedUrl());
}
