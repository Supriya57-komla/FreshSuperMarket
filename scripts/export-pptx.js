import pptxgen from 'pptxgenjs';
import fs from 'fs';

const DESKTOP_PATH_1 = 'C:\\Users\\supri\\OneDrive\\Desktop\\Team_Cycle_World_Investor_Presentation_V6.pptx';

const PUBLIC_IMAGES = {
  cover: 'c:\\Users\\supri\\hello\\public\\images\\luxury_bike_cover.png',
  showroom: 'c:\\Users\\supri\\hello\\public\\images\\showroom_luxury.png',
  manufacturing: 'c:\\Users\\supri\\hello\\public\\images\\manufacturing_tech.png',
  brand: 'c:\\Users\\supri\\hello\\public\\images\\kl_rahul_brand.png',
  ebike: 'c:\\Users\\supri\\hello\\public\\images\\smart_ebike_hero.png',
  ceo: 'c:\\Users\\supri\\hello\\public\\images\\ceo_portrait.png',
  cfo: 'c:\\Users\\supri\\hello\\public\\images\\cfo_portrait.png'
};

async function generateNativePptxV6() {
  console.log('🚀 Generating Native PowerPoint Presentation V6 (19 SLIDES MATCHING UNTITLED PRESENTATION.PPTX)...');

  let pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.title = 'Team Cycle World Pitch Deck V6';
  pptx.company = 'Team Cycle World Private Limited';

  const BG_COLOR = '040508';
  const CARD_BG = '0F172A';
  const TEXT_WHITE = 'FFFFFF';
  const TEXT_MUTED = '94A3B8';
  const ACCENT_SKY = '38BDF8';

  const slidesData = [
    {
      num: "01",
      title: "TEAM CYCLE WORLD",
      subtitle: "Marketing Plan & Strategic Pitch Deck 2026",
      type: "cover",
      tagline: "EMPOWERING CITIES WITH MODERN MOBILITY & PREMIUM CYCLING",
      ceo: "Krishnasamy Devaraj (Managing Director & CEO)",
      kpis: ["100+ Outlets (6 States)", "5,000+ Monthly Sales", "1,300/Mo G-Sports OEM", "500K+ Customer Base"],
      image: PUBLIC_IMAGES.cover,
      ceoImage: PUBLIC_IMAGES.ceo
    },
    {
      num: "02",
      title: "MEET THE LEADERSHIP TEAM",
      subtitle: "Strategic Executive Board Members & Department Directors",
      leaders: [
        "Krishnasamy Devaraj - Managing Director & CEO",
        "Sabitha Krishnasamy - Managing Director & CFO",
        "Ashwin Mallya Ullal - Director - Operations",
        "Sushma Sri Mada - Head - Finance & Accounts",
        "Sooraj D Manayeri - Head - Service & NPD",
        "Muni Chandra - Head - Warehouse",
        "Abhinav Sinha - Digital Marketing Manager"
      ]
    },
    {
      num: "03",
      title: "CAMPAIGN & BUSINESS SUMMARY",
      subtitle: "India's Largest and Most Trusted Multi-Brand Cycling Store Network",
      stats: [
        "Vision: To become India's largest and most trusted multi-brand cycling store network.",
        "100+ Stores Across 6 Major Indian States",
        "5,000+ Monthly Bicycle Sales Volume",
        "1,300 G-Sports Assembly Capacity per Month",
        "500K+ Active Customer Base & Rider Community",
        "25-30% Gross Margins on Portfolio Brands",
        "18-24 Months Franchise Payback Period"
      ]
    },
    {
      num: "04",
      title: "CONTEXT & MARKET CHALLENGES",
      subtitle: "Addressing Key Gaps in Indian Urban Mobility & Retail",
      problems: [
        "01 Urban Congestion Crisis: $22B annual economic loss due to traffic congestion",
        "02 Unorganized Retail Market: 85% fragmented local bicycle shops with zero support",
        "03 Limited High-End Choices: Hard to compare urban, kids, MTB & E-Bikes under one roof",
        "04 Lack of Omnichannel Reach: Traditional stores lack digital booking & doorstep vans"
      ]
    },
    {
      num: "05",
      title: "CAMPAIGN & STRATEGIC OBJECTIVES",
      subtitle: "Key Performance Goals & Expansion Milestones",
      objectives: [
        "OBJ 1: Scale to 250+ Outlets by 2027 in Tier 2/3 cities",
        "OBJ 2: Expand G-Sports OEM Capacity from 1,300 to 3,500 bikes/mo",
        "OBJ 3: Accelerate Digital & E-Bike Segment with Smart IoT Cockpit App"
      ]
    },
    {
      num: "06",
      title: "TARGET AUDIENCE & PERSONAS",
      subtitle: "Understanding Our Core Cyclist Demographics",
      personas: [
        "Urban Fitness Commuters (25-45 Yrs): Eco-friendly daily commuting & cardio fitness",
        "Recreational & MTB Riders (18-35 Yrs): Weekend trails & high-performance gear",
        "Family & Youth Segment (5-18 Yrs): Safe, durable kids bikes & school commuting"
      ]
    },
    {
      num: "07",
      title: "THE CUSTOMER JOURNEY",
      subtitle: "5-Step End-to-End Rider Experience Lifecycle",
      steps: [
        "01. Discovery: Digital campaigns & local cycling events with Ambassador KL Rahul",
        "02. Fitment & Test Drive: In-store 3D AI body sizing & indoor test track trials",
        "03. Seamless Purchase: Multi-brand choice with flexible EMI & store delivery",
        "04. Doorstep Service: Mobile repair vans & lifetime tune-up warranty packages",
        "05. Community Loyalty: 100,000+ member Cycle World Cycling Club rallies"
      ]
    },
    {
      num: "08",
      title: "MARKETING CHANNEL STRATEGY",
      subtitle: "Omnichannel Revenue Stream Breakdown",
      channels: [
        "Multi-Brand Experience Stores: 45% Share (100+ Retail Hubs)",
        "G-Sports OEM Direct Brand: 25% Share (High Margin Line)",
        "Digital App & E-Commerce: 15% Share (3D Sizing & Doorstep Vans)",
        "Franchise Royalty & Fleet Sales: 15% Share (Turnkey Expansion)"
      ]
    },
    {
      num: "09",
      title: "FRANCHISE PARTNER MODEL",
      subtitle: "High-ROI Turnkey Store Partner Opportunity",
      franchise: [
        "Investment Required: ₹25L - ₹40L per store",
        "Average Store Size: 1,200 - 2,500 sq.ft",
        "Payback Period: 18 - 24 Months timeline",
        "Gross Margins: 25% - 30% gross profit margin",
        "Support: Location selection, store setup, inventory logistics & staff training"
      ]
    },
    {
      num: "10",
      title: "PRODUCT PORTFOLIO & BRANDS",
      subtitle: "High-Performance In-House OEM & Global Partnerships",
      items: [
        "G-Sports OEM (In-House): High-Performance Urban, MTB, Kids & E-Bikes (48%+ margin)",
        "Global & Indian Champions: Hero, Hercules, Firefox, Trek, Giant, Montra, Scott",
        "Apparel & Accessories: Helmets, riding gear, smart lights, bike locks & spares"
      ],
      image: PUBLIC_IMAGES.showroom
    },
    {
      num: "11",
      title: "MARKETING & BRAND EQUITY",
      subtitle: "Brand Ambassador KL Rahul & National Campaigns",
      brand: "KL RAHUL (Cricket Icon & Brand Ambassador)\n'Cycle World is driving a fitness revolution across India with unmatched quality and service.'",
      image: PUBLIC_IMAGES.brand
    },
    {
      num: "12",
      title: "MEASURING CAMPAIGN SUCCESS",
      subtitle: "Key Performance Indicators & Growth Milestones",
      metrics: [
        "Store Network: 100+ Outlets Across 6 Major States",
        "Satisfied Customers: 500,000+ Active Cyclist Network",
        "OEM Manufacturing: 1,300/mo G-Sports Assembly Output",
        "Monthly Sales Volume: 5,000+ Bikes Sold Per Month"
      ]
    },
    {
      num: "13",
      title: "FINANCIAL PROJECTIONS",
      subtitle: "Surging Revenue Trajectory to ₹480 Cr by FY27E",
      financials: [
        "FY23 Revenue: ₹85 Cr (EBITDA 12.0%)",
        "FY24 Revenue: ₹140 Cr (EBITDA 15.0%)",
        "FY25 Revenue: ₹210 Cr (EBITDA 17.0%)",
        "FY26E Revenue: ₹320 Cr (EBITDA 18.5%)",
        "FY27E Revenue: ₹480 Cr (EBITDA 20.0%)"
      ]
    },
    {
      num: "14",
      title: "COMPETITIVE ADVANTAGE MATRIX",
      subtitle: "Why Cycle World Outperforms Local & Online Competitors",
      matrix: [
        "80+ Multi-Brand Choice: Cycle World (YES) | Local (Limited) | Online (No test ride)",
        "In-House OEM Brand (G-Sports): Cycle World (YES) | Local (NO) | Online (NO)",
        "Pan-India Physical Stores: Cycle World (100+ Stores) | Local (Single) | Online (NO)",
        "After-Sales Vans: Cycle World (YES) | Local (Basic) | Online (None)"
      ]
    },
    {
      num: "15",
      title: "TECHNOLOGY & INNOVATION",
      subtitle: "IoT Smart Cockpit & Proprietary AI Fitment Suite",
      tech: [
        "AI 3D Rider Sizing Engine for perfect frame selection",
        "Smart E-Bike IoT Cockpit with real-time GPS tracking",
        "Predictive Maintenance App for automated service reminders",
        "Franchise ERP Dashboard for central inventory sync"
      ],
      image: PUBLIC_IMAGES.ebike
    },
    {
      num: "16",
      title: "BUDGET & INVESTMENT ASK",
      subtitle: "Series B Growth Capital Ask of ₹50 Crores ($6.0M)",
      ask: "SERIES B ASK: ₹50 Crores ($6.0M) | Target Return: 4.5x MOIC (4-5 Yrs)",
      allocation: [
        "40% - Franchise Network Expansion",
        "25% - G-Sports R&D & E-Bike Line",
        "20% - Marketing & Brand Campaigns",
        "15% - Supply Chain & Tech Infra"
      ]
    },
    {
      num: "17",
      title: "ESG & SUSTAINABILITY IMPACT",
      subtitle: "Pioneering Green Mobility & Zero-Carbon Cities",
      esg: [
        "50,000+ Tons CO2 Offset",
        "Green Mobility & E-Bikes Commuting",
        "1,200+ Green Certified Jobs Created",
        "100,000+ Active Cycling Club Members"
      ]
    },
    {
      num: "18",
      title: "CAMPAIGN EXECUTION & NEXT STEPS",
      subtitle: "3-Phase Rollout Blueprint for National Expansion",
      phases: [
        "PHASE 1 (2026): Expand to 175 Outlets & G-Sports EV Experience Centers",
        "PHASE 2 (2027): Tier 2/3 penetration & IoT battery swapping stations",
        "PHASE 3 (2028+): Middle East franchise export & Mainboard public IPO"
      ]
    },
    {
      num: "19",
      title: "THANK YOU",
      subtitle: "Join Us in Shaping the Future of Indian Mobility",
      contact: [
        "Company: Team Cycle World Private Limited",
        "Email: info@cycleworld.in",
        "Phone: +91 80 4950 8888",
        "Website: www.cycleworld.in",
        "HQ: Bengaluru, Karnataka, India"
      ],
      image: PUBLIC_IMAGES.cover
    }
  ];

  for (const s of slidesData) {
    let slide = pptx.addSlide();
    slide.background = { color: BG_COLOR };

    // Header
    slide.addText(`SLIDE ${s.num}  |  TEAM CYCLE WORLD PRIVATE LIMITED`, {
      x: 0.8,
      y: 0.5,
      w: 8.0,
      h: 0.4,
      fontSize: 12,
      bold: true,
      color: ACCENT_SKY,
      fontFace: 'Arial'
    });

    slide.addText(s.title, {
      x: 0.8,
      y: 0.9,
      w: 11.5,
      h: 0.6,
      fontSize: 24,
      bold: true,
      color: TEXT_WHITE,
      fontFace: 'Arial'
    });

    slide.addText(s.subtitle, {
      x: 0.8,
      y: 1.5,
      w: 11.5,
      h: 0.4,
      fontSize: 13,
      color: TEXT_MUTED,
      fontFace: 'Arial'
    });

    const contentW = s.image ? 6.2 : 11.7;

    slide.addShape(pptx.shapes.RECTANGLE, {
      x: 0.8,
      y: 2.1,
      w: contentW,
      h: 4.6,
      fill: { color: CARD_BG },
      line: { color: '334155', width: 1 }
    });

    if (s.image && fs.existsSync(s.image)) {
      slide.addImage({
        path: s.image,
        x: 7.3,
        y: 2.1,
        w: 5.2,
        h: 4.6,
        sizing: { type: 'cover', x: 7.3, y: 2.1, w: 5.2, h: 4.6 }
      });
    }

    if (s.type === 'cover') {
      if (s.ceoImage && fs.existsSync(s.ceoImage)) {
        slide.addImage({
          path: s.ceoImage,
          x: 1.0,
          y: 2.3,
          w: 1.2,
          h: 1.2,
          rounding: true
        });
      }
      slide.addText(`MD & CEO: ${s.ceo}\n\n${s.tagline}\n\nKey Metrics:\n• ${s.kpis.join('\n• ')}`, {
        x: s.ceoImage ? 2.4 : 1.0,
        y: 2.3,
        w: s.ceoImage ? 4.5 : 5.8,
        h: 4.2,
        fontSize: 13,
        color: TEXT_WHITE
      });
    } else if (s.leaders) {
      slide.addText('LEADERSHIP & EXECUTIVE TEAM:\n\n' + s.leaders.join('\n\n'), {
        x: 1.2,
        y: 2.3,
        w: 10.9,
        h: 4.2,
        fontSize: 13,
        color: TEXT_WHITE
      });
    } else if (s.stats) {
      slide.addText(s.stats.join('\n\n'), {
        x: 1.2,
        y: 2.4,
        w: 10.9,
        h: 4.0,
        fontSize: 14,
        color: ACCENT_SKY
      });
    } else if (s.problems) {
      slide.addText(s.problems.join('\n\n'), {
        x: 1.2,
        y: 2.4,
        w: 10.9,
        h: 4.0,
        fontSize: 14,
        color: TEXT_WHITE
      });
    } else if (s.objectives) {
      slide.addText(s.objectives.join('\n\n'), {
        x: 1.2,
        y: 2.4,
        w: 10.9,
        h: 4.0,
        fontSize: 14,
        color: TEXT_WHITE
      });
    } else if (s.personas) {
      slide.addText(s.personas.join('\n\n'), {
        x: 1.2,
        y: 2.4,
        w: 10.9,
        h: 4.0,
        fontSize: 14,
        color: TEXT_WHITE
      });
    } else if (s.steps) {
      slide.addText(s.steps.join('\n\n'), {
        x: 1.2,
        y: 2.4,
        w: 10.9,
        h: 4.0,
        fontSize: 13,
        color: ACCENT_SKY
      });
    } else if (s.channels) {
      slide.addText(s.channels.join('\n\n'), {
        x: 1.2,
        y: 2.4,
        w: 10.9,
        h: 4.0,
        fontSize: 14,
        color: TEXT_WHITE
      });
    } else if (s.franchise) {
      slide.addText(s.franchise.join('\n\n'), {
        x: 1.2,
        y: 2.4,
        w: 10.9,
        h: 4.0,
        fontSize: 14,
        color: ACCENT_SKY
      });
    } else if (s.items) {
      slide.addText(s.items.join('\n\n'), {
        x: 1.0,
        y: 2.4,
        w: 5.8,
        h: 4.0,
        fontSize: 13,
        color: TEXT_WHITE
      });
    } else if (s.brand) {
      slide.addText(s.brand, {
        x: 1.0,
        y: 2.4,
        w: 5.8,
        h: 4.0,
        fontSize: 14,
        color: TEXT_WHITE
      });
    } else if (s.metrics) {
      slide.addText(s.metrics.join('\n\n'), {
        x: 1.2,
        y: 2.4,
        w: 10.9,
        h: 4.0,
        fontSize: 14,
        color: ACCENT_SKY
      });
    } else if (s.financials) {
      slide.addText(s.financials.join('\n\n'), {
        x: 1.2,
        y: 2.4,
        w: 10.9,
        h: 4.0,
        fontSize: 15,
        color: ACCENT_SKY
      });
    } else if (s.matrix) {
      slide.addText(s.matrix.join('\n\n'), {
        x: 1.2,
        y: 2.4,
        w: 10.9,
        h: 4.0,
        fontSize: 13,
        color: TEXT_WHITE
      });
    } else if (s.tech) {
      slide.addText(s.tech.join('\n\n'), {
        x: 1.0,
        y: 2.4,
        w: 5.8,
        h: 4.0,
        fontSize: 13,
        color: TEXT_WHITE
      });
    } else if (s.ask) {
      slide.addText(`${s.ask}\n\n` + s.allocation.join('\n'), {
        x: 1.2,
        y: 2.4,
        w: 10.9,
        h: 4.0,
        fontSize: 15,
        color: TEXT_WHITE
      });
    } else if (s.esg) {
      slide.addText(s.esg.join('\n\n'), {
        x: 1.2,
        y: 2.4,
        w: 10.9,
        h: 4.0,
        fontSize: 15,
        color: ACCENT_SKY
      });
    } else if (s.phases) {
      slide.addText(s.phases.join('\n\n'), {
        x: 1.2,
        y: 2.4,
        w: 10.9,
        h: 4.0,
        fontSize: 14,
        color: TEXT_WHITE
      });
    } else if (s.contact) {
      slide.addText(s.contact.join('\n\n'), {
        x: 1.0,
        y: 2.4,
        w: 5.8,
        h: 4.0,
        fontSize: 14,
        color: ACCENT_SKY
      });
    }

    slide.addText('TEAM CYCLE WORLD PRIVATE LIMITED • CONFIDENTIAL PRESENTATION 2026', {
      x: 0.8,
      y: 6.9,
      w: 11.7,
      h: 0.3,
      fontSize: 10,
      color: TEXT_MUTED,
      align: 'center'
    });
  }

  try {
    await pptx.writeFile({ fileName: DESKTOP_PATH_1 });
    console.log(` SUCCESS! Native PowerPoint PPTX V6 generated at:`);
    console.log(`   ${DESKTOP_PATH_1}`);
  } catch (err) {
    console.error(' Error generating PPTX V6:', err.message);
  }
}

generateNativePptxV6();
