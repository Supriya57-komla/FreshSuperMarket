import React, { useState, useEffect } from 'react';
import BackgroundParticles from './components/BackgroundParticles';
import SlideRenderer from './components/slides/SlideRenderer';
import { SLIDES_DATA } from './data/slidesData';
import {
  Play,
  Grid,
  FileText,
  Download,
  Maximize,
  Minimize,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Layers,
  Monitor,
  CheckCircle2,
  Bike
} from 'lucide-react';

import StoreAccessForm from './components/StoreAccessForm';
import StoreOperationsForms from './components/StoreOperationsForms';

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showGridDrawer, setShowGridDrawer] = useState(false);
  const [verifiedStore, setVerifiedStore] = useState(null);
  const [viewMode, setViewMode] = useState(() => {
    const p = window.location.pathname.toLowerCase();
    const s = window.location.search.toLowerCase();
    if (p.includes('operations') || p.includes('ops') || s.includes('ops')) return 'operations';
    return 'presentation';
  });

  // Check if print mode query parameter is active
  const isPrintMode = new URLSearchParams(window.location.search).get('print') === 'true';

  const handleStartPresentation = () => {
    setIsRevealing(true);
    setTimeout(() => {
      setHasStarted(true);
      setIsRevealing(false);
    }, 800);
  };

  const handleStoreVerified = (storeId) => {
    setVerifiedStore(storeId);
    handleStartPresentation();
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        setCurrentSlideIndex((prev) => Math.min(prev + 1, SLIDES_DATA.length - 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Print Mode Layout
  if (isPrintMode) {
    return (
      <div className="bg-slate-950 text-white min-h-screen">
        {SLIDES_DATA.map((slide) => (
          <div
            key={slide.id}
            className="w-[1920px] h-[1080px] relative bg-slate-950 border-b border-slate-800 overflow-hidden page-break-after-always flex flex-col"
            style={{ pageBreakAfter: 'always' }}
          >
            <BackgroundParticles />
            <SlideRenderer slide={slide} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#040508] font-sans antialiased text-white select-none flex flex-col">
      {/* Canvas Particle Background */}
      <BackgroundParticles />

      {/* ---------------- 1. CINEMATIC WELCOME & STORE VALIDATION OVERLAY ---------------- */}
      {!hasStarted && (
        <div
          className={`fixed inset-0 z-50 bg-[#040508]/95 backdrop-blur-md flex flex-col items-center justify-center p-6 transition-all duration-700 overflow-y-auto ${
            isRevealing ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
          }`}
        >
          <div className="relative z-10 max-w-2xl w-full text-center space-y-4 my-auto animate-in fade-in zoom-in duration-500">
            {/* Glowing Logo Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 backdrop-blur-md shadow-[0_0_20px_rgba(56,189,248,0.2)]">
              <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
              <span className="text-xs font-mono text-sky-300 uppercase tracking-widest font-bold">
                TEAM CYCLE WORLD PVT LTD
              </span>
            </div>

            {/* Mode Switcher Buttons */}
            <div className="flex justify-center gap-3 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 max-w-md mx-auto">
              <button
                onClick={() => setViewMode('presentation')}
                className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'presentation'
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Store Access Gate
              </button>
              <button
                onClick={() => setViewMode('operations')}
                className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'operations'
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Digital Marketing & Operations Forms
              </button>
            </div>

            {/* Render Store Access Form OR Operations Forms */}
            {viewMode === 'operations' ? (
              <StoreOperationsForms />
            ) : (
              <StoreAccessForm onVerified={handleStoreVerified} />
            )}

            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-center gap-6 text-xs font-mono text-slate-500">
              <span>• 70 TCW Stores Supported</span>
              <span>• Real-time Credential Validation</span>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- 2. POWERPOINT APPLICATION INTERFACE ---------------- */}
      {/* Top PowerPoint Ribbon Bar */}
      <header className="h-14 bg-slate-950/90 border-b border-slate-800/80 px-4 flex items-center justify-between z-30 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.4)]">
            <Bike className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-white font-bold text-xs tracking-wider block">TEAM CYCLE WORLD - POWERPOINT DECK</span>
            <span className="text-[10px] text-sky-400 font-mono">SLIDE {SLIDES_DATA[currentSlideIndex].number} OF 20</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Slide Notes Toggle */}
          <button
            onClick={() => setShowNotes((prev) => !prev)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
              showNotes ? 'bg-sky-500/20 border-sky-400 text-sky-300' : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Speaker Notes</span>
          </button>

          {/* Grid Overview Drawer */}
          <button
            onClick={() => setShowGridDrawer(true)}
            className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-sky-500/40 text-slate-300 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Grid className="w-3.5 h-3.5" />
            <span>All Slides</span>
          </button>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-sky-500/40 text-slate-300 hover:text-white transition-all cursor-pointer"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Workspace (Left Sidebar + Center Canvas) */}
      <div className="flex-1 flex overflow-hidden relative">

        {/* ---------------- LEFT SIDEBAR SLIDE THUMBNAILS (POWERPOINT STYLE) ---------------- */}
        <aside className="w-64 md:w-72 bg-slate-950/80 border-r border-slate-800/80 p-3 overflow-y-auto shrink-0 space-y-2.5 no-scrollbar">
          <div className="px-2 py-1 text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800 pb-2 mb-3">
            SLIDES THUMBNAILS (20)
          </div>

          {SLIDES_DATA.map((slide, idx) => {
            const isActive = idx === currentSlideIndex;
            return (
              <div
                key={slide.id}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`
                  group relative flex items-center gap-3 p-2.5 rounded-xl border transition-all cursor-pointer
                  ${
                    isActive
                      ? 'bg-sky-500/15 border-sky-400 ring-1 ring-sky-400/50 shadow-[0_0_15px_rgba(56,189,248,0.2)]'
                      : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-600 hover:bg-slate-800/40'
                  }
                `}
              >
                {/* Slide Number Badge */}
                <span className={`text-xs font-mono font-bold w-6 shrink-0 text-center ${isActive ? 'text-sky-400' : 'text-slate-500'}`}>
                  {slide.number}
                </span>

                {/* Mini Preview Box */}
                <div className={`w-16 h-10 rounded-md border flex flex-col justify-center px-1.5 shrink-0 overflow-hidden ${isActive ? 'bg-slate-900 border-sky-400/60' : 'bg-slate-950 border-slate-800'}`}>
                  <span className="text-[9px] font-bold text-white truncate">{slide.title}</span>
                  <span className="text-[7px] text-slate-400 truncate">{slide.type}</span>
                </div>

                {/* Title & Info */}
                <div className="overflow-hidden">
                  <h4 className={`text-xs font-bold truncate ${isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                    {slide.title}
                  </h4>
                  <span className="text-[10px] text-slate-500 truncate block">{slide.subtitle}</span>
                </div>
              </div>
            );
          })}
        </aside>

        {/* ---------------- CENTER STAGE (POWERPOINT MAIN CANVAS) ---------------- */}
        <main className="flex-1 bg-[#040508] p-4 md:p-8 flex items-center justify-center overflow-auto relative">
          <div className="w-full max-w-6xl aspect-[16/9] max-h-[850px] bg-slate-950/90 rounded-2xl border border-slate-800 shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col">
            <SlideRenderer slide={SLIDES_DATA[currentSlideIndex]} />
          </div>
        </main>

        {/* Speaker Notes Overlay */}
        {showNotes && (
          <div className="absolute bottom-6 right-6 w-96 z-40 bg-slate-900/95 backdrop-blur-xl border border-sky-500/30 rounded-2xl p-5 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
              <span className="text-sky-400 text-xs font-mono font-bold uppercase">SPEAKER NOTES - SLIDE {SLIDES_DATA[currentSlideIndex].number}</span>
              <button onClick={() => setShowNotes(false)} className="text-slate-400 hover:text-white text-xs">✕</button>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed font-sans">
              {SLIDES_DATA[currentSlideIndex].speakerNotes}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Navigation Toolbar */}
      <footer className="h-12 bg-slate-950 border-t border-slate-800/80 px-6 flex items-center justify-between shrink-0 text-xs text-slate-400">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCurrentSlideIndex((prev) => Math.max(prev - 1, 0))}
            disabled={currentSlideIndex === 0}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-sky-400 disabled:opacity-30 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono font-bold text-white">
            Slide {currentSlideIndex + 1} of {SLIDES_DATA.length}
          </span>
          <button
            onClick={() => setCurrentSlideIndex((prev) => Math.min(prev + 1, SLIDES_DATA.length - 1))}
            disabled={currentSlideIndex === SLIDES_DATA.length - 1}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-sky-400 disabled:opacity-30 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-2 font-mono text-[11px]">
          <span>USE ARROW KEYS OR CLICK SIDEBAR THUMBNAILS TO NAVIGATE</span>
        </div>
      </footer>

      {/* Grid Overview Drawer Modal */}
      {showGridDrawer && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
              <h2 className="text-2xl font-bold text-white tracking-wide">
                POWERPOINT SLIDE MATRIX (20 SLIDES)
              </h2>
              <button
                onClick={() => setShowGridDrawer(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                Close Matrix
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {SLIDES_DATA.map((s, idx) => (
                <div
                  key={s.id}
                  onClick={() => {
                    setCurrentSlideIndex(idx);
                    setShowGridDrawer(false);
                  }}
                  className={`
                    p-4 rounded-xl border transition-all cursor-pointer
                    ${
                      idx === currentSlideIndex
                        ? 'bg-sky-500/10 border-sky-400 ring-2 ring-sky-400/40'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-600'
                    }
                  `}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-mono font-bold text-sky-400">#{s.number}</span>
                    <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                      {s.type}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-white line-clamp-2 mb-1">{s.title}</h3>
                  <p className="text-[11px] text-slate-400 line-clamp-2">{s.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
