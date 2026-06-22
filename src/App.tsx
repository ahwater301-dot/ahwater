import React from 'react';
import SlideDeck from './components/SlideDeck';
import { Presentation, TrendingUp, Cpu, Award } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] flex flex-col justify-between selection:bg-[#c5a059]/30 selection:text-[#dfba74]">
      
      {/* Premium Top Navigation Header */}
      <header className="border-b border-white/10 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#c5a059] flex items-center justify-center font-serif text-black font-bold text-xl select-none rounded-sm shadow-md shadow-[#c5a059]/10">
              26
            </div>
            <div>
              <span className="text-[10px] uppercase font-serif tracking-[0.25em] text-[#c5a059] block">
                The Pivot Era: Macro Strategy
              </span>
              <h1 className="text-xs sm:text-sm font-semibold text-white font-sans tracking-tight">
                2026 거시경제 전략 및 고수익 자산배전
              </h1>
            </div>
          </div>

          {/* Clean branding block escaping AI slop metrics */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs text-white/70 bg-white/5 px-3.5 py-1.5 rounded-sm border border-white/10">
              <Cpu className="w-3.5 h-3.5 text-[#c5a059]" />
              <span className="font-mono text-[11px] tracking-wide">에이전틱 AI & 매크로 피봇 융합</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-white/70 bg-white/5 px-3.5 py-1.5 rounded-sm border border-white/10">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span className="font-sans text-[11px] tracking-wide">절세형 인컴 가치 선제 배정</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Slide Player Arena */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <SlideDeck />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-white/[0.02] py-4 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-white/40 tracking-wider font-mono">
          <span>
            CONFIDENTIAL: 2026 MACRO STRATEGY EXECUTION PLAN. PREPARED FOR EXECUTIVE PRESENTERS.
          </span>
          <span className="flex items-center gap-2">
            <TrendingUp className="w-3 h-3 text-[#c5a059]" />
            BARBELL & TAX-SAVING MULTI-ASSET PROTOCOL
          </span>
        </div>
      </footer>

    </div>
  );
}

