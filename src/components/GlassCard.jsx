import React from 'react';

export default function GlassCard({
  children,
  className = '',
  glow = false,
  float = false,
  hoverTilt = true,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-2xl backdrop-blur-2xl
        bg-slate-900/65 border border-slate-700/60
        shadow-[0_12px_40px_rgba(0,0,0,0.5)]
        transition-all duration-500 ease-out group
        ${float ? 'animate-float' : ''}
        ${hoverTilt ? 'hover:-translate-y-2 hover:scale-[1.01] hover:border-sky-400/60 hover:shadow-[0_20px_50px_rgba(56,189,248,0.2)]' : ''}
        ${glow ? 'ring-1 ring-sky-400/40 shadow-[0_0_30px_rgba(56,189,248,0.3)]' : ''}
        ${className}
      `}
    >
      {/* Top Animated Gradient Light Line */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-sky-400 to-indigo-500 opacity-80 group-hover:opacity-100 transition-opacity" />

      {/* Ambient Gradient Corner Glow */}
      <div className="absolute -top-16 -right-16 w-36 h-36 bg-gradient-to-br from-sky-400/15 to-indigo-600/10 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

      {children}
    </div>
  );
}
