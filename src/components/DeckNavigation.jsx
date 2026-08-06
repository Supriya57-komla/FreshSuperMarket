import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  Grid,
  FileText,
  Download,
  Volume2,
  VolumeX,
  Sparkles,
  Layers,
  HelpCircle,
  X
} from 'lucide-react';

export default function DeckNavigation({
  currentSlideIndex,
  totalSlides,
  currentSlideData,
  onNavigate,
  slides,
  onExportPdf,
  isExportingPdf
}) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showHelpModal, setShowHelpModal] = useState(false);

  // Fullscreen toggle handler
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
      // Avoid keypresses when typing inside input/textarea
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        if (currentSlideIndex < totalSlides - 1) onNavigate(currentSlideIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (currentSlideIndex > 0) onNavigate(currentSlideIndex - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        onNavigate(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        onNavigate(totalSlides - 1);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'g') {
        setShowDrawer((prev) => !prev);
      } else if (e.key.toLowerCase() === 'n') {
        setShowNotes((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex, totalSlides, onNavigate]);

  const progressPercent = ((currentSlideIndex + 1) / totalSlides) * 100;

  return (
    <>
      {/* Top Header Bar */}
      <header className="fixed top-0 inset-x-0 h-16 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/60 px-6 flex items-center justify-between pointer-events-auto">
        {/* Brand Logo & Presentation Info */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.4)]">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
            </div>
            <div>
              <span className="text-white font-bold tracking-wider text-sm">TEAM CYCLE WORLD</span>
              <span className="text-xs text-sky-400 font-medium block">INVESTOR PRESENTATION</span>
            </div>
          </div>
          <div className="h-5 w-[1px] bg-slate-800" />
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400">
            <span className="px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700/60 text-sky-400 font-mono">
              SLIDE {currentSlideData?.number} / {totalSlides}
            </span>
            <span className="text-slate-500 font-medium truncate max-w-[280px]">
              {currentSlideData?.title}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Export PDF Button */}
          <button
            onClick={onExportPdf}
            disabled={isExportingPdf}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-semibold shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all cursor-pointer disabled:opacity-50"
            title="Generate & Save PDF directly to Desktop"
          >
            <Download className={`w-3.5 h-3.5 ${isExportingPdf ? 'animate-bounce' : ''}`} />
            <span>{isExportingPdf ? 'Exporting PDF...' : 'Export PDF to Desktop'}</span>
          </button>

          {/* Slide Grid Drawer Toggle */}
          <button
            onClick={() => setShowDrawer(true)}
            className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/60 hover:border-sky-500/40 text-slate-300 hover:text-white transition-all cursor-pointer"
            title="All Slides Grid (Press G)"
          >
            <Grid className="w-4 h-4" />
          </button>

          {/* Speaker Notes Toggle */}
          <button
            onClick={() => setShowNotes((prev) => !prev)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              showNotes
                ? 'bg-sky-500/20 border-sky-400 text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
                : 'bg-slate-900/80 border-slate-700/60 text-slate-300 hover:text-white'
            }`}
            title="Toggle Speaker Notes (Press N)"
          >
            <FileText className="w-4 h-4" />
          </button>

          {/* Keyboard Shortcuts Info */}
          <button
            onClick={() => setShowHelpModal(true)}
            className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/60 hover:border-sky-500/40 text-slate-300 hover:text-white transition-all cursor-pointer"
            title="Keyboard Shortcuts"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/60 hover:border-sky-500/40 text-slate-300 hover:text-white transition-all cursor-pointer"
            title="Toggle Fullscreen (Press F)"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Progress Bar under header */}
      <div className="fixed top-16 inset-x-0 h-[2px] bg-slate-900 z-40">
        <div
          className="h-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 transition-all duration-300 shadow-[0_0_10px_#38bdf8]"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Bottom Floating Control Bar */}
      <div className="fixed bottom-6 inset-x-0 z-40 flex justify-center pointer-events-none">
        <div className="pointer-events-auto bg-slate-950/80 backdrop-blur-xl border border-slate-800/80 rounded-full px-5 py-2.5 flex items-center gap-6 shadow-[0_10px_40px_rgba(0,0,0,0.8)]">
          {/* Previous Button */}
          <button
            onClick={() => onNavigate(currentSlideIndex - 1)}
            disabled={currentSlideIndex === 0}
            className="p-2 rounded-full hover:bg-slate-800/80 text-slate-300 hover:text-sky-400 disabled:opacity-30 disabled:hover:bg-transparent transition-all cursor-pointer"
            title="Previous Slide (Left Arrow)"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Slide Indicators */}
          <div className="flex items-center gap-1.5 max-w-[260px] overflow-x-auto py-1 no-scrollbar">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => onNavigate(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === currentSlideIndex
                    ? 'w-7 bg-sky-400 shadow-[0_0_10px_#38bdf8]'
                    : 'w-2 bg-slate-700 hover:bg-slate-500'
                }`}
                title={`Go to slide ${s.number}: ${s.title}`}
              />
            ))}
          </div>

          {/* Slide Counter */}
          <span className="text-xs font-mono text-slate-400 font-medium">
            {currentSlideIndex + 1} / {totalSlides}
          </span>

          {/* Next Button */}
          <button
            onClick={() => onNavigate(currentSlideIndex + 1)}
            disabled={currentSlideIndex === totalSlides - 1}
            className="p-2 rounded-full hover:bg-slate-800/80 text-slate-300 hover:text-sky-400 disabled:opacity-30 disabled:hover:bg-transparent transition-all cursor-pointer"
            title="Next Slide (Right Arrow or Space)"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Speaker Notes Overlay Drawer */}
      {showNotes && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] z-50 bg-slate-900/95 backdrop-blur-2xl border border-sky-500/30 rounded-2xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.9)] animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
            <div className="flex items-center gap-2 text-sky-400 text-xs font-semibold uppercase tracking-wider">
              <FileText className="w-4 h-4" />
              <span>Speaker Notes - Slide {currentSlideData?.number}</span>
            </div>
            <button
              onClick={() => setShowNotes(false)}
              className="text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed font-sans">
            {currentSlideData?.speakerNotes || 'No speaker notes available for this slide.'}
          </p>
        </div>
      )}

      {/* Slide Drawer Overlay Grid */}
      {showDrawer && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl p-8 overflow-y-auto animate-in fade-in duration-200">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <Grid className="w-6 h-6 text-sky-400" />
                <h2 className="text-2xl font-bold text-white tracking-wide">
                  PRESENTATION SLIDE DECK (20 SLIDES)
                </h2>
              </div>
              <button
                onClick={() => setShowDrawer(false)}
                className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {slides.map((s, idx) => (
                <div
                  key={s.id}
                  onClick={() => {
                    onNavigate(idx);
                    setShowDrawer(false);
                  }}
                  className={`
                    group relative rounded-xl p-4 border transition-all cursor-pointer overflow-hidden
                    ${
                      idx === currentSlideIndex
                        ? 'bg-sky-500/10 border-sky-400 ring-2 ring-sky-400/40 shadow-[0_0_20px_rgba(56,189,248,0.2)]'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-600 hover:bg-slate-800/50'
                    }
                  `}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-mono font-bold text-sky-400">#{s.number}</span>
                    <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      {s.type}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-white group-hover:text-sky-300 line-clamp-2 mb-1">
                    {s.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 line-clamp-2">{s.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Help Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-sky-400" />
                Keyboard Shortcuts
              </h3>
              <button
                onClick={() => setShowHelpModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex justify-between items-center py-1 border-b border-slate-800/50">
                <span>Next Slide</span>
                <kbd className="px-2 py-1 bg-slate-800 rounded font-mono text-xs text-sky-300">Right Arrow / Space</kbd>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-800/50">
                <span>Previous Slide</span>
                <kbd className="px-2 py-1 bg-slate-800 rounded font-mono text-xs text-sky-300">Left Arrow</kbd>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-800/50">
                <span>First / Last Slide</span>
                <kbd className="px-2 py-1 bg-slate-800 rounded font-mono text-xs text-sky-300">Home / End</kbd>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-800/50">
                <span>Toggle Fullscreen</span>
                <kbd className="px-2 py-1 bg-slate-800 rounded font-mono text-xs text-sky-300">F key</kbd>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-800/50">
                <span>Slide Grid Overview</span>
                <kbd className="px-2 py-1 bg-slate-800 rounded font-mono text-xs text-sky-300">G key</kbd>
              </div>
              <div className="flex justify-between items-center py-1">
                <span>Toggle Speaker Notes</span>
                <kbd className="px-2 py-1 bg-slate-800 rounded font-mono text-xs text-sky-300">N key</kbd>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
