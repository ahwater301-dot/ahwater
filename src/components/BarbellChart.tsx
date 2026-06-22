import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Flame, Scale, ChevronRight, BarChart3, HelpCircle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export default function BarbellChart() {
  const [safeRatio, setSafeRatio] = useState<number>(60); // 60% safe, 40% risky default
  const riskyRatio = 100 - safeRatio;

  // Mock-simulated performance curves for 2026 economic scenarios based on ratio
  const generateSimulatedData = (safe: number) => {
    const data = [];
    const risky = 100 - safe;
    
    // safe assets yield average ~4.5% with 2% volatility
    // risky assets yield average ~15% with 18% volatility
    const expectedReturn = ((safe * 4.5) + (risky * 16.0)) / 100;
    const expectedVolatility = ((safe * 2.0) + (risky * 20.0)) / 100;

    for (let year = 0; year <= 5; year++) {
      // compound growth with standard geometric path
      const safeGrowth = Math.pow(1 + 0.045, year);
      const riskyGrowth = Math.pow(1 + 0.16, year);
      const totalGrowth = ((safe * safeGrowth) + (risky * riskyGrowth)) / 100;
      
      data.push({
        year: `${year}년차`,
        총자산배율: parseFloat((totalGrowth * 100).toFixed(1)),
        안전자산분: parseFloat(((safe * safeGrowth)).toFixed(1)),
        위험자산분: parseFloat(((risky * riskyGrowth)).toFixed(1)),
      });
    }
    return { data, expectedReturn, expectedVolatility };
  };

  const { data: chartData, expectedReturn, expectedVolatility } = generateSimulatedData(safeRatio);

  const safeAssets = [
    { name: '금 (Gold) & 은 (Silver)', desc: '지정학적 리스크 및 인플레이션 헷지', tag: '최고 선호' },
    { name: 'AA- 이상 회사채', desc: '국고채 대비 우량 금리 및 만기 원금 확정', tag: '안정 수익' },
    { name: '미국 리츠 (REITs)', desc: '연방준비제도 금리 하락 시 자본 차익 실현', tag: '월 인컴' },
  ];

  const riskyAssets = [
    { name: '에이전틱 AI & 로봇', desc: '일반 인공지능을 넘어서는 핵심 주도 섹터', tag: '고성장' },
    { name: '원전 & 우주항공', desc: '트럼프 2기 수혜 및 우호적 국가 공급망 혁신', tag: '정책 강자' },
    { name: '한·미 테크 주식', desc: '반도체 슈퍼사이클 및 하이테크 하드웨어 동조화', tag: '글로벌 동조' },
  ];

  const getStrategyLabel = (safe: number) => {
    if (safe >= 80) return '극도로 안정적인 극초단기 수비형 포트폴리오';
    if (safe >= 60) return '안정을 우선하되 트렌드 성장을 적극 도모하는 균형 수위 포트폴리오';
    if (safe >= 40) return '기술 혁신 성장과 고수익을 겨냥하는 최적 공격적 바벨 투자';
    return '시장의 변동성을 완전히 감내하며 고수익 주도 테마에 배팅하는 고위험 포트폴리오';
  };

  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md" id="barbell-chart-container">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            실시간 자산 배분 비중 시뮬레이터 (2026 스펙트럼)
          </span>
          <h3 className="text-xl font-bold mt-2 text-slate-100 font-sans">
            바벨 전략(Barbell Strategy) 핵심 매커니즘
          </h3>
        </div>
        <div className="flex gap-4 items-center">
          <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-lg text-xs font-mono">
            안전 자산: <span className="font-bold text-sm">{safeRatio}%</span>
          </div>
          <div className="bg-rose-500/10 text-rose-400 border border-rose-500/20 px-3 py-1.5 rounded-lg text-xs font-mono">
            위험 자산: <span className="font-bold text-sm">{riskyRatio}%</span>
          </div>
        </div>
      </div>

      {/* Barbell Visual SVG representation */}
      <div className="relative h-24 bg-slate-950/60 rounded-xl border border-slate-800/80 mb-6 flex items-center justify-between px-10 overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
        
        {/* Safe Weight Node */}
        <motion.div 
          className="flex flex-col items-center z-10"
          animate={{ scale: 0.8 + (safeRatio / 200), opacity: 0.7 + (safeRatio / 333) }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <ShieldCheck className="w-7 h-7 text-emerald-950" />
          </div>
          <span className="text-xs font-semibold text-emerald-300 mt-1">SAFE</span>
        </motion.div>

        {/* Dynamic Barbell Shaft with Balance Point Marker */}
        <div className="flex-1 h-3 bg-gradient-to-r from-emerald-500/80 via-slate-700 to-rose-500/80 mx-4 rounded-full relative">
          <motion.div 
            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-100 border-4 border-slate-900 shadow-md flex items-center justify-center cursor-ew-resize z-20"
            style={{ left: `${safeRatio}%`, transform: `translate(-50%, -50%)` }}
            animate={{ left: `${safeRatio}%` }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
          >
            <Scale className="w-3 h-3 text-slate-800" />
          </motion.div>
          {/* Active Balance Lines */}
          <div className="absolute inset-0 flex justify-between items-center px-4 pointer-events-none">
            <div className="h-1 bg-emerald-400 rounded" style={{ width: `${safeRatio}%` }} />
            <div className="h-1 bg-rose-400 rounded" style={{ width: `${riskyRatio}%` }} />
          </div>
        </div>

        {/* Risky Weight Node */}
        <motion.div 
          className="flex flex-col items-center z-10"
          animate={{ scale: 0.8 + (riskyRatio / 200), opacity: 0.7 + (riskyRatio / 333) }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-rose-600 to-orange-400 flex items-center justify-center shadow-lg shadow-rose-500/20">
            <Flame className="w-7 h-7 text-rose-950" />
          </div>
          <span className="text-xs font-semibold text-rose-300 mt-1">RISKY</span>
        </motion.div>
      </div>

      {/* Interactive Controls & Outputs */}
      <div className="mb-6">
        <label className="text-xs text-slate-400 font-mono flex justify-between items-center mb-2">
          <span>바벨 자산 비중 조정 슬라이더</span>
          <span>안전 비율 결정</span>
        </label>
        <input 
          type="range" 
          min="10" 
          max="90" 
          step="5"
          value={safeRatio}
          onChange={(e) => setSafeRatio(Number(e.target.value))}
          className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />
        <div className="mt-2 text-xs text-slate-400 bg-slate-950/40 p-3 rounded-lg border border-slate-800/50 flex gap-2 items-start leading-relaxed animate-fade-in">
          <span className="text-blue-400 mt-0.5 font-bold">●</span>
          <span>
            <strong className="text-slate-200">2026 포지셔닝 의견 :</strong> {getStrategyLabel(safeRatio)}
          </span>
        </div>
      </div>

      {/* Asset Content Cards Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Left Leg: Safe Assets */}
        <div className="bg-slate-950/45 p-5 rounded-xl border border-emerald-500/10">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-800">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h4 className="font-bold text-emerald-400 text-sm">안전 자산 배정 (Safe Segment)</h4>
          </div>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            미국 인플레이션 압력 및 우크라이나·미·중 관세 전쟁 등 변동성 국면에서 포트폴리오의 실질 하방 방어력을 확보하기 위한 핵심 보루 역할
          </p>
          <div className="space-y-3">
            {safeAssets.map((asset, idx) => (
              <div key={idx} className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80 flex justify-between items-center">
                <div>
                  <h5 className="text-xs font-bold text-slate-200">{asset.name}</h5>
                  <p className="text-[10px] text-slate-500 mt-0.5">{asset.desc}</p>
                </div>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {asset.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Leg: Risky Assets */}
        <div className="bg-slate-950/45 p-5 rounded-xl border border-rose-500/10">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-800">
            <Flame className="w-5 h-5 text-rose-400" />
            <h4 className="font-bold text-rose-400 text-sm">위험 자산 배정 (Risky Segment)</h4>
          </div>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            금리 인하피봇 국면과 에이전틱 AI, 국가 인공지능 전환기, 트럼프 2기 관세 재편 수혜 기업에 투자하여 적극적인 초과 고수익 탐색 기제
          </p>
          <div className="space-y-3">
            {riskyAssets.map((asset, idx) => (
              <div key={idx} className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80 flex justify-between items-center">
                <div>
                  <h5 className="text-xs font-bold text-slate-200">{asset.name}</h5>
                  <p className="text-[10px] text-slate-500 mt-0.5">{asset.desc}</p>
                </div>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  {asset.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projection Metric Dashboard & Chart */}
      <div className="bg-slate-950/30 border border-slate-800 p-5 rounded-xl">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
          <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
            <span className="text-[10px] text-slate-500 block uppercase font-mono">가중 평균 기대 수익률</span>
            <span className="text-xl font-bold text-slate-200 font-mono">{expectedReturn.toFixed(2)}%</span>
            <span className="text-[9px] text-emerald-400 flex items-center mt-0.5 font-mono">2026 연환산 추정</span>
          </div>
          <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
            <span className="text-[10px] text-slate-500 block uppercase font-mono">포트폴리오 변동성</span>
            <span className="text-xl font-bold text-slate-200 font-mono">{expectedVolatility.toFixed(2)}%</span>
            <span className="text-[9px] text-slate-400 flex items-center mt-0.5">최저 {safeRatio * 0.02}% 최대 {riskyRatio * 0.2}% 범위</span>
          </div>
          <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
            <span className="text-[10px] text-slate-500 block uppercase font-mono">실질 헷징 방어 계수</span>
            <span className="text-xl font-bold text-slate-200 font-mono">{(safeRatio / 10).toFixed(1)} / 10</span>
            <span className="text-[9px] text-emerald-400 flex items-center mt-0.5">안전 자금 안전장치 등급</span>
          </div>
          <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
            <span className="text-[10px] text-slate-500 block uppercase font-mono">K자 자산 포지셔닝</span>
            <span className="text-md font-bold text-slate-200 truncate mt-1 block">
              {safeRatio > 50 ? '안정형 거치' : '상승주도 복합'}
            </span>
            <span className="text-[9px] text-slate-400 flex items-center mt-0.5">반도체 & 글로벌 동조화</span>
          </div>
        </div>

        {/* Compound Growth Area Chart */}
        <div>
          <span className="text-[11px] font-mono text-slate-400 mb-2 block">
            바벨 비중 분할에 따른 5개년 누적 자산 성장 궤적 시뮬레이션
          </span>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSafe" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorRisky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                  labelStyle={{ color: '#94a3b8', fontWeight: 'bold', fontSize: 11 }}
                  itemStyle={{ fontSize: 12, padding: '2px 0' }}
                />
                <Area type="monotone" dataKey="안전자산분" name="안전자산 부문" stroke="#10b981" fillOpacity={1} fill="url(#colorSafe)" strokeWidth={2} />
                <Area type="monotone" dataKey="위험자산분" name="위험자산 부문" stroke="#ef4444" fillOpacity={1} fill="url(#colorRisky)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
