export const SLIDES_DATA = [
  {
    id: 'slide-1',
    number: '01',
    title: 'WELCOME TO TEAM CYCLE WORLD',
    subtitle: 'Confidential Pitch Deck Presentation 2026',
    type: 'cover',
    tagline: 'EMPOWERING CITIES WITH MODERN MOBILITY & PREMIUM CYCLING',
    ceo: {
      name: 'Krishnasamy Devaraj',
      role: 'Managing Director & CEO',
      image: '/images/ceo_portrait.png'
    },
    kpis: [
      { label: 'Outlets Footprint', value: '100+ Stores' },
      { label: 'Monthly Sales', value: '5,000+ Bikes' },
      { label: 'G-Sports Assembly', value: '1,300/Mo' },
      { label: 'Satisfied Cyclists', value: '500,000+' }
    ],
    image: '/images/luxury_bike_cover.png',
    speakerNotes: 'Welcome investors. Team Cycle World Private Limited (TCWPL) is India’s largest organized multi-brand cycling & mobility titan.'
  },
  {
    id: 'slide-2',
    number: '02',
    title: 'EXECUTIVE SUMMARY',
    subtitle: 'Vision & Core Highlights',
    type: 'execSummary',
    bottomLine: 'Vision: To become India’s largest and most trusted multi-brand cycling store network.',
    summaryStats: [
      { label: 'Retail Outlets', value: '100+', sub: 'Across 6 Major States' },
      { label: 'Monthly Sales', value: '5,000+', sub: 'Bicycles & E-Bikes' },
      { label: 'G-Sports Assembly', value: '1,300/mo', sub: 'OEM Capacity' },
      { label: 'Customer Base', value: '500K+', sub: 'Active Cyclist Network' },
      { label: 'Gross Margins', value: '25-30%', sub: 'Product Margin Average' },
      { label: 'Franchise Payback', value: '18-24 Mo', sub: 'Rapid Capital Recovery' }
    ],
    summaryText: 'Cycle World Private Limited (TCWPL) bridges the unorganized bicycle market by offering 80+ top global & domestic brands alongside high-margin G-Sports in-house manufacturing, backed by doorstep service vans and 3D fitment technology.'
  },
  {
    id: 'slide-3',
    number: '03',
    title: 'LEADERSHIP & ORGANISATION',
    subtitle: 'Strategic Executive Tree - Board Members & Directors',
    type: 'leadershipTree',
    leaders: [
      { id: 1, name: 'Krishnasamy Devaraj', role: 'Managing Director & CEO', desc: 'Visionary founder with 20+ years scaling retail & mobility.', level: 1, image: '/images/ceo_portrait.png' },
      { id: 2, name: 'Sabitha Krishnasamy', role: 'Managing Director & CFO', desc: 'Financial strategist overseeing unit economics & fiscal growth.', level: 1, image: '/images/cfo_portrait.png' },
      { id: 3, name: 'Ashwin Mallya Ullal', role: 'Director - Operations', desc: 'Driving retail operations & supply chain optimization.', level: 2 },
      { id: 4, name: 'Sushma Sri Mada', role: 'Head - Finance & Accounts', desc: 'Fiscal control, auditing & franchise accounts manager.', level: 2 },
      { id: 5, name: 'Sooraj D Manayeri', role: 'Head - Service & NPD', desc: 'New product development & G-Sports OEM engineering.', level: 2 },
      { id: 6, name: 'Muni Chandra', role: 'Head - Warehouse', desc: 'Central distribution hub & logistics management.', level: 3 },
      { id: 7, name: 'Abhinav Sinha', role: 'Digital Marketing Manager', desc: 'Brand ambassador campaigns & digital growth marketing.', level: 3 }
    ]
  },
  {
    id: 'slide-4',
    number: '04',
    title: 'PROBLEM STATEMENT',
    subtitle: 'Addressing Key Gaps in Indian Urban Mobility',
    type: 'problemOpportunity',
    problems: [
      {
        code: '01',
        title: 'Urban Congestion Crisis',
        stat: '$22B Loss',
        desc: '$22B annual economic loss due to traffic congestion; driving eco-friendly micro-mobility demand.'
      },
      {
        code: '02',
        title: 'Unorganized Retail Market',
        stat: '85% Fragmented',
        desc: '85% fragmented local bicycle shops with zero standardized warranties or customer service.'
      },
      {
        code: '03',
        title: 'Limited High-End Choices',
        stat: 'Single Store Gap',
        desc: 'Consumers struggle to compare premium urban, kids, mountain, and electric bikes in one location.'
      },
      {
        code: '04',
        title: 'Lack of Omnichannel Reach',
        stat: 'Zero Tech Support',
        desc: 'Traditional stores lack online app booking, doorstep repair service vans, and digital maintenance.'
      }
    ]
  },
  {
    id: 'slide-5',
    number: '05',
    title: 'OUR SOLUTION',
    subtitle: 'Integrated Multi-Brand Ecosystem & G-Sports OEM',
    type: 'solutions',
    solutions: [
      {
        title: '01 Multi-Brand Experience Hub',
        desc: 'Under one roof: Kids, Urban, MTB, E-Bikes & Premium Bicycles with indoor test tracks.'
      },
      {
        title: '02 Exclusive G-Sports OEM Line',
        desc: 'High-margin proprietary bicycle range built for Indian roads (48%+ gross margins).'
      },
      {
        title: '03 Pan-India Franchise Network',
        desc: 'Standardized turn-key store formats offering rapid ROI (18-24 month payback).'
      },
      {
        title: '04 Digital Integration & Support',
        desc: 'Online booking app, mobile doorstep repair vans & lifetime tune-up warranty packages.'
      }
    ]
  },
  {
    id: 'slide-6',
    number: '06',
    title: 'MARKET OPPORTUNITY',
    subtitle: 'Explosive $3.2B to $7.4B Industry Surge by 2030',
    type: 'opportunity',
    marketStats: [
      { label: 'Baseline 2024 Market Size', value: '$3.2B', highlight: 'Current Market' },
      { label: 'Forecast 2030 Market Size', value: '$7.4B', highlight: '15% CAGR Surge' },
      { label: 'E-Bike Adoption Growth', value: '34% YoY', highlight: 'Commuter Surge' },
      { label: 'Tier-2 & 3 Market Share', value: '62%', highlight: 'Demand Penetration' }
    ],
    chartData: [
      { year: '2022', totalMarket: 2.5 },
      { year: '2024', totalMarket: 3.2 },
      { year: '2026E', totalMarket: 4.3 },
      { year: '2028E', totalMarket: 5.7 },
      { year: '2030E', totalMarket: 7.4 }
    ]
  },
  {
    id: 'slide-7',
    number: '07',
    title: 'BUSINESS MODEL',
    subtitle: '5 Diversified High-Margin Revenue Streams',
    type: 'businessModel',
    revenueStreams: [
      { name: '01 Store Retail Sales', share: 45, color: '#38bdf8', desc: 'Multi-brand bicycle sales across 100+ stores' },
      { name: '02 G-Sports OEM Direct', share: 25, color: '#2563eb', desc: 'High-margin proprietary brand sales' },
      { name: '03 Franchise Fees & Royalties', share: 15, color: '#4f46e5', desc: 'Upfront store onboarding & monthly royalties' },
      { name: '04 Accessories & Spares', share: 10, color: '#0284c7', desc: 'High-margin helmets, gear & components' },
      { name: '05 After-Sales & Subscriptions', share: 5, color: '#06b6d4', desc: 'Doorstep maintenance packages & repair service' }
    ]
  },
  {
    id: 'slide-8',
    number: '08',
    title: 'FRANCHISE STRATEGY',
    subtitle: 'High-ROI Turnkey Store Partner Opportunity',
    type: 'franchise',
    investmentDetails: [
      { title: 'Investment Required', value: '₹25L - ₹40L', desc: 'Complete store setup, inventory & branding' },
      { title: 'Average Store Size', value: '1,200 - 2,500 sq.ft', desc: 'Experiential layout with dedicated test area' },
      { title: 'Payback Period', value: '18 - 24 Months', desc: 'Rapid capital recovery driven by high footfalls' },
      { title: 'Gross Margins', value: '25% - 30%', desc: 'Strong product margins on brand portfolio' }
    ],
    highlights: [
      'Comprehensive location selection & store layout architecture',
      'Central automated inventory supply chain management',
      'Staff training academy & technical certification',
      'Pan-India digital marketing & celebrity brand support'
    ]
  },
  {
    id: 'slide-9',
    number: '09',
    title: 'GROWTH & TRACTION',
    subtitle: 'Proven Milestones & Strategic Scaling to 250+ Stores',
    type: 'growthTraction',
    milestones: [
      { label: 'Store Network', value: '100+ Outlets', sub: 'Across 6 Major States' },
      { label: 'Satisfied Customers', value: '500,000+', sub: 'Active Cyclist Community' },
      { label: 'OEM Manufacturing', value: '1,300/mo', sub: 'G-Sports Assembly Output' },
      { label: 'Monthly Sales Volume', value: '5,000+ Bikes', sub: 'Consistent Retail Velocity' }
    ],
    expansionPlan: 'Strategic Expansion Target: Scaling to 250+ stores by 2027 with deep penetration in Tier-2 and Tier-3 urban hubs.'
  },
  {
    id: 'slide-10',
    number: '10',
    title: 'PRODUCT PORTFOLIO & BRANDS',
    subtitle: 'High-Performance In-House OEM & Global Partnerships',
    type: 'productBrands',
    categories: [
      { title: 'G-Sports OEM (In-House)', desc: 'High-Performance Urban, MTB, Kids & E-Bikes engineered for Indian terrain with 48%+ gross margins.' },
      { title: 'Global & Indian Champions', desc: 'Authorised retail partner for Hero, Hercules, Firefox, Trek, Giant, Montra and Scott.' },
      { title: 'Apparel & Accessories', desc: 'Helmets, riding gear, smart lights, bike locks, replacement spares, and hydration kits.' }
    ],
    image: '/images/showroom_luxury.png'
  },
  {
    id: 'slide-11',
    number: '11',
    title: 'MARKETING & BRAND EQUITY',
    subtitle: 'Brand Ambassador KL Rahul & National Campaigns',
    type: 'brand',
    ambassador: {
      name: 'KL Rahul',
      role: 'Cricket Icon & Brand Ambassador',
      quote: 'Cycle World is driving a fitness revolution across India with unmatched quality and service.'
    },
    awards: [
      'High-impact pan-India digital campaigns & social visibility',
      'Cycle World Cycling Club - 100,000+ active event members',
      'Celebrity-backed store launches & regional PR coverage'
    ],
    image: '/images/kl_rahul_brand.png'
  },
  {
    id: 'slide-12',
    number: '12',
    title: 'FINANCIAL PROJECTIONS',
    subtitle: 'Surging Revenue Trajectory to ₹480 Cr by FY27E',
    type: 'financials',
    stats: [
      { label: 'FY23 Revenue', value: '₹85 Cr', change: 'EBITDA 12.0%' },
      { label: 'FY25 Revenue', value: '₹210 Cr', change: 'EBITDA 17.0%' },
      { label: 'FY27E Revenue', value: '₹480 Cr', change: 'EBITDA 20.0%' }
    ],
    chartData: [
      { year: 'FY23', revenue: 85, ebitda: 10.2 },
      { year: 'FY24', revenue: 140, ebitda: 21.0 },
      { year: 'FY25', revenue: 210, ebitda: 35.7 },
      { year: 'FY26E', revenue: 320, ebitda: 59.2 },
      { year: 'FY27E', revenue: 480, ebitda: 96.0 }
    ]
  },
  {
    id: 'slide-13',
    number: '13',
    title: 'COMPETITIVE ADVANTAGE',
    subtitle: 'Why Cycle World Outperforms Local & Online Competitors',
    type: 'matrix',
    headers: ['Feature / Capability', 'Cycle World', 'Local Bike Shops', 'Online Retailers'],
    rows: [
      { param: '80+ Multi-Brand Choice', tcw: 'YES (All Categories)', local: 'Limited (1-2 brands)', online: 'Yes (No test ride)' },
      { param: 'In-House OEM (G-Sports)', tcw: 'YES (High Margin)', local: 'NO', online: 'NO' },
      { param: 'Pan-India Physical Stores', tcw: '100+ Stores', local: 'Single Location', online: 'NO Physical Stores' },
      { param: 'After-Sales Service Vans', tcw: 'YES (Doorstep Vans)', local: 'Basic In-Store', online: 'None' },
      { param: 'Gross Profit Margins', tcw: '25% - 30%', local: '15% - 20%', online: '18% - 22%' }
    ]
  },
  {
    id: 'slide-14',
    number: '14',
    title: 'TECHNOLOGY PLATFORM',
    subtitle: 'IoT Smart Cockpit & Proprietary AI Fitment Suite',
    type: 'technology',
    techFeatures: [
      { title: '01 AI 3D Rider Sizing Engine', desc: 'Instant body geometry scanning for perfect frame selection.' },
      { title: '02 Smart E-Bike IoT Cockpit', desc: 'Real-time GPS tracking & smart digital battery telemetry.' },
      { title: '03 Predictive Maintenance App', desc: 'Automated service reminders & doorstep van booking.' },
      { title: '04 Franchise ERP Dashboard', desc: 'Central inventory sync and automated replenishment.' }
    ],
    image: '/images/smart_ebike_hero.png'
  },
  {
    id: 'slide-15',
    number: '15',
    title: 'INVESTMENT ASK',
    subtitle: 'Series B Growth Capital Ask of ₹50 Crores ($6.0M)',
    type: 'investment',
    askAmount: '₹50 Crores ($6.0M)',
    targetReturn: 'Target Return: 4.5x MOIC (4-5 Year Exit Timeline)',
    useOfFunds: [
      { area: 'Franchise Network Expansion', percentage: 40, color: '#38bdf8' },
      { area: 'G-Sports R&D & E-Bike Line', percentage: 25, color: '#2563eb' },
      { area: 'Marketing & Brand Campaigns', percentage: 20, color: '#4f46e5' },
      { area: 'Supply Chain & Tech Infra', percentage: 15, color: '#06b6d4' }
    ]
  },
  {
    id: 'slide-16',
    number: '16',
    title: 'ESG & SUSTAINABILITY',
    subtitle: 'Pioneering Green Mobility & Zero-Carbon Cities',
    type: 'esg',
    metrics: [
      { value: '50,000+ Tons', label: 'CO2 Offset', desc: 'Reduced urban emissions via daily bike commuters.' },
      { value: 'Green Commuting', label: 'E-Mobility', desc: 'Promoting zero-emission electric bicycles across India.' },
      { value: '1,200+ Jobs', label: 'Local Employment', desc: 'Creating green certified jobs in retail & assembly.' },
      { value: '100,000+', label: 'Cycling Club', desc: 'Community fitness rides & green awareness rallies.' }
    ]
  },
  {
    id: 'slide-17',
    number: '17',
    title: 'THANK YOU',
    subtitle: 'Join Us in Shaping the Future of Indian Mobility',
    type: 'thankyou',
    closingQuote: 'Cycle World: Empowering Cities with Modern Mobility.',
    contact: {
      company: 'Cycle World Multi-Brand Showrooms',
      email: 'info@cycleworld.in',
      phone: '+91 80 4950 8888',
      website: 'www.cycleworld.in',
      hq: 'Bengaluru, Karnataka, India'
    }
  },
  {
    id: 'slide-18',
    number: '18',
    title: 'EMPOWERING CITIES WITH MODERN MOBILITY',
    subtitle: 'Cycle World Multi-Brand Showrooms - Confidential Deck 2026',
    type: 'closing',
    closingQuote: 'Shaping the Future of Urban Mobility & Fitness in India',
    image: '/images/luxury_bike_cover.png'
  }
];
