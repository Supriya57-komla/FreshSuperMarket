import React from 'react';
import GlassCard from '../GlassCard';
import {
  TrendingUp,
  Award,
  ShieldCheck,
  Zap,
  Globe,
  Store,
  Compass,
  Cpu,
  Users,
  Target,
  BarChart3,
  PieChart as PieIcon,
  CheckCircle2,
  Sparkles,
  Layers,
  Phone,
  Mail,
  MapPin,
  Clock,
  Briefcase,
  Bike,
  User,
  GitFork,
  ChevronRight,
  ListOrdered,
  ShoppingBag,
  Check
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export default function SlideRenderer({ slide }) {
  if (!slide) return null;

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 md:p-10 relative z-10 select-none animate-in fade-in duration-500 overflow-hidden">

      {/* Slide Header (Except Cover & Thank You) */}
      {slide.type !== 'cover' && slide.type !== 'thankyou' && (
        <div className="flex items-start justify-between mb-3 shrink-0">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="px-3 py-0.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 font-mono text-xs font-bold tracking-widest uppercase">
                SLIDE {slide.number}
              </span>
              <div className="h-[1px] w-12 bg-sky-500/40" />
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight uppercase">
              {slide.title}
            </h1>
            <p className="text-slate-400 text-xs md:text-sm font-medium mt-0.5">
              {slide.subtitle}
            </p>
          </div>
          <div className="opacity-30 hover:opacity-60 transition-opacity">
            <Bike className="w-9 h-9 text-sky-400" />
          </div>
        </div>
      )}

      {/* Main Slide Content Stage */}
      <div className="flex-1 flex flex-col justify-center min-h-0">

        {/* ---------------- SLIDE 1: COVER WITH CEO CORNER & HERO FLOATING TITLE ---------------- */}
        {slide.type === 'cover' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full my-auto">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">

              {/* CEO Floating Glass Avatar Corner Box */}
              <div className="flex items-center gap-4 p-3 rounded-2xl bg-slate-900/80 border border-sky-400/30 backdrop-blur-xl w-fit shadow-[0_0_25px_rgba(56,189,248,0.2)] animate-float">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-sky-400 shadow-md shrink-0">
                  <img
                    src={slide.ceo.image}
                    alt={slide.ceo.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-sky-400 font-bold uppercase tracking-widest block">EXECUTIVE LEADERSHIP</span>
                  <h4 className="text-sm font-bold text-white leading-tight">{slide.ceo.name}</h4>
                  <span className="text-xs text-slate-300 font-medium">{slide.ceo.role}</span>
                </div>
              </div>

              {/* Floating Hero Section Headline */}
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/30">
                  <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
                  <span className="text-xs font-mono text-sky-300 uppercase tracking-wider font-semibold">
                    CONFIDENTIAL PITCH DECK 2026
                  </span>
                </div>

                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-none uppercase">
                  CYCLE <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">WORLD</span>
                </h1>
                <p className="text-sm md:text-base text-slate-300 font-light tracking-wide">
                  {slide.tagline}
                </p>
              </div>

              {/* Cover KPI Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {slide.kpis.map((kpi, i) => (
                  <GlassCard key={i} className="p-3 text-center">
                    <span className="text-lg font-extrabold text-sky-400 block font-mono">{kpi.value}</span>
                    <span className="text-[10px] text-slate-300 font-medium block mt-0.5">{kpi.label}</span>
                  </GlassCard>
                ))}
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden border border-slate-700/60 shadow-[0_0_50px_rgba(56,189,248,0.25)]">
                <img
                  src={slide.image}
                  alt="G-Sports Luxury Bicycle"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl backdrop-blur-md bg-slate-900/80 border border-slate-700">
                  <span className="text-xs font-mono text-sky-400 uppercase tracking-widest block font-bold">G-SPORTS OEM FLAGSHIP</span>
                  <span className="text-xs font-bold text-white">Multi-Brand Cycling & Urban E-Mobility</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ---------------- SLIDE 2: TABLE OF CONTENTS ---------------- */}
        {slide.type === 'toc' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 my-auto overflow-y-auto max-h-[500px]">
            {slide.topics.map((t, i) => (
              <GlassCard key={i} className="p-3 flex items-start gap-3 hover:border-sky-400/60 transition-all">
                <span className="px-2 py-1 rounded bg-sky-500/20 border border-sky-400/40 text-sky-300 font-mono text-xs font-bold shrink-0">
                  {t.num}
                </span>
                <div>
                  <h4 className="text-xs font-bold text-white">{t.title}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">{t.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        )}

        {/* ---------------- SLIDE 3: EXECUTIVE SUMMARY ---------------- */}
        {slide.type === 'execSummary' && (
          <div className="space-y-4 my-auto">
            {/* Bottom Line Banner */}
            <GlassCard glow className="p-3.5 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900 border-sky-400/40">
              <span className="text-[10px] font-mono text-sky-400 font-bold uppercase tracking-widest block mb-0.5">VISION & KEY HIGHLIGHTS</span>
              <p className="text-xs md:text-sm font-semibold text-slate-100 leading-relaxed">
                {slide.bottomLine}
              </p>
            </GlassCard>

            {/* 6 Key Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {slide.summaryStats.map((st, i) => (
                <GlassCard key={i} className="p-3.5 text-center">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-0.5">{st.label}</span>
                  <span className="text-2xl font-black text-sky-400 font-mono block">{st.value}</span>
                  <span className="text-[10px] text-slate-300 font-medium block mt-0.5">{st.sub}</span>
                </GlassCard>
              ))}
            </div>

            {/* Summary Text Box */}
            <GlassCard className="p-4">
              <p className="text-xs text-slate-300 leading-relaxed">
                {slide.summaryText}
              </p>
            </GlassCard>
          </div>
        )}

        {/* ---------------- SLIDE 4: PROBLEM STATEMENT ---------------- */}
        {slide.type === 'problemOpportunity' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-auto">
            {slide.problems.map((p, i) => (
              <GlassCard key={i} className="p-4 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-mono font-bold text-sky-400 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20">
                      CHALLENGE #{p.code}
                    </span>
                    <span className="text-base font-mono font-extrabold text-white">{p.stat}</span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1.5">{p.title}</h3>
                  <p className="text-slate-300 text-xs leading-relaxed">{p.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        )}

        {/* ---------------- SLIDE 5: OUR SOLUTION ---------------- */}
        {slide.type === 'solutions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-auto">
            {slide.solutions.map((sol, i) => (
              <GlassCard key={i} className="p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-lg">
                  0{i + 1}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1">{sol.title}</h3>
                  <p className="text-slate-300 text-xs leading-relaxed">{sol.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        )}

        {/* ---------------- SLIDE 6: MARKET OPPORTUNITY ---------------- */}
        {slide.type === 'opportunity' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
            <div className="lg:col-span-5 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {slide.marketStats.map((st, i) => (
                  <GlassCard key={i} className="p-4">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-1">{st.label}</span>
                    <span className="text-2xl font-black text-white font-mono block">{st.value}</span>
                    <span className="text-[10px] text-sky-400 font-semibold block mt-0.5">{st.highlight}</span>
                  </GlassCard>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <GlassCard className="p-5">
                <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-sky-400" />
                  Indian Bicycle & E-Bike Market Growth ($ Billions)
                </h3>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={slide.chartData}>
                      <defs>
                        <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="year" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
                      <Area type="monotone" dataKey="totalMarket" stroke="#38bdf8" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" name="Total Market ($B)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>
            </div>
          </div>
        )}

        {/* ---------------- SLIDE 7: BUSINESS MODEL ---------------- */}
        {slide.type === 'businessModel' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
            <div className="lg:col-span-5">
              <GlassCard className="p-5">
                <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                  <PieIcon className="w-4 h-4 text-sky-400" />
                  Revenue Streams Breakdown
                </h3>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={slide.revenueStreams}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={5}
                        dataKey="share"
                      >
                        {slide.revenueStreams.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>
            </div>

            <div className="lg:col-span-7 space-y-2.5">
              {slide.revenueStreams.map((st, i) => (
                <GlassCard key={i} className="p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: st.color }} />
                    <div>
                      <h4 className="text-xs font-bold text-white">{st.name}</h4>
                      <p className="text-[10px] text-slate-400">{st.desc}</p>
                    </div>
                  </div>
                  <span className="text-base font-extrabold font-mono text-sky-400">{st.share}%</span>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {/* ---------------- SLIDE 8: FRANCHISE STRATEGY ---------------- */}
        {slide.type === 'franchise' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
            <div className="lg:col-span-7 grid grid-cols-2 gap-3.5">
              {slide.investmentDetails.map((det, i) => (
                <GlassCard key={i} className="p-4">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-0.5">{det.title}</span>
                  <span className="text-lg font-black text-white font-mono text-sky-400 block mb-1">{det.value}</span>
                  <p className="text-[11px] text-slate-300 leading-relaxed">{det.desc}</p>
                </GlassCard>
              ))}
            </div>

            <div className="lg:col-span-5">
              <GlassCard glow className="p-5 space-y-3">
                <h3 className="text-sm font-bold text-white mb-2">Franchise Support Ecosystem</h3>
                {slide.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span className="text-slate-200 text-xs font-medium">{h}</span>
                  </div>
                ))}
              </GlassCard>
            </div>
          </div>
        )}

        {/* ---------------- SLIDE 9: GROWTH & TRACTION ---------------- */}
        {slide.type === 'growthTraction' && (
          <div className="space-y-4 my-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {slide.milestones.map((m, i) => (
                <GlassCard key={i} className="p-5 text-center">
                  <span className="text-xs text-slate-400 uppercase tracking-wider block mb-1">{m.label}</span>
                  <span className="text-3xl font-black text-sky-400 font-mono block">{m.value}</span>
                  <span className="text-xs text-slate-300 font-medium block mt-1">{m.sub}</span>
                </GlassCard>
              ))}
            </div>

            <GlassCard glow className="p-5 text-center">
              <span className="text-xs font-mono text-sky-400 font-bold uppercase tracking-widest block mb-1">STRATEGIC ROADMAP</span>
              <p className="text-base font-bold text-white">{slide.expansionPlan}</p>
            </GlassCard>
          </div>
        )}

        {/* ---------------- SLIDE 10: PRODUCT PORTFOLIO & BRANDS ---------------- */}
        {slide.type === 'productBrands' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
            <div className="lg:col-span-6 space-y-3">
              {slide.categories.map((cat, i) => (
                <GlassCard key={i} className="p-4">
                  <h3 className="text-sm font-bold text-white mb-1">{cat.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{cat.desc}</p>
                </GlassCard>
              ))}
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-slate-700/60 shadow-2xl aspect-video">
                <img src={slide.image} alt="Multi-Brand Showroom" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl backdrop-blur-md bg-slate-900/80 border border-slate-700">
                  <span className="text-xs font-mono text-sky-400 font-bold block uppercase">CYCLE WORLD MULTI-BRAND HUB</span>
                  <p className="text-[11px] text-slate-300 mt-0.5">Hero, Hercules, Firefox, Trek, Giant & G-Sports under one roof.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ---------------- SLIDE 11: BRAND PARTNERSHIPS ---------------- */}
        {slide.type === 'brand' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-slate-700/60 shadow-2xl aspect-square max-w-xs mx-auto">
                <img src={slide.image} alt="KL Rahul Brand Ambassador" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl backdrop-blur-md bg-slate-900/80 border border-slate-700">
                  <span className="text-xs font-mono text-sky-400 font-bold block">{slide.ambassador.role}</span>
                  <h4 className="text-base font-black text-white">{slide.ambassador.name}</h4>
                  <p className="text-xs text-slate-300 italic mt-0.5">"{slide.ambassador.quote}"</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                <Award className="w-5 h-5 text-sky-400" />
                Brand Equity & Visibility
              </h3>
              {slide.awards.map((aw, i) => (
                <GlassCard key={i} className="p-3.5 flex items-center gap-3">
                  <div className="w-7 h-7 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300 font-bold text-xs">
                    ★
                  </div>
                  <span className="text-xs font-bold text-white">{aw}</span>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {/* ---------------- SLIDE 12: FINANCIALS ---------------- */}
        {slide.type === 'financials' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
            <div className="lg:col-span-4 space-y-3">
              {slide.stats.map((st, i) => (
                <GlassCard key={i} className="p-3.5">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-0.5">{st.label}</span>
                  <span className="text-2xl font-black text-white font-mono block">{st.value}</span>
                  <span className="text-xs text-sky-400 font-semibold block mt-0.5">{st.change}</span>
                </GlassCard>
              ))}
            </div>

            <div className="lg:col-span-8">
              <GlassCard className="p-5">
                <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-sky-400" />
                  Revenue Trajectory (₹ Crores) & EBITDA Margin
                </h3>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={slide.chartData}>
                      <XAxis dataKey="year" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
                      <Bar dataKey="revenue" fill="#38bdf8" radius={[6, 6, 0, 0]} name="Revenue (₹ Cr)" />
                      <Bar dataKey="ebitda" fill="#2563eb" radius={[6, 6, 0, 0]} name="EBITDA (₹ Cr)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>
            </div>
          </div>
        )}

        {/* ---------------- SLIDE 13: COMPETITIVE MATRIX ---------------- */}
        {slide.type === 'matrix' && (
          <GlassCard className="p-4 my-auto overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead>
                <tr className="border-b border-slate-800 text-sky-400 font-mono text-[11px] uppercase">
                  {slide.headers.map((h, i) => (
                    <th key={i} className="py-2.5 px-3 font-bold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {slide.rows.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.param}</td>
                    <td className="py-2.5 px-3 font-bold text-sky-300 bg-sky-500/10 border-x border-sky-500/20">{row.tcw}</td>
                    <td className="py-2.5 px-3 text-slate-400">{row.local}</td>
                    <td className="py-2.5 px-3 text-slate-400">{row.online}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GlassCard>
        )}

        {/* ---------------- SLIDE 14: LEADERSHIP TREE HIERARCHY ---------------- */}
        {slide.type === 'leadershipTree' && (
          <div className="space-y-4 my-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {slide.leaders.filter(l => l.level === 1).map((leader) => (
                <GlassCard key={leader.id} glow float className="p-4 flex items-center gap-3.5 max-w-md w-full">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-sky-400 shrink-0 shadow-lg">
                    {leader.image ? (
                      <img src={leader.image} alt={leader.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-slate-800 flex items-center justify-center text-sky-400 font-bold text-base">
                        {leader.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-sky-400 font-bold uppercase tracking-widest block">DIRECTOR & BOARD</span>
                    <h3 className="text-base font-bold text-white">{leader.name}</h3>
                    <span className="text-xs text-sky-300 font-semibold block">{leader.role}</span>
                    <p className="text-[10px] text-slate-300 mt-0.5 leading-snug">{leader.desc}</p>
                  </div>
                </GlassCard>
              ))}
            </div>

            <div className="flex justify-center my-1">
              <div className="w-1/2 h-[1px] bg-gradient-to-r from-transparent via-sky-500/50 to-transparent" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {slide.leaders.filter(l => l.level === 2).map((leader) => (
                <GlassCard key={leader.id} className="p-3">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <div className="w-8 h-8 rounded-full bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300 font-bold text-xs shrink-0">
                      {leader.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{leader.name}</h4>
                      <span className="text-[10px] text-sky-400 font-medium block">{leader.role}</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-300 leading-snug">{leader.desc}</p>
                </GlassCard>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
              {slide.leaders.filter(l => l.level === 3).map((leader) => (
                <GlassCard key={leader.id} className="p-3 flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center text-indigo-300 font-bold text-xs shrink-0">
                    {leader.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{leader.name}</h4>
                    <span className="text-[10px] text-indigo-300 font-medium block">{leader.role}</span>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {/* ---------------- SLIDE 15: INVESTMENT ASK ---------------- */}
        {slide.type === 'investment' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
            <div className="lg:col-span-5 space-y-4">
              <GlassCard glow className="p-6 text-center space-y-2">
                <span className="text-xs font-mono text-sky-400 uppercase tracking-widest block font-bold">SERIES B FUNDING ASK</span>
                <span className="text-3xl font-black text-white font-mono block">{slide.askAmount}</span>
                <span className="text-xs font-semibold text-slate-300 bg-sky-500/20 border border-sky-400/40 px-3 py-1 rounded-full inline-block">
                  {slide.targetReturn}
                </span>
              </GlassCard>
            </div>

            <div className="lg:col-span-7 space-y-2.5">
              <h3 className="text-sm font-bold text-white mb-2">Use of Funds Allocation</h3>
              {slide.useOfFunds.map((u, i) => (
                <GlassCard key={i} className="p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: u.color }} />
                    <span className="text-xs font-bold text-white">{u.area}</span>
                  </div>
                  <span className="text-base font-extrabold font-mono text-sky-400">{u.percentage}%</span>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {/* ---------------- SLIDE 16: ESG & SUSTAINABILITY ---------------- */}
        {slide.type === 'esg' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-auto">
            {slide.metrics.map((m, i) => (
              <GlassCard key={i} className="p-5 text-center flex flex-col justify-between">
                <div>
                  <span className="text-2xl font-black font-mono text-sky-400 block mb-2">{m.value}</span>
                  <h3 className="text-sm font-bold text-white mb-1">{m.label}</h3>
                  <p className="text-slate-300 text-xs leading-relaxed">{m.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        )}

        {/* ---------------- SLIDE 17: THANK YOU ---------------- */}
        {slide.type === 'thankyou' && (
          <div className="max-w-3xl mx-auto text-center space-y-5 my-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/30">
              <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
              <span className="text-xs font-mono text-sky-300 tracking-wider uppercase font-semibold">
                INVESTOR RELATIONS 2026
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase leading-none">
              CYCLE <span className="bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">WORLD</span>
            </h1>

            <p className="text-slate-300 text-sm italic max-w-lg mx-auto font-serif">
              "{slide.closingQuote}"
            </p>

            <GlassCard glow className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left max-w-xl mx-auto">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-mono">EMAIL</span>
                  <span className="text-xs font-bold text-white">{slide.contact.email}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-mono">PHONE</span>
                  <span className="text-xs font-bold text-white">{slide.contact.phone}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-sky-400 shrink-0" />
                <div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-mono">WEBSITE</span>
                  <span className="text-xs font-bold text-white">{slide.contact.website}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-mono">HEADQUARTERS</span>
                  <span className="text-xs font-bold text-white">{slide.contact.hq}</span>
                </div>
              </div>
            </GlassCard>
          </div>
        )}

      </div>

      {/* Slide Footer Branding */}
      <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono border-t border-slate-800/60 pt-2.5 mt-2 shrink-0">
        <span>CYCLE WORLD MULTI-BRAND SHOWROOMS • CONFIDENTIAL</span>
        <span>SLIDE {slide.number} OF 17</span>
      </div>

    </div>
  );
}
