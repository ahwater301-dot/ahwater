import React, { useState } from 'react';
import { Percent, Wallet, Sparkles, AlertCircle, TrendingUp, CheckCircle, Calculator } from 'lucide-react';

export default function TaxSavingsCalculator() {
  const [income, setIncome] = useState<number>(45000000); // Annual income default 45,000,000 Won
  const [investAmount, setInvestAmount] = useState<number>(15000000); // Invest capital default 15,000,000 Won
  const [age, setAge] = useState<number>(28); // Youth check

  // Progressive Income Tax Rates in Korea (Rough reference for 2026 calculations)
  // Under 14M: 6%
  // 14M - 50M: 15%
  // 50M - 88M: 24%
  // 88M - 150M: 35%
  const getTaxRate = (inc: number) => {
    if (inc <= 14000000) return 0.06;
    if (inc <= 50000000) return 0.15;
    if (inc <= 88000000) return 0.24;
    return 0.35;
  };

  const taxRate = getTaxRate(income);

  // 1. 국민참여형 국민성장펀드 Calculations
  // Deduction tier:
  // - 30M won or less of investment: 40% 공제
  // - 30M - 50M won of investment: 20% 공제
  // - 50M - 70M won of investment: 10% 공제
  // Cap: "최대 1,800만 원 소득공제 적용"
  const getNationalGrowthDeduction = (inv: number) => {
    let deduction = 0;
    if (inv <= 30000000) {
      deduction = inv * 0.40;
    } else if (inv <= 50000000) {
      deduction = (30000000 * 0.40) + ((inv - 30000000) * 0.20);
    } else {
      deduction = (30000000 * 0.40) + (20000000 * 0.20) + (Math.min(inv - 50000000, 20000000) * 0.10);
    }
    return Math.min(deduction, 18000000); // 18M cap
  };

  const nationalDeduction = getNationalGrowthDeduction(investAmount);
  const nationalRebate = nationalDeduction * taxRate;

  // Dividend Taxation comparison
  // Normal rate: 15.4% (or higher if aggregate)
  // Low rate: 9% separate (9.9% including local)
  // Assume a 6% annual dividend yield
  const estimatedDividends = investAmount * 0.06;
  const normalDividendTax = estimatedDividends * 0.154;
  const lowDividendTax = estimatedDividends * 0.099;
  const separateTaxSaving = Math.max(0, normalDividendTax - lowDividendTax) * 5; // Over 5 years

  // 2. 코스닥벤처펀드 Calculations
  // 10% deduction up to 2,000,000 won (investment cap 20M)
  const privateCosdaqInvest = Math.min(investAmount, 20000000);
  const cosdaqDeduction = privateCosdaqInvest * 0.10;
  const cosdaqRebate = cosdaqDeduction * taxRate;

  // 3. 생산적 금융 ISA Calculations
  const isYouth = age >= 19 && age <= 34 && income <= 75000000;
  const isaType = isYouth ? '청년형 생산적 금융 ISA' : '일반 국민성장 ISA';
  const isaLimit = isYouth ? '소득공제 추가 제공 + 무제한 비과세 수준' : '획기적으로 늘어난 비과세 한도';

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
    <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md" id="tax-savings-calc-container">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <span className="text-xs font-mono text-emerald-400 block">POLICY-MATCHING CALCULATOR</span>
          <h3 className="text-lg font-bold text-slate-100">2026 세법 연계 정책성 금융 상품 시뮬레이터</h3>
        </div>
      </div>

      {/* Input controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/60">
          <label className="text-xs text-slate-400 block mb-1.5 font-medium flex justify-between">
            <span>나의 연간 소득계산</span>
            <span className="text-emerald-400 font-mono">과세 표준율 적용</span>
          </label>
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg px-3 py-2">
            <span className="text-xs text-slate-500 mr-2">₩</span>
            <input 
              type="number"
              value={income}
              onChange={(e) => setIncome(Math.max(0, parseInt(e.target.value) || 0))}
              className="bg-transparent text-sm text-slate-200 outline-none w-full font-mono font-bold"
              step="5000000"
            />
          </div>
          <p className="text-[10px] text-slate-500 mt-1.5 font-mono">
            추정 한계소득세율: <span className="text-emerald-400 font-bold">{(taxRate * 100).toFixed(0)}%</span> (주민세 미포함)
          </p>
        </div>

        <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/60">
          <label className="text-xs text-slate-400 block mb-1.5 font-medium flex justify-between">
            <span>목표 투자 금액 설정</span>
            <span className="text-blue-400">납입 규모</span>
          </label>
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg px-3 py-2">
            <span className="text-xs text-slate-500 mr-2">₩</span>
            <input 
              type="number"
              value={investAmount}
              onChange={(e) => setInvestAmount(Math.max(0, parseInt(e.target.value) || 0))}
              className="bg-transparent text-sm text-slate-200 outline-none w-full font-mono font-bold"
              step="1000000"
            />
          </div>
          <p className="text-[10px] text-slate-400 mt-1.5">
            한도 환산: <span className="font-bold text-slate-200">{formatWon(investAmount)}</span>
          </p>
        </div>

        <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/60">
          <label className="text-xs text-slate-400 block mb-1.5 font-medium flex justify-between">
            <span>만 나이 (ISA 유형 분석)</span>
            <span className="text-orange-400">청년 우대 한도</span>
          </label>
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg px-3 py-2">
            <input 
              type="number"
              value={age}
              onChange={(e) => setAge(Math.max(0, parseInt(e.target.value) || 0))}
              className="bg-transparent text-sm text-slate-200 outline-none w-full font-mono font-bold"
            />
            <span className="text-xs text-slate-500 ml-2">세</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1.5">
            청년 혜택 대상: <span className={`${isYouth ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}>{isYouth ? '적용 대상' : '일반 국민대상'}</span>
          </p>
        </div>
      </div>

      {/* Main Analysis Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left block - National Growth Fund */}
        <div className="lg:col-span-8 bg-slate-950/50 p-5 rounded-2xl border border-emerald-500/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <h4 className="font-bold text-slate-200 text-sm">국민참여형 국민성장펀드 (사모재간접형 공모)</h4>
              </div>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono border border-emerald-500/20">
                원금 17.5%~20.8% 후순위 보호
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-5 leading-relaxed">
              국가 첨단 전략산업의 성장을 도모하기 위해 설계된 정책 매칭형 펀드. 정부와 정책 기관이 대량의 <b>후순위 출자(17.5%~20.8%)</b>를 감당하여 손실을 책임집니다.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block font-mono">예상 소득공제 금액</span>
                <span className="text-xl font-bold text-emerald-400 font-mono mt-0.5 block">{formatWon(nationalDeduction)}</span>
                <span className="text-[9px] text-slate-400 mt-1 block">
                  {investAmount <= 30000000 ? '40% 전액 반영' : investAmount <= 50000000 ? '3천만 원 초과분 20% 반영' : '5천만 원 초과분 10% 반영'}
                </span>
              </div>

              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block font-mono">직접 세액 연말정산 환급액 (추정)</span>
                <span className="text-xl font-bold text-blue-400 font-mono mt-0.5 block">{formatWon(nationalRebate)}</span>
                <span className="text-[9px] text-slate-400 mt-1 block">
                  과표세율 {(taxRate * 100).toFixed(0)}% 기준 세액 환급
                </span>
              </div>
            </div>

            <div className="bg-slate-900/40 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-2">
              <div className="flex justify-between">
                <span>5년간 펀드 배당소득 분리과세 우대:</span>
                <span className="text-slate-200 font-bold">9% (지방세 포함 9.9%)</span>
              </div>
              <div className="flex justify-between">
                <span>일반 계좌 대비 분리과세 절세 추정치 (5년 누적):</span>
                <span className="text-emerald-400 font-mono font-bold">+{formatWon(separateTaxSaving)}</span>
              </div>
            </div>
          </div>

          <div className="mt-5 text-[10px] text-slate-500 bg-slate-900/30 p-2.5 rounded border border-slate-800/40 flex items-start gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
            <span>
              <b>의무 요건 :</b> 5년 만기 환매금지형 구조입니다. 3년 내 보유 해제 혹은 양도 시 조세감면 세액 전액이 추징되며, 직전 3개년 금융소득종합과세자는 자입 할 수 없습니다.
            </span>
          </div>
        </div>

        {/* Right block - Kosdaq Venture & ISA */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Kosdaq Venture Fund Card */}
          <div className="bg-slate-950/50 p-4.5 rounded-2xl border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-slate-200 text-xs">코스닥벤처펀드 (우회 세제)</h4>
              <span className="text-[10px] text-blue-400 font-mono">연 최대 200만 원 공제</span>
            </div>
            
            <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
              IPO 공모주 우선 배정 비율이 <b>30%</b>로 대폭 상향된 핵심 펀드.
            </p>

            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 mb-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-slate-500 font-mono">공제 인정 투자액:</span>
                <span className="text-xs font-mono text-slate-200">{formatWon(privateCosdaqInvest)}</span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-[10px] text-slate-500 font-mono">연말정산 환급 예상액:</span>
                <span className="text-sm font-mono font-bold text-emerald-400">+{formatWon(cosdaqRebate)}</span>
              </div>
            </div>
            
            <span className="text-[9px] text-slate-500 block">
              * 투자금의 10% 소득공제 (최대 2,000만 원 납입 한도 기준)
            </span>
          </div>

          {/* Productive ISA Card */}
          <div className="bg-slate-950/50 p-4.5 rounded-2xl border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-slate-200 text-xs">생산적 금융 ISA (신규 정책 기구)</h4>
              <span className="text-[10px] text-orange-400 font-mono">신규 제도 안착</span>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
              기존 일반 ISA와 달리 국내 주식, 국민성장펀드, BDC에 편입 제한을 두는 대신 혜택 증폭.
            </p>

            <div className="space-y-2 bg-slate-900 p-3 rounded-xl border border-slate-800">
              <div>
                <span className="text-[9px] text-slate-500 block">나의 타겟 계좌 등급</span>
                <span className="text-xs font-bold text-orange-400 font-sans">{isaType}</span>
              </div>
              <div>
                <span className="text-[9px] text-slate-500 block">주요 특혜 요건</span>
                <span className="text-[10px] text-slate-300 font-medium">{isaLimit}</span>
              </div>
            </div>

            <span className="text-[9px] text-slate-500 block mt-2">
              * 비과세 한도 초과 배당 배수 저율 과세(9.9% 분리과세 분할)
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
