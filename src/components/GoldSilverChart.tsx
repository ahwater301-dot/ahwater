import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, Cell, XAxis, YAxis, Tooltip, Legend, PieChart, Pie } from 'recharts';
import { Coins, AlertTriangle, Flame, ShieldAlert, Award, PiggyBank } from 'lucide-react';

export default function GoldSilverChart() {
  const [selectedRule, setSelectedRule] = useState<'essential' | 'discretionary' | 'savings'>('savings');

  const preciousMetalsData = [
    { name: '금 (Gold)', 상승률: 56, color: '#f59e0b', desc: '역사적인 인하 안정 자산 랠리' },
    { name: '은 (Silver)', 상승률: 73, color: '#94a3b8', desc: '친환경 소재 산업 수요 결합 돌파' },
  ];

  const budgetRuleData = [
    { name: '필수 지출 (Essential)', value: 50, color: '#64748b', id: 'essential', desc: '고정 생활비, 주거비, 세금 및 보험료 차감' },
    { name: '여유 자금 (Discretionary)', value: 30, color: '#3b82f6', id: 'discretionary', desc: '예비 지연 대비 비상 예치금, 문화 및 레저비' },
    { name: '저축 및 투자 (Savings)', value: 20, color: '#10b981', id: 'savings', desc: '바벨 자산 포트폴리오 적립 및 복리 자본 형성' },
  ];

  const ruleDetails = {
    essential: {
      title: '필수 지출 (Essential Expense) - 50%',
      p1: '소득의 절반 이내에서 상시 생활 유지를 위한 최소 고정급을 제어하는 원칙입니다.',
      p2: '만일 이 비중이 55%를 돌파할 경우, 임대료 및 대출 상환 비용 등 고정 부채 압력을 재검토해야 합니다.',
    },
    discretionary: {
      title: '여유 자금 (Discretionary Cash) - 30%',
      p1: '심리적 삶의 질 및 갑작스러운 유동성 수요에 대응하는 버퍼 예산 슬라이스입니다.',
      p2: '최소 3~6개월 생활비 규격의 예비 금리를 CMA 또는 단기 MMF로 우선 분할 보유할 것을 강력 권장합니다.',
    },
    savings: {
      title: '투자 및 저축 (Savings & Investment) - 20%',
      p1: '미래 원금을 형성하고 인컴 복리 회로를 구축하기 위해 "선저축 후지출"을 실행하는 핵심 재원입니다.',
      p2: '2026 세법 혜택이 장착된 국민성장펀드 및 격주 covered call ETF 포트폴리오의 실질 소스가 투입됩니다.',
    },
  };

  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md" id="gold-silver-chart-container">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
            대체 안전자산 및 건전 재무 가이드라인
          </span>
          <h3 className="text-xl font-bold mt-2 text-slate-100 font-sans">
            귀금속 랠리 검증과 총수입 배분 프레임워크
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Recharts Precious Metals Performance Bar Chart */}
        <div className="lg:col-span-6 bg-slate-950/45 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 pb-1.5 border-b border-slate-800">
              <Coins className="w-5 h-5 text-amber-400" />
              <h4 className="font-bold text-slate-200 text-sm">2026 귀금속 자산 상승률 비교 (전년비)</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              금리가 대세 하강하고 실질 인플레이션 불안감이 공존할 때 은(Silver)은 고유의 금속 특성에 우수한 친환경 인프라 산업용 수요가 연동되어 전통 <b>안전자산 금(Gold) 대비 대형 초가 성과</b>를 기록했습니다.
            </p>
          </div>

          <div className="h-44 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={preciousMetalsData} layout="vertical" margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <XAxis type="number" unit="%" tick={{ fill: '#64748b', fontSize: 10 }} />
                <YAxis dataKey="name" type="category" tick={{ fill: '#e2e8f0', fontSize: 11 }} width={80} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                  itemStyle={{ fontSize: 12 }}
                />
                <Bar dataKey="상승률" fill="#f59e0b" radius={[0, 4, 4, 0]}>
                  {preciousMetalsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800 text-[10px] text-slate-400">
            <span className="font-bold text-slate-200 block mb-0.5">골드만삭스 정량 분석 :</span>
            은은 산업용 소재(친환경 태양광 인프라, 초자율 전기차 소자 등) 수요 비중이 50% 이상으로, 귀금속 가치와 상용 경기 상승 변동성을 동시에 내포해 금보다 파동이 높게 형성됩니다.
          </div>
        </div>

        {/* Right Column: 50 / 30 / 20 Budget Ratio & Selector */}
        <div className="lg:col-span-6 bg-slate-950/45 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 pb-1.5 border-b border-slate-800">
              <PiggyBank className="w-5 h-5 text-emerald-400" />
              <h4 className="font-bold text-slate-200 text-sm">소득 관리 분배의 5·3·2 프레임워크</h4>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              안전한 한도 내에서 투자 가치를 누적하기 전에 월 인컴의 체계적 저수 처리가 고정 설계되어야 위기 상황에서 강제 해지를 비낄 수 있습니다.
            </p>
          </div>

          {/* Budget distribution visual blocks */}
          <div className="space-y-3 my-2">
            {budgetRuleData.map((rule) => (
              <button
                key={rule.id}
                onClick={() => setSelectedRule(rule.id as any)}
                className={`w-full p-3 rounded-xl border transition-all text-left block ${selectedRule === rule.id ? 'bg-slate-900/90 border-slate-500 shadow-lg' : 'bg-slate-900/35 border-slate-800/60 hover:border-slate-700'}`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-slate-200">{rule.name}</span>
                  <span className="text-xs font-mono font-bold" style={{ color: rule.color }}>{rule.value}%</span>
                </div>
                {/* Simulated bar */}
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${rule.value}%`, backgroundColor: rule.color }} />
                </div>
              </button>
            ))}
          </div>

          {/* Dynamic details explaining selected budget rule */}
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <h5 className="text-xs font-bold text-slate-200 mb-1.5">
              {ruleDetails[selectedRule].title}
            </h5>
            <p className="text-[11px] text-slate-400 leading-relaxed mb-1.5">
              {ruleDetails[selectedRule].p1}
            </p>
            <p className="text-[10px] text-slate-500 italic">
              ↳ {ruleDetails[selectedRule].p2}
            </p>
          </div>
        </div>

      </div>

      {/* Debt Guidelines and emergency checks footer */}
      <div className="mt-6 bg-slate-950/20 border border-slate-800 p-4 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-start gap-2.5">
          <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-bold text-slate-200 block">원리금 분할 상환 대비 소득 비율 통제</span>
            <span className="text-slate-400 block mt-0.5 leading-relaxed">
              가계 소득 대비 총 대출 이자 및 상환 누적액은 <b>30% 미만</b>으로 굳건히 결속해야 합니다. 고금리 신용 대출이나 단기 카드 대출은 인컴 포트폴리오를 구성하기 전 조기에 우선 소멸시키는 것이 절실합니다.
            </span>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Award className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-bold text-slate-200 block">최소 3~6개월 생활비 단절 예치금 격리</span>
            <span className="text-slate-400 block mt-0.5 leading-relaxed">
              긴박한 원리금 납입 충돌에 직면하더라도 투자 중인 장기국민성장펀드 등을 손실 청산하지 않도록, 세후 3개월차 분량의 긴급 생활예산을 CMA 혹은 고금리 파킹 예금으로 사전 잠금해 두어야 장기 복리 효과를 거머쥘 수 있습니다.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
