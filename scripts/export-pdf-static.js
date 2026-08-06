import fs from 'fs';
import { execSync } from 'child_process';
import path from 'path';

const DESKTOP_PATH_ONEDRIVE = 'C:\\Users\\supri\\OneDrive\\Desktop\\Team_Cycle_World_Investor_Deck.pdf';

const PUBLIC_IMAGES = {
  cover: 'file:///c:/Users/supri/hello/public/images/luxury_bike_cover.png',
  showroom: 'file:///c:/Users/supri/hello/public/images/showroom_luxury.png',
  manufacturing: 'file:///c:/Users/supri/hello/public/images/manufacturing_tech.png',
  brand: 'file:///c:/Users/supri/hello/public/images/kl_rahul_brand.png',
  ebike: 'file:///c:/Users/supri/hello/public/images/smart_ebike_hero.png',
  ceo: 'file:///c:/Users/supri/hello/public/images/ceo_portrait.png',
  cfo: 'file:///c:/Users/supri/hello/public/images/cfo_portrait.png'
};

const slides = [
  {
    num: "01",
    title: "TEAM CYCLE WORLD",
    subtitle: "Marketing Plan & Strategic Pitch Deck 2026",
    tagline: "EMPOWERING CITIES WITH MODERN MOBILITY & PREMIUM CYCLING",
    ceoName: "Krishnasamy Devaraj",
    ceoRole: "Managing Director & CEO",
    kpis: [
      { v: "100+ Outlets", l: "Pan-India Presence" },
      { v: "5,000+ Bikes", l: "Monthly Sales Volume" },
      { v: "1,300/Mo", l: "G-Sports Assembly" },
      { v: "500,000+", l: "Loyal Cyclists" }
    ],
    img: PUBLIC_IMAGES.cover,
    ceoImg: PUBLIC_IMAGES.ceo
  },
  {
    num: "02",
    title: "MEET THE LEADERSHIP TEAM",
    subtitle: "Strategic Executive Board & Department Directors",
    leaders: [
      { n: "Krishnasamy Devaraj", r: "Managing Director & CEO", d: "Visionary founder with 20+ years scaling retail & mobility.", img: PUBLIC_IMAGES.ceo },
      { n: "Sabitha Krishnasamy", r: "Managing Director & CFO", d: "Financial strategist overseeing unit economics & fiscal growth.", img: PUBLIC_IMAGES.cfo },
      { n: "Ashwin Mallya Ullal", r: "Director - Operations", d: "Driving retail operations & supply chain optimization." },
      { n: "Sushma Sri Mada", r: "Head - Finance & Accounts", d: "Fiscal control, auditing & franchise accounts." },
      { n: "Sooraj D Manayeri", r: "Head - Service & NPD", d: "New product development & G-Sports OEM engineering." },
      { n: "Muni Chandra", r: "Head - Warehouse", d: "Central distribution hub & logistics management." },
      { n: "Abhinav Sinha", r: "Digital Marketing Manager", d: "Brand ambassador campaigns & digital growth marketing." }
    ]
  },
  {
    num: "03",
    title: "CAMPAIGN & BUSINESS SUMMARY",
    subtitle: "India's Largest & Most Trusted Multi-Brand Cycling Network",
    bottomLine: "Vision: To empower Indian cities with sustainable urban mobility through organized multi-brand retail & proprietary G-Sports OEM manufacturing.",
    stats: [
      { l: "Retail Stores", v: "100+", s: "Across 6 States" },
      { l: "Monthly Sales", v: "5,000+", s: "Bicycles & E-Bikes" },
      { l: "G-Sports OEM", v: "1,300/mo", s: "Assembly Capacity" },
      { l: "Rider Base", v: "500K+", s: "Active Cyclists" },
      { l: "Gross Margins", v: "25-30%", s: "Portfolio Margin" },
      { l: "Franchise Payback", v: "18-24 Mo", s: "Rapid Partner ROI" }
    ],
    summary: "Cycle World Private Limited (TCWPL) bridges the unorganized bicycle market by offering 80+ top global & domestic brands alongside high-margin G-Sports in-house manufacturing, backed by doorstep service vans and 3D fitment technology."
  },
  {
    num: "04",
    title: "CONTEXT & MARKET CHALLENGES",
    subtitle: "Why Now? Addressing Urban Mobility & Retail Gaps",
    problems: [
      { code: "01", stat: "$22B Loss", title: "Urban Congestion Crisis", desc: "Severe traffic congestion driving consumer demand toward eco-friendly micro-mobility." },
      { code: "02", stat: "85% Fragmented", title: "Unorganized Retail Market", desc: "Local shops suffer from poor customer support, zero after-sales service & warranties." },
      { code: "03", stat: "Single Store Gap", title: "Limited High-Quality Choices", desc: "Consumers struggle to compare premium urban, kids, mountain & electric bicycles under one roof." },
      { code: "04", stat: "Zero Tech Support", title: "Lack of Omnichannel Reach", desc: "Traditional store models lack digital booking, app maintenance tracking & doorstep delivery." }
    ]
  },
  {
    num: "05",
    title: "CAMPAIGN & STRATEGIC OBJECTIVES",
    subtitle: "Key Performance Goals & Expansion Milestones",
    objectives: [
      { num: "OBJ 1", title: "Scale to 250+ Outlets by 2027", desc: "Deepen penetration across Tier-2 and Tier-3 urban markets in South & West India." },
      { num: "OBJ 2", title: "Expand G-Sports OEM Capacity", desc: "Boost assembly output from 1,300 to 3,500 bikes/month with 48%+ gross margins." },
      { num: "OBJ 3", title: "Accelerate Digital & E-Bike Segment", desc: "Drive 34% YoY growth in Smart IoT E-Bikes with connected mobile app tracking." }
    ]
  },
  {
    num: "06",
    title: "TARGET AUDIENCE & PERSONAS",
    subtitle: "Understanding Our Core Cyclist Demographics",
    personas: [
      { name: "Urban Fitness Commuters", age: "25 - 45 Yrs", goal: "Eco-friendly daily commuting, cardio fitness & stress relief." },
      { name: "Recreational & MTB Riders", age: "18 - 35 Yrs", goal: "Weekend trails, endurance cycling & high-performance gear." },
      { name: "Family & Youth Segment", age: "5 - 18 Yrs", goal: "Safe, durable kids bikes, school commuting & active lifestyle." }
    ]
  },
  {
    num: "07",
    title: "THE CUSTOMER JOURNEY",
    subtitle: "5-Step End-to-End Rider Experience Lifecycle",
    steps: [
      { step: "01. Discovery", desc: "Digital campaigns & local cycling events with Ambassador KL Rahul." },
      { step: "02. Fitment & Test Drive", desc: "In-store 3D AI body sizing & indoor test track trials." },
      { step: "03. Seamless Purchase", desc: "Multi-brand choice with flexible EMI & instant store delivery." },
      { step: "04. Doorstep Service", desc: "Mobile repair vans & lifetime tune-up warranty subscriptions." },
      { step: "05. Community Loyalty", desc: "100,000+ member Cycle World Cycling Club rallies & events." }
    ]
  },
  {
    num: "08",
    title: "MARKETING CHANNEL STRATEGY",
    subtitle: "Omnichannel Mix Powering Brand Dominance",
    channels: [
      { name: "Multi-Brand Experience Stores", share: "45%", desc: "100+ flagship & franchise retail hubs" },
      { name: "G-Sports OEM Direct Brand", share: "25%", desc: "Proprietary high-margin e-mobility line" },
      { name: "Digital App & E-Commerce", share: "15%", desc: "3D sizing, online booking & doorstep service app" },
      { name: "Franchise Royalty & Fleets", share: "15%", desc: "Turnkey partner network & B2B fleet sales" }
    ]
  },
  {
    num: "09",
    title: "FRANCHISE PARTNER MODEL",
    subtitle: "Proven Turnkey Blueprint with 18-24 Month Payback",
    details: [
      { t: "Investment Required", v: "₹25L - ₹40L", d: "Complete store setup, inventory & branding" },
      { t: "Average Store Size", v: "1,200 - 2,500 sq.ft", d: "Experiential layout with dedicated test area" },
      { t: "Payback Period", v: "18 - 24 Months", d: "Rapid capital recovery driven by high footfalls" },
      { t: "Gross Margins", v: "25% - 30%", d: "Strong product margins on brand portfolio" }
    ],
    support: [
      "Location selection & store layout architecture",
      "Central automated inventory supply chain management",
      "Staff training academy & technical certification",
      "Pan-India digital marketing & celebrity brand support"
    ]
  },
  {
    num: "10",
    title: "PRODUCT PORTFOLIO & BRANDS",
    subtitle: "Comprehensive In-House OEM & World-Class Alliances",
    categories: [
      { t: "G-Sports OEM (In-House)", d: "High-Performance Urban, MTB, Kids & E-Bikes engineered for Indian terrain with 48%+ gross margins." },
      { t: "Global & Indian Champions", d: "Authorised retail partner for Hero, Hercules, Firefox, Trek, Giant, Montra and Scott." },
      { t: "Apparel & Accessories", d: "Helmets, riding gear, smart lights, bike locks, replacement spares, and hydration kits." }
    ],
    img: PUBLIC_IMAGES.showroom
  },
  {
    num: "11",
    title: "MARKETING & BRAND EQUITY",
    subtitle: "Brand Ambassador KL Rahul & National Visibility",
    ambassador: "KL RAHUL (Cricket Icon & Brand Ambassador)\n'Cycle World is driving a fitness revolution across India with unmatched quality and service.'",
    awards: [
      "High-impact pan-India digital campaigns & social visibility",
      "Cycle World Cycling Club - 100,000+ active event members",
      "Celebrity-backed store launches & regional PR coverage"
    ],
    img: PUBLIC_IMAGES.brand
  },
  {
    num: "12",
    title: "MEASURING CAMPAIGN SUCCESS",
    subtitle: "Key Performance Indicators & Growth Metrics",
    metrics: [
      { l: "Store Network", v: "100+ Outlets", s: "Across 6 Major States" },
      { l: "Satisfied Customers", v: "500,000+", s: "Active Cyclist Community" },
      { l: "OEM Manufacturing", v: "1,300/mo", s: "G-Sports Assembly Output" },
      { l: "Monthly Sales Volume", v: "5,000+ Bikes", s: "Consistent Retail Velocity" }
    ]
  },
  {
    num: "13",
    title: "FINANCIAL PROJECTIONS",
    subtitle: "Surging Revenue Trajectory to ₹480 Cr by FY27E",
    financials: [
      { y: "FY23", r: "₹85 Cr", e: "EBITDA 12.0%" },
      { y: "FY24", r: "₹140 Cr", e: "EBITDA 15.0%" },
      { y: "FY25", r: "₹210 Cr", e: "EBITDA 17.0%" },
      { y: "FY26E", r: "₹320 Cr", e: "EBITDA 18.5%" },
      { y: "FY27E", r: "₹480 Cr", e: "EBITDA 20.0%" }
    ]
  },
  {
    num: "14",
    title: "COMPETITIVE ADVANTAGE MATRIX",
    subtitle: "Why Cycle World Outperforms Local & Online Competitors",
    rows: [
      { p: "80+ Multi-Brand Choice", tcw: "YES (All Categories)", loc: "Limited (1-2 brands)", onl: "Yes (No test ride)" },
      { p: "In-House OEM (G-Sports)", tcw: "YES (High Margin)", loc: "NO", onl: "NO" },
      { p: "Pan-India Physical Stores", tcw: "100+ Stores", loc: "Single Location", onl: "NO Physical Stores" },
      { p: "After-Sales Service Vans", tcw: "YES (Doorstep Vans)", loc: "Basic In-Store", onl: "None" },
      { p: "Gross Profit Margins", tcw: "25% - 30%", loc: "15% - 20%", onl: "18% - 22%" }
    ]
  },
  {
    num: "15",
    title: "TECHNOLOGY & INNOVATION",
    subtitle: "Proprietary AI Fitment & Smart IoT E-Bike Suite",
    tech: [
      { t: "AI 3D Rider Sizing Engine", d: "Instant body geometry scanning for perfect frame selection." },
      { t: "Smart E-Bike IoT Cockpit", d: "Real-time GPS tracking & smart digital battery telemetry." },
      { t: "Predictive Maintenance App", d: "Automated service reminders & doorstep van booking." },
      { t: "Franchise ERP Dashboard", d: "Central inventory sync and automated replenishment." }
    ],
    img: PUBLIC_IMAGES.ebike
  },
  {
    num: "16",
    title: "BUDGET & INVESTMENT ASK",
    subtitle: "Series B Capital Ask of ₹50 Crores ($6.0M)",
    ask: "SERIES B ASK: ₹50 Crores ($6.0M) | Target Return: 4.5x MOIC (4-5 Yrs)",
    allocation: [
      { a: "40% - Franchise Network Expansion", p: "40%" },
      { a: "25% - G-Sports R&D & E-Bike Line", p: "25%" },
      { a: "20% - Marketing & Brand Campaigns", p: "20%" },
      { a: "15% - Supply Chain & Tech Infra", p: "15%" }
    ]
  },
  {
    num: "17",
    title: "ESG & SUSTAINABILITY IMPACT",
    subtitle: "Pioneering Green Mobility & Zero-Carbon Cities",
    esg: [
      { v: "50,000+ Tons", l: "CO2 Offset", d: "Reduced urban emissions via daily bike commuters." },
      { v: "Green Commuting", l: "E-Mobility", d: "Promoting zero-emission electric bicycles across India." },
      { v: "1,200+ Jobs", l: "Local Employment", d: "Creating green certified jobs in retail & assembly." },
      { v: "100,000+", l: "Cycling Club", d: "Community fitness rides & green awareness rallies." }
    ]
  },
  {
    num: "18",
    title: "CAMPAIGN EXECUTION & NEXT STEPS",
    subtitle: "3-Phase Rollout Blueprint for National Expansion",
    phases: [
      { phase: "PHASE 1 (2026)", t: "Expand to 175 Outlets & G-Sports EV Centers", d: "Launch flagship EV experience centers in Tier 1 metros." },
      { phase: "PHASE 2 (2027)", t: "Tier 2/3 Penetration & IoT Battery Swapping", d: "Scale to 250+ outlets and roll out smart battery swap stations." },
      { phase: "PHASE 3 (2028+)", t: "International Export & Mainboard IPO", d: "Middle East franchise expansion & public stock exchange listing." }
    ]
  },
  {
    num: "19",
    title: "THANK YOU",
    subtitle: "Join Us in Shaping the Future of Indian Mobility",
    quote: "Cycle World: Empowering Cities with Modern Mobility.",
    contact: [
      { l: "EMAIL", v: "info@cycleworld.in" },
      { l: "PHONE", v: "+91 80 4950 8888" },
      { l: "WEBSITE", v: "www.cycleworld.in" },
      { l: "HEADQUARTERS", v: "Bengaluru, Karnataka, India" }
    ]
  }
];

function generateHtml() {
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Cycle World Marketing Presentation PDF</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800;900&display=swap');
    
    @page {
      size: 1920px 1080px;
      margin: 0;
    }
    
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Inter', sans-serif;
    }
    
    body {
      background-color: #040508;
      color: #f8fafc;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    
    .slide-page {
      width: 1920px;
      height: 1080px;
      position: relative;
      background-color: #040508;
      overflow: hidden;
      page-break-after: always;
      break-after: page;
      padding: 60px 80px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .glass-card {
      background: rgba(15, 23, 42, 0.75);
      border: 1px solid rgba(56, 189, 248, 0.3);
      border-radius: 20px;
      padding: 30px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    }

    .header-tag {
      display: inline-block;
      padding: 4px 14px;
      border-radius: 999px;
      background: rgba(56, 189, 248, 0.15);
      border: 1px solid rgba(56, 189, 248, 0.4);
      color: #38bdf8;
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: 8px;
    }

    .slide-title {
      font-size: 42px;
      font-weight: 900;
      color: #ffffff;
      text-transform: uppercase;
      letter-spacing: -0.5px;
    }

    .slide-subtitle {
      font-size: 18px;
      color: #94a3b8;
      font-weight: 500;
      margin-top: 4px;
    }

    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }

    .text-sky { color: #38bdf8; }
    .text-white { color: #ffffff; }
    .text-muted { color: #94a3b8; }
    
    .footer {
      border-top: 1px solid rgba(51, 65, 85, 0.6);
      padding-top: 16px;
      display: flex;
      justify-content: space-between;
      color: #64748b;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
    }
  </style>
</head>
<body>

${slides.map(s => `
  <div class="slide-page">
    ${s.num !== '01' && s.num !== '19' ? `
      <div>
        <span class="header-tag">SLIDE ${s.num}</span>
        <h1 class="slide-title">${s.title}</h1>
        <p class="slide-subtitle">${s.subtitle}</p>
      </div>
    ` : ''}

    <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; margin: 20px 0;">
      ${s.num === '01' ? `
        <div style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 40px; align-items: center;">
          <div>
            <div class="glass-card" style="display: flex; align-items: center; gap: 20px; width: fit-content; margin-bottom: 30px;">
              <img src="${s.ceoImg}" style="width: 70px; height: 70px; border-radius: 50%; border: 2px solid #38bdf8; object-fit: cover;">
              <div>
                <span class="header-tag" style="font-size: 10px;">EXECUTIVE LEADERSHIP</span>
                <h3 style="font-size: 18px; color: #fff; font-weight: 700;">${s.ceoName}</h3>
                <span style="font-size: 14px; color: #38bdf8;">${s.ceoRole}</span>
              </div>
            </div>
            
            <span class="header-tag">CONFIDENTIAL MARKETING PITCH DECK 2026</span>
            <h1 style="font-size: 64px; font-weight: 900; color: #fff; line-height: 1.1; text-transform: uppercase;">
              TEAM CYCLE <span style="color: #38bdf8;">WORLD</span>
            </h1>
            <p style="font-size: 20px; color: #cbd5e1; margin-top: 12px; font-weight: 300;">${s.tagline}</p>

            <div class="grid-4" style="margin-top: 36px;">
              ${s.kpis.map(k => `
                <div class="glass-card" style="text-align: center; padding: 20px;">
                  <span style="font-size: 24px; font-weight: 900; color: #38bdf8; font-family: monospace;">${k.v}</span>
                  <span style="font-size: 12px; color: #cbd5e1; display: block; margin-top: 4px;">${k.l}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div>
            <div style="border-radius: 30px; overflow: hidden; border: 1px solid rgba(255,255,255,0.2); box-shadow: 0 20px 50px rgba(56,189,248,0.3);">
              <img src="${s.img}" style="width: 100%; aspect-ratio: 1; object-fit: cover;">
            </div>
          </div>
        </div>
      ` : ''}

      ${s.num === '02' ? `
        <div style="display: flex; flex-direction: column; gap: 20px;">
          <div class="grid-2" style="max-width: 900px; margin: 0 auto;">
            ${s.leaders.slice(0,2).map(l => `
              <div class="glass-card" style="display: flex; gap: 16px; align-items: center; border-color: #38bdf8;">
                <img src="${l.img}" style="width: 60px; height: 60px; border-radius: 50%; border: 2px solid #38bdf8; object-fit: cover;">
                <div>
                  <h4 style="font-size: 18px; color: #fff; font-weight: 700;">${l.n}</h4>
                  <span style="font-size: 13px; color: #38bdf8; font-weight: 600;">${l.r}</span>
                  <p style="font-size: 11px; color: #cbd5e1; margin-top: 4px;">${l.d}</p>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="grid-3">
            ${s.leaders.slice(2,5).map(l => `
              <div class="glass-card">
                <h4 style="font-size: 16px; color: #fff; font-weight: 700;">${l.n}</h4>
                <span style="font-size: 12px; color: #38bdf8; display: block; margin: 2px 0;">${l.r}</span>
                <p style="font-size: 11px; color: #94a3b8;">${l.d}</p>
              </div>
            `).join('')}
          </div>
          <div class="grid-2" style="max-width: 800px; margin: 0 auto;">
            ${s.leaders.slice(5).map(l => `
              <div class="glass-card">
                <h4 style="font-size: 15px; color: #fff; font-weight: 700;">${l.n}</h4>
                <span style="font-size: 12px; color: #818cf8;">${l.r}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${s.num === '03' ? `
        <div style="display: flex; flex-direction: column; gap: 24px;">
          <div class="glass-card" style="border-color: #38bdf8; background: rgba(56,189,248,0.08);">
            <span class="header-tag">VISION & STRATEGY</span>
            <p style="font-size: 20px; font-weight: 600; color: #fff;">${s.bottomLine}</p>
          </div>
          <div class="grid-3">
            ${s.stats.map(st => `
              <div class="glass-card" style="text-align: center;">
                <span style="font-size: 12px; color: #94a3b8; text-transform: uppercase;">${st.l}</span>
                <span style="font-size: 36px; font-weight: 900; color: #38bdf8; display: block; font-family: monospace; margin: 4px 0;">${st.v}</span>
                <span style="font-size: 13px; color: #cbd5e1;">${st.s}</span>
              </div>
            `).join('')}
          </div>
          <div class="glass-card">
            <p style="font-size: 16px; color: #cbd5e1; line-height: 1.6;">${s.summary}</p>
          </div>
        </div>
      ` : ''}

      ${s.num === '04' ? `
        <div class="grid-2">
          ${s.problems.map(p => `
            <div class="glass-card">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                <span class="header-tag">CHALLENGE #${p.code}</span>
                <span style="font-size: 20px; font-weight: 900; color: #fff; font-family: monospace;">${p.stat}</span>
              </div>
              <h3 style="font-size: 22px; color: #fff; margin-bottom: 8px;">${p.title}</h3>
              <p style="font-size: 15px; color: #cbd5e1; line-height: 1.5;">${p.desc}</p>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${s.num === '05' ? `
        <div class="grid-3">
          ${s.objectives.map(o => `
            <div class="glass-card" style="padding: 36px 24px; text-align: center;">
              <span class="header-tag">${o.num}</span>
              <h3 style="font-size: 22px; color: #fff; margin: 12px 0;">${o.title}</h3>
              <p style="font-size: 14px; color: #cbd5e1; line-height: 1.5;">${o.desc}</p>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${s.num === '06' ? `
        <div class="grid-3">
          ${s.personas.map(p => `
            <div class="glass-card" style="padding: 30px;">
              <span class="header-tag">${p.age}</span>
              <h3 style="font-size: 22px; color: #fff; margin: 10px 0;">${p.name}</h3>
              <p style="font-size: 14px; color: #cbd5e1; line-height: 1.5;">${p.goal}</p>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${s.num === '07' ? `
        <div style="display: flex; flex-direction: column; gap: 16px;">
          ${s.steps.map(st => `
            <div class="glass-card" style="display: flex; justify-content: space-between; align-items: center; padding: 18px 30px;">
              <h4 style="font-size: 18px; color: #38bdf8; font-weight: 700;">${st.step}</h4>
              <p style="font-size: 15px; color: #e2e8f0; font-weight: 500;">${st.desc}</p>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${s.num === '08' ? `
        <div style="display: flex; flex-direction: column; gap: 16px;">
          ${s.channels.map(st => `
            <div class="glass-card" style="display: flex; justify-content: space-between; align-items: center; padding: 20px 30px;">
              <div>
                <h4 style="font-size: 18px; color: #fff; font-weight: 700;">${st.name}</h4>
                <p style="font-size: 14px; color: #94a3b8;">${st.desc}</p>
              </div>
              <span style="font-size: 28px; font-weight: 900; color: #38bdf8; font-family: monospace;">${st.share}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${s.num === '09' ? `
        <div class="grid-2">
          <div class="grid-2">
            ${s.details.map(d => `
              <div class="glass-card">
                <span style="font-size: 12px; color: #94a3b8; text-transform: uppercase;">${d.t}</span>
                <span style="font-size: 24px; font-weight: 900; color: #38bdf8; display: block; margin: 6px 0; font-family: monospace;">${d.v}</span>
                <p style="font-size: 12px; color: #cbd5e1;">${d.d}</p>
              </div>
            `).join('')}
          </div>
          <div class="glass-card">
            <span class="header-tag" style="margin-bottom: 16px;">FRANCHISE SUPPORT</span>
            ${s.support.map(sup => `
              <div style="display: flex; gap: 12px; margin-bottom: 12px; align-items: center;">
                <span style="color: #38bdf8; font-weight: 900;">✓</span>
                <span style="font-size: 15px; color: #e2e8f0;">${sup}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${s.num === '10' ? `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center;">
          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${s.categories.map(c => `
              <div class="glass-card">
                <h3 style="font-size: 20px; color: #fff; margin-bottom: 6px;">${c.t}</h3>
                <p style="font-size: 14px; color: #cbd5e1; line-height: 1.5;">${c.d}</p>
              </div>
            `).join('')}
          </div>
          <div style="border-radius: 24px; overflow: hidden; border: 1px solid rgba(255,255,255,0.2);">
            <img src="${s.img}" style="width: 100%; aspect-ratio: 16/9; object-fit: cover;">
          </div>
        </div>
      ` : ''}

      ${s.num === '11' ? `
        <div style="display: grid; grid-template-columns: 0.8fr 1.2fr; gap: 40px; align-items: center;">
          <div style="border-radius: 24px; overflow: hidden; border: 1px solid rgba(255,255,255,0.2);">
            <img src="${s.img}" style="width: 100%; aspect-ratio: 1; object-fit: cover;">
          </div>
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <div class="glass-card" style="border-color: #38bdf8;">
              <span class="header-tag">BRAND AMBASSADOR</span>
              <p style="font-size: 18px; font-weight: 600; color: #fff; font-style: italic; margin-top: 8px;">${s.ambassador}</p>
            </div>
            ${s.awards.map(a => `
              <div class="glass-card" style="display: flex; gap: 14px; align-items: center; padding: 18px;">
                <span style="color: #38bdf8; font-size: 20px;">★</span>
                <span style="font-size: 15px; color: #fff; font-weight: 600;">${a}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${s.num === '12' ? `
        <div class="grid-4">
          ${s.metrics.map(m => `
            <div class="glass-card" style="text-align: center; padding: 30px 20px;">
              <span style="font-size: 12px; color: #94a3b8; text-transform: uppercase;">${m.l}</span>
              <span style="font-size: 36px; font-weight: 900; color: #38bdf8; display: block; font-family: monospace; margin: 8px 0;">${m.v}</span>
              <span style="font-size: 13px; color: #cbd5e1;">${m.s}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${s.num === '13' ? `
        <div class="grid-3">
          ${s.financials.map(f => `
            <div class="glass-card" style="text-align: center; padding: 30px;">
              <span style="font-size: 14px; color: #94a3b8; text-transform: uppercase;">REVENUE ${f.y}</span>
              <span style="font-size: 42px; font-weight: 900; color: #38bdf8; display: block; font-family: monospace; margin: 10px 0;">${f.r}</span>
              <span style="font-size: 14px; color: #4ade80; font-weight: 600;">${f.e}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${s.num === '14' ? `
        <div class="glass-card" style="padding: 20px;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 15px;">
            <thead>
              <tr style="border-bottom: 1px solid #334155; color: #38bdf8; font-family: monospace; text-transform: uppercase;">
                <th style="padding: 14px;">FEATURE / CAPABILITY</th>
                <th style="padding: 14px; color: #38bdf8; font-weight: 900;">CYCLE WORLD</th>
                <th style="padding: 14px; color: #94a3b8;">LOCAL STORES</th>
                <th style="padding: 14px; color: #94a3b8;">ONLINE RETAILERS</th>
              </tr>
            </thead>
            <tbody>
              ${s.rows.map(r => `
                <tr style="border-bottom: 1px solid rgba(51, 65, 85, 0.4);">
                  <td style="padding: 14px; font-weight: 700; color: #fff;">${r.p}</td>
                  <td style="padding: 14px; font-weight: 900; color: #38bdf8; background: rgba(56, 189, 248, 0.08);">${r.tcw}</td>
                  <td style="padding: 14px; color: #94a3b8;">${r.loc}</td>
                  <td style="padding: 14px; color: #94a3b8;">${r.onl}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : ''}

      ${s.num === '15' ? `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center;">
          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${s.tech.map(t => `
              <div class="glass-card">
                <h3 style="font-size: 20px; color: #fff; margin-bottom: 6px;">${t.t}</h3>
                <p style="font-size: 14px; color: #cbd5e1; line-height: 1.5;">${t.d}</p>
              </div>
            `).join('')}
          </div>
          <div style="border-radius: 24px; overflow: hidden; border: 1px solid rgba(255,255,255,0.2);">
            <img src="${s.img}" style="width: 100%; aspect-ratio: 16/9; object-fit: cover;">
          </div>
        </div>
      ` : ''}

      ${s.num === '16' ? `
        <div style="display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 40px; align-items: center;">
          <div class="glass-card" style="text-align: center; padding: 40px; border-color: #38bdf8;">
            <span class="header-tag">SERIES B FUNDING ASK</span>
            <span style="font-size: 40px; font-weight: 900; color: #fff; display: block; font-family: monospace; margin: 16px 0;">${s.ask.split('|')[0]}</span>
            <span style="font-size: 14px; color: #38bdf8; font-weight: 600;">${s.ask.split('|')[1]}</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 14px;">
            ${s.allocation.map(a => `
              <div class="glass-card" style="display: flex; justify-content: space-between; align-items: center; padding: 18px 24px;">
                <span style="font-size: 16px; color: #fff; font-weight: 600;">${a.a}</span>
                <span style="font-size: 22px; font-weight: 900; color: #38bdf8; font-family: monospace;">${a.p}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${s.num === '17' ? `
        <div class="grid-4">
          ${s.esg.map(e => `
            <div class="glass-card" style="text-align: center; padding: 30px 20px;">
              <span style="font-size: 32px; font-weight: 900; color: #38bdf8; display: block; font-family: monospace;">${e.v}</span>
              <h4 style="font-size: 16px; color: #fff; font-weight: 700; margin: 8px 0 4px 0;">${e.l}</h4>
              <p style="font-size: 12px; color: #cbd5e1;">${e.d}</p>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${s.num === '18' ? `
        <div class="grid-3">
          ${s.phases.map(p => `
            <div class="glass-card" style="padding: 30px;">
              <span class="header-tag">${p.phase}</span>
              <h3 style="font-size: 20px; color: #fff; margin: 12px 0 8px 0;">${p.t}</h3>
              <p style="font-size: 14px; color: #cbd5e1; line-height: 1.5;">${p.d}</p>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${s.num === '19' ? `
        <div style="text-align: center; max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px;">
          <span class="header-tag" style="margin: 0 auto;">MARKETING & INVESTOR RELATIONS 2026</span>
          <h1 style="font-size: 64px; font-weight: 900; color: #fff; text-transform: uppercase;">TEAM CYCLE <span style="color: #38bdf8;">WORLD</span></h1>
          <p style="font-size: 22px; color: #cbd5e1; font-style: italic;">"${s.quote}"</p>
          <div class="grid-2 glass-card" style="text-align: left; padding: 30px; border-color: #38bdf8; margin-top: 10px;">
            ${s.contact.map(c => `
              <div>
                <span style="font-size: 11px; color: #94a3b8; font-family: monospace; text-transform: uppercase; display: block;">${c.l}</span>
                <span style="font-size: 15px; color: #fff; font-weight: 700;">${c.v}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>

    <div class="footer">
      <span>TEAM CYCLE WORLD PRIVATE LIMITED • CONFIDENTIAL</span>
      <span>SLIDE ${s.num} OF 19</span>
    </div>
  </div>
`).join('')}

</body>
</html>
  `;

  const htmlPath = path.join('c:\\Users\\supri\\hello', 'scripts', 'render_slides.html');
  fs.writeFileSync(htmlPath, htmlContent);
  console.log(` Static HTML created at: ${htmlPath}`);

  const possiblePaths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];

  let browserPath = null;
  for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
      browserPath = p;
      break;
    }
  }

  const cmd = `"${browserPath}" --headless --disable-gpu --run-all-compositor-stages-before-draw --print-to-pdf="${DESKTOP_PATH_ONEDRIVE}" --no-pdf-header-footer "file:///${htmlPath.replace(/\\/g, '/')}"`;
  
  execSync(cmd, { stdio: 'inherit' });
  const stats = fs.statSync(DESKTOP_PATH_ONEDRIVE);
  console.log(` SUCCESS! Premium 19-Page Presentation PDF saved directly to Desktop:`);
  console.log(` Size: ${stats.size} bytes`);
  console.log(` File Path: ${DESKTOP_PATH_ONEDRIVE}`);
}

generateHtml();
