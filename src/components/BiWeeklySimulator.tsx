import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, DollarSign, Wallet, RefreshCw, AlertTriangle, ArrowRight, HelpCircle } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function BiWeeklySimulator() {
  const [capital, setCapital] = useState<number>(30000000); // Default 30M won investment capital
  const [tigerYield, setTigerYield] = useState<number>(1.2); // 1.2% monthly target distribution rate (Tiger 배당커버드콜)
  const [semiYield, setSemiYield] = useState<number>(1.5); // 1.5% monthly target distribution rate (Tiger 반도체TOP10커버드콜)

  // Calcs
  const halfCapital = capital / 2;
  const payout15th = halfCapital * (semiYield / 100);
  const payout30th = halfCapital * (tigerYield / 100);
  const totalMonthlyPayout = payout15th + payout30th;
  const annualPayout = totalMonthlyPayout * 12;

  const data = [
    { name: '1주차', '한달에 한번 지급': 0, '격주 분사 분배': 0 },
    { name: '2주차 (15일)', '한달에 한번 지급': 0, '격주 분사 분배': payout15th },
    { name: '3주차', '한달에 한번 지급': 0, '격주 분사 분배': 0 },
    { name: '4주차 (말일)', '한달에 한번 지급': totalMonthlyPayout, '격주 분사 분배': payout30th },
  ];

  const formatWon = (num: number) => {
    if (num >= 100000000) {
      return `${(num / 100000000).toFixed(1)}억원`;
    }
    if (num >= 10000) {
      return `${(num / 10000).toLocaleString('ko-KR', { maximumFractionDigits: 0 })}만원`;
    }
    return `${num.toLocaleString('ko-KR')}원`;
  };

  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md animate-fade-in" id="biweekly-simulator-container">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
            격주간 현금흐름(Inflow) 비축 전술
          </span>
          <h3 className="text-xl font-bold mt-2 text-slate-100 font-sans">
            월 2회 시차 분할 커버드콜 배당 시뮬레이션
          </h3>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-500 block font-mono">총 보유 포트폴리오 자본</span>
          <span className="text-lg font-bold text-slate-200 font-mono">{formatWon(capital)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Capital and Payout Rates Inputs */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/80">
            <label className="text-xs text-slate-400 block mb-2 font-medium">
              투자 총원금 설정
            </label>
            <input 
              type="range" 
              min="5000000" 
              max="200000000" 
              step="5000000"
              value={capital}
              onChange={(e) => setCapital(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-[11px] text-slate-500 mt-2 font-mono">
              <span>500만원</span>
              <span className="text-purple-400 font-bold">{formatWon(capital)}</span>
              <span>2억원</span>
            </div>
          </div>

          <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/80 space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-slate-300 font-medium">15일 배당률 (반도체)</span>
                <span className="text-xs font-mono font-bold text-amber-400">{semiYield}%</span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="3.0" 
                step="0.1"
                value={semiYield}
                onChange={(e) => setSemiYield(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-slate-300 font-medium">말일 배당률 (배당형)</span>
                <span className="text-xs font-mono font-bold text-teal-400">{tigerYield}%</span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="3.0" 
                step="0.1"
                value={tigerYield}
                onChange={(e) => setTigerYield(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
              />
            </div>
          </div>

          <div className="bg-purple-500/5 p-4 rounded-xl border border-purple-500/10">
            <span className="text-[10px] text-purple-400 uppercase block font-mono font-bold tracking-wider mb-1">
              시차 분배 구조 이치
            </span>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              분배 주기가 각기 다른 고배당 커버드콜 상품을 50:50 조합하여 가용 유동성 주기 폭을 좁히고 복리 재투자의 빈도를 획기적으로 가속화하는 핵심 전술적 기동입니다.
            </p>
          </div>
        </div>

        {/* Middle Column: Interactive Pacing & Calendar Visual */}
        <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
          
          {/* Calendar simulation banner */}
          <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/60 grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Mid Payout Card */}
            <div className="bg-slate-900/60 p-3.5 rounded-lg border border-amber-500/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-full filter blur-xl" />
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] text-slate-500 font-mono">매월 15일 입금</span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
              </div>
              <span className="text-md font-bold text-amber-400 font-mono block">
                {formatWon(payout15th)}
              </span>
              <span className="text-[9px] text-slate-500 block truncate mt-1">
                TIGER 반도체TOP10커버드콜
              </span>
            </div>

            {/* Gap Arrow */}
            <div className="hidden sm:flex items-center justify-center p-2.5 bg-slate-900/30 rounded-lg border border-dashed border-slate-800 text-center flex-col">
              <span className="text-[9px] text-slate-500 font-mono uppercase">현금 순환 주기 단축</span>
              <div className="flex items-center gap-1.5 text-purple-400 font-bold font-mono text-xs my-1">
                <span>15일 정기 격차</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <span className="text-[8px] text-emerald-400">재투자 선순환 가속화</span>
            </div>

            {/* End Payout Card */}
            <div className="bg-slate-900/60 p-3.5 rounded-lg border border-teal-500/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-teal-500/5 rounded-full filter blur-xl" />
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] text-slate-500 font-mono">매월 말일 입금</span>
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping" />
              </div>
              <span className="text-md font-bold text-teal-400 font-mono block">
                {formatWon(payout30th)}
              </span>
              <span className="text-[9px] text-slate-500 block truncate mt-1">
                TIGER 배당커버드콜액티브
              </span>
            </div>

          </div>

          {/* Monthly visual timeline */}
          <div className="bg-slate-950/20 border border-slate-800 rounded-xl p-4">
            <span className="text-xs text-slate-400 mb-3 block font-medium">현금 급수 타임라인 (한 달 주기 비교)</span>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Traditional (End of month only) */}
              <div className="md:col-span-4 bg-slate-950/40 p-3.5 rounded-lg border border-slate-800 text-xs">
                <span className="text-slate-500 text-[10px] block font-mono">일반 고전형 (말일 1회)</span>
                <div className="flex justify-between items-end mt-2">
                  <div>
                    <span className="text-slate-400 block text-[9.5px]">누적 수령액</span>
                    <span className="text-slate-300 font-bold font-mono text-xs">{formatWon(totalMonthlyPayout)}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded font-mono">Monthly</span>
                </div>
              </div>

              {/* Dynamic Grid Diagram */}
              <div className="md:col-span-8 h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data} margin={{ top: 10, right: 5, left: -20, bottom: -5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 10 }} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                      labelStyle={{ color: '#cb3cfd', fontWeight: 'bold', fontSize: 10 }}
                    />
                    <Bar dataKey="격주 분사 분배" name="격주 분할 배당 (매격주)" fill="#b55fe6" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="한달에 한번 지급" name="일반 월말 배당 (월1회)" fill="#475569" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Risks & Precautions box */}
          <div className="text-[10px] text-slate-500 bg-red-400/5 p-3 rounded-xl border border-red-500/10 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <div>
              <b className="text-slate-300">원금 깎임(손실) 리스크 주의 :</b>
              <span className="block mt-0.5 leading-relaxed">
                기초 자산의 주가가 콜옵션 행사가격을 급격히 돌파하여 폭등하게 될 경우 상방 수익률이 제한되어 분배 이득 대비 순자산가치(NAV)가 실질 감소할 수 있습니다. 피상적인 연 고배당률 표시 수치에 눈멀기보다 순자산가치의 안전성을 총수익률 관점에서 입체 평가한 후 결정해야 합니다.
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
