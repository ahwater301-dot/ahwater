import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, Award, Building2, CheckCircle, RefreshCw, Smartphone, TrendingUp, HelpCircle } from 'lucide-react';

export default function ReitsDiagnostics() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const cashTrapSteps = [
    {
      title: '1단계: 해외 상업용 부동산 가치 하락',
      desc: '금리 스트레스 여파로 리츠가 보유한 브뤼셀 파이낸스 타워 자체의 내부 평정 가치가 하락함.',
      alert: '임대료 공실률은 0%에 가까워 자산 자체는 매우 견고한 우량 상태였음.'
    },
    {
      title: '2단계: 현지 대주단 LTV 규정 위반 판정',
      desc: '가치 감소가 대출 조건 약정(LTV) 수위를 침범하자 해외 금융 대주단이 이를 사유로 위험 대응 착수.',
      alert: '위험 대응의 일환으로 한국 송금을 통제하는 캐시트랩(Cash Trap) 제동 장치가 발령됨.'
    },
    {
      title: '3단계: 내부 현금 수송 원천 동결 (Cash Trap)',
      desc: '유럽 거점 현지 임대료 수익은 국내로 송금되지 못하고 현지 대주단 계좌에 강제 유보·동결됨.',
      alert: '국내 리츠 모기업에 분배 배당 가용 자금이 0원으로 동결당하게 됨.'
    },
    {
      title: '4단계: 단기 채무 불이행 및 법정관리 신청',
      desc: '리츠 법규에 따라 90% 이상을 주주에게 상시 배부해 두었던 터라 내부 예비금이 단 400억 원 전무했음.',
      alert: '일시적 Refinancing 차한 실패와 함께 우량 자산을 쥐고도 흑자 부도식 회생 철차를 밟게 됨.'
    }
  ];

  const taxChanges = [
    {
      title: 'ETF·공모리츠 세혜택 한계',
      desc: '고배당 주주 대상 배당 분리과세(2천만 원 초과분 선택 적용)의 경우 ETF나 리츠 간접 투자는 배제됨. 따라서 절세를 위해 반드시 중개형 ISA 또는 연금 저축 계좌로 직접 장치를 옮겨 운용하는 전략적 전환 필요.',
      badge: '중요 포지션'
    },
    {
      title: '부부 주식증여 양도세 우회 차단',
      desc: '증여 직후 매각하여 해외 주식 양도소득세(22%)를 스텝업 방식으로 즉각 탈세를 추진하던 기법이 봉쇄됨. 이제는 증여 발생 후 최소 1년이 흐른 시점 이후 매매하여야만 양도 기준에서 온전히 회피 가능.',
      badge: '세법 수정'
    },
    {
      title: '가상자산 소득 과세 유예 추가',
      desc: '비트코인과 이더리움 등 가상 자산 양도 차익 22% 과세 집행 일정이 2027년 연말까지 최종 2년 추가 순연 수혜. 가상자산 등 대체 대안 영역에서의 단기 자산 회전율 폭이 소폭 유리해짐.',
      badge: '2년 유예'
    },
    {
      title: '민생·부부 지원 세제 탑재',
      desc: '결혼 신고 해 1인당 50만 원(부부 합산 최대 100만 원)의 혼인 직접 세액 공제 신설. 아울러 다자녀 가구 확대 연동에 따라 자녀세액공제(1명 25만 원, 2명 55만 원) 혜택이 상향 가동 작동.',
      badge: '가계 활성'
    }
  ];

  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md" id="reits-diagnostics-container">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
            투자기구 리스크 예비 분석
          </span>
          <h3 className="text-xl font-bold mt-2 text-slate-100 font-sans">
            제이알글로벌리츠 흑자부도 교훈과 개편 금융 세법 개관
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Interactive Cascade Chart */}
        <div className="lg:col-span-6 bg-slate-950/45 p-5 rounded-xl border border-rose-500/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-800">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              <h4 className="font-bold text-rose-400 text-sm">제이알글로벌리츠 Cash Trap 사태 다이어그램</h4>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              벨기에 브뤼셀 중심 오피스를 보유하며 연평균 7%대 배당금을 약속한 우량 리츠가 법정관리에 진입한 흐름의 계단을 직접 추적해 보십시오.
            </p>

            <div className="flex bg-slate-900/80 p-1 rounded-lg border border-slate-800/80 space-x-1 mb-4">
              {cashTrapSteps.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`flex-1 py-1.5 text-xs font-mono font-bold rounded-md transition-all ${activeStep === idx ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  Step {idx + 1}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="bg-slate-900 p-4 rounded-xl border border-slate-800/80 min-h-36 flex flex-col justify-between"
              >
                <div>
                  <h5 className="text-xs font-bold text-slate-200">{cashTrapSteps[activeStep].title}</h5>
                  <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                    {cashTrapSteps[activeStep].desc}
                  </p>
                </div>
                <div className="mt-3 text-[10px] text-yellow-500/95 bg-yellow-500/5 p-2 rounded border border-yellow-500/10">
                  ⚠️ {cashTrapSteps[activeStep].alert}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="bg-slate-900/40 p-3 rounded-lg border border-slate-800 text-[10px] text-slate-400 mt-4 leading-relaxed">
            <span className="font-bold text-slate-200 block mb-1">인컴 간접부동산 핵심 교사:</span>
            리츠는 배당배분율(90%) 요건으로 인해 이익 예비 보유금이 거의 고갈되어 리차이낸싱 고립 발생 시 단기 유동성이 순식간에 메마릅니다. 반드시 편입 담보 자산의 LTV 트리거 한계를 사전에 따져야 합니다.
          </div>
        </div>

        {/* Right 2026 Tax Rules Checklist */}
        <div className="lg:col-span-6 bg-slate-950/45 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-800">
              <Award className="w-5 h-5 text-amber-400" />
              <h4 className="font-bold text-amber-400 text-sm">2026 세법 개편과 리스크 우회 가이드</h4>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              새로운 금융 및 소득 규제는 배당 인컴의 실수령 기준을 완벽하게 재정의합니다. 주요 요소를 확인하시고 세부 전략을 수립하십시오.
            </p>

            <div className="space-y-3.5">
              {taxChanges.map((tax, idx) => (
                <div key={idx} className="bg-slate-900/50 p-3 rounded-lg border border-slate-800 flex items-start gap-2.5">
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0 mt-0.5">
                    {tax.badge}
                  </span>
                  <div>
                    <h5 className="text-[11px] font-bold text-slate-200">{tax.title}</h5>
                    <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{tax.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
