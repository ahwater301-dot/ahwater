import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Building, Home, ShieldAlert, BadgeInfo, DollarSign, Leaf, Zap, Trees } from 'lucide-react';

export default function RealEstateViewer() {
  const [activeTab, setActiveTab] = useState<'seoul' | 'niche'>('seoul');

  const seoulMetrics = [
    { label: '규제 강도', value: '임계 돌파 (스트레스 DSR 3단계)', status: 'high' },
    { label: '희소 가치', value: '공급 정체 누적으로 희소성 전방위 고착', status: 'high' },
    { label: '세법 부담', value: '다주택 취득/종부세 전방위 통제', status: 'medium' },
    { label: '투자 이념', value: '자산 안전 피난처로서 "똘똘한 한 채" 결성', status: 'accent' },
  ];

  const nicheMetrics = [
    { label: '취득 가벼움', value: '주택수 제외 가능 영역 (절세 및 농지 전용)', status: 'safe' },
    { label: '소수 세컨드하우스', value: '멀티 해비테이션(Multi-habitation) 연계', status: 'safe' },
    { label: '지원을 받는 기구', value: '농촌 체류형 쉼터 도입 & 모빌 주택', status: 'safe' },
    { label: '투자 이념', value: '안정형 여가 편익 분산 + 소자본 한도 최적화', status: 'accent' },
  ];

  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md" id="real-estate-viewer-container">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            2026 주거 패러다임 분화 분석
          </span>
          <h3 className="text-xl font-bold mt-2 text-slate-100 font-sans">
            서울 양극화 부동산 vs 대안 틈새 주거 비화
          </h3>
        </div>
        
        {/* Toggle tabs */}
        <div className="flex bg-slate-950/80 p-1.5 rounded-xl border border-slate-800 self-start">
          <button 
            onClick={() => setActiveTab('seoul')}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 flex items-center gap-2 ${activeTab === 'seoul' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/10' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <Building className="w-3.5 h-3.5" />
            서울 똘똘한 한채
          </button>
          <button 
            onClick={() => setActiveTab('niche')}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 flex items-center gap-2 ${activeTab === 'niche' ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-600/10' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <Trees className="w-3.5 h-3.5" />
            멀티 해비테이션
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Visual Spec Card */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-950/60 to-slate-950/25 p-6 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-500 block">REAL ESTATE PROFILE</span>
            <h4 className="text-lg font-bold text-slate-200 mt-1 mb-3">
              {activeTab === 'seoul' ? '서울 핵심 권역 주거 가치집중' : '외곽 분산형 대안 거점 쉼터'}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {activeTab === 'seoul' 
                ? '재개발 및 재건축 신규 주동 공급망 정체와 스트레스 DSR 3단계 금융 규제망 속에서 핵심 아파트는 유동성 안전 자산의 위상을 점하고 가치 쏠림이 팽창합니다.'
                : '국가 중장기 농업 활성화 및 여가 트렌드가 도심 외각 편익과 충돌하며, 신설 제도인 "농촌 체류형 쉼터" 및 이동식 "모빌 주택" 이 다주택 수세 규제를 우회하는 유망 타겟으로 오릅니다.'}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-500 block uppercase font-mono">가구 전환 트렌드 의견</span>
            <div className="flex items-center gap-3 mt-2 text-xs">
              <div className={`p-2 rounded-lg ${activeTab === 'seoul' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                {activeTab === 'seoul' ? <ShieldAlert className="w-5 h-5" /> : <Leaf className="w-5 h-5" />}
              </div>
              <span className="text-slate-300 font-medium">
                {activeTab === 'seoul' ? '입지 희소 가치 독점 국면형 방벽' : '농촌 농막 정비 및 유연한 쉼터 편익'}
              </span>
            </div>
          </div>
        </div>

        {/* Metric and Detail Grid */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(activeTab === 'seoul' ? seoulMetrics : nicheMetrics).map((metric, idx) => (
              <div key={idx} className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/50">
                <span className="text-[10px] text-slate-500 font-mono block">{metric.label}</span>
                <span className="text-xs font-bold text-slate-200 mt-1.5 block leading-normal">{metric.value}</span>
                <div className="mt-2.5 flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    metric.status === 'high' ? 'bg-rose-500' : 
                    metric.status === 'accent' ? 'bg-amber-400' : 'bg-emerald-400'
                  }`} />
                  <span className="text-[9px] text-slate-500 font-mono">
                    {metric.status === 'high' ? '강력 제어 국면' : 
                     metric.status === 'accent' ? '투자 중추 요소' : '우호적 우회'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Additional details inside active tab */}
          <div className="bg-slate-950/60 p-5 rounded-xl border border-slate-800/80">
            <h5 className="text-xs font-bold text-slate-200 mb-2">
              {activeTab === 'seoul' ? '서울권 공급 가뭄에 기댄 똘똘한 일가 전략' : '법정 농촌 체류형 쉼터 요강 명세'}
            </h5>
            <ul className="text-xs text-slate-400 space-y-2 leading-relaxed">
              {activeTab === 'seoul' ? (
                <>
                  <li className="flex gap-2">
                    <span className="text-indigo-400 font-mono">▸</span>
                    <span><b>스트레스 DSR 3단계 :</b> 가중 가산 금리를 극한 수준인 상환 원리금 통제 규제에 반영</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-indigo-400 font-mono">▸</span>
                    <span><b>재개발 정체 병목 :</b> 서울 핵심 재개발 인허가 지연으로 공급 사각지대 연출</span>
                  </li>
                </>
              ) : (
                <>
                  <li className="flex gap-2">
                    <span className="text-emerald-400 font-mono">▸</span>
                    <span><b>체류형 쉼터 의의 :</b> 전과 달리 농지 전용을 피하고도 숙식 인프라를 합법 배치 가능</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-emerald-400 font-mono">▸</span>
                    <span><b>모빌 주택 설치 :</b> 조립식 이동식 모듈형 설치를 통해 건설 취득비를 극대 제어</span>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
