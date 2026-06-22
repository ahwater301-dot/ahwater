import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  List, 
  Clipboard, 
  CheckSquare, 
  Award, 
  RefreshCw, 
  LayoutGrid, 
  Tv, 
  ArrowRight, 
  BookOpen, 
  Sparkles, 
  Eye, 
  TrendingUp, 
  ShieldCheck, 
  Coins, 
  Building 
} from 'lucide-react';
import { Slide } from '../types';

// Import All Subcomponents
import BarbellChart from './BarbellChart';
import TaxSavingsCalculator from './TaxSavingsCalculator';
import BiWeeklySimulator from './BiWeeklySimulator';
import RealEstateViewer from './RealEstateViewer';
import GoldSilverChart from './GoldSilverChart';
import ReitsDiagnostics from './ReitsDiagnostics';

export default function SlideDeck() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [isAutoplay, setIsAutoplay] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(true);
  const [showSlideList, setShowSlideList] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'cinema' | 'hub'>('hub'); // Default to Hub for instant total overview!

  const slides: Slide[] = [
    {
      id: 'slide-01',
      title: '2026 자산 배분 핵심 로드맵',
      subtitle: '금리 인하(Pivot) 기조 속 안정적 자산 배분 전략',
      category: 'I. 개요 (OVERVIEW)',
      presenterNotes: [
        '금리 완화 및 글로벌 교역 분쟁 국면 전제.',
        '안전성 중심 채권 자산(수비)과 고성장 테마 자산(공격)의 바벨 구성.',
        '금배지, 대체 은, AI 로봇, 스마트원전 배합 도입 배경 설명.'
      ],
      content: (
        <div className="flex flex-col justify-center items-center h-full text-center space-y-6 py-6" id="slide-01-content">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 max-w-4xl"
          >
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#c5a059] bg-[#c5a059]/10 px-4 py-2 rounded-full border border-[#c5a059]/20 uppercase inline-block">
              ✦ 2026 금융전략 (FINANCE PATH)
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif text-white tracking-tight leading-tight pt-2 font-bold select-none">
              피봇 대전환기:<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-200 to-indigo-400">
                2026 자산 배분 전략
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-medium max-w-2xl mx-auto pt-2 leading-relaxed">
              금리 피봇(Pivot) 본격 안착. 수비적 복리 구조와 공격적 핵심 성장 자산을 융합해 실익을 극대화합니다.
            </p>
          </motion.div>

          {/* Core Insights Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl w-full pt-6">
            <div className="p-5 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 rounded-xl border border-white/5 text-left hover:border-[#c5a059]/20 transition-all group duration-300">
              <div className="w-8 h-8 rounded-lg bg-[#c5a059]/10 flex items-center justify-center mb-3 group-hover:bg-[#c5a059]/20 transition-all">
                <TrendingUp className="w-4 h-4 text-[#c5a059]" />
              </div>
              <span className="text-[10px] text-[#c5a059] font-mono font-bold block tracking-wider uppercase">01 / GLOBAL TREND</span>
              <h4 className="text-sm font-bold text-slate-100 mt-1">금리 피봇 & 대체자산</h4>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                유동성 완화 수혜로 금, 은 등 실물 대체 자산과 필수 인프라 가치 상승.
              </p>
            </div>
            
            <div className="p-5 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 rounded-xl border border-white/5 text-left hover:border-emerald-500/20 transition-all group duration-300">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-3 group-hover:bg-emerald-500/20 transition-all">
                <Coins className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-[10px] text-emerald-400 font-mono font-bold block tracking-wider uppercase">02 / DOMESTIC MACRO</span>
              <h4 className="text-sm font-bold text-slate-100 mt-1">수출 회복 & 자산 양극화</h4>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                반도체 중심 성장 보합 속, 서울·수도권 거점 핵심 유량 자산 쏠림 가속.
              </p>
            </div>

            <div className="p-5 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 rounded-xl border border-white/5 text-left hover:border-indigo-500/20 transition-all group duration-300">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-3 group-hover:bg-indigo-500/20 transition-all">
                <Sparkles className="w-4 h-4 text-indigo-400" />
              </div>
              <span className="text-[10px] text-indigo-400 font-mono font-bold block tracking-wider uppercase">03 / REAL TACTICS</span>
              <h4 className="text-sm font-bold text-slate-100 mt-1">바벨 전략 & 세제 혜택</h4>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                안전 국공채·월배당 인컴을 기초로 주도주(AI·원전)를 양방향에 포섭.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-900/40 px-4 py-1.5 rounded-full border border-slate-800 pt-1.5 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>하단 가이드 컨트롤을 누르거나 방향키(◀, ▶)로 대화식 세부 핵심 슬라이드를 브라우징하실 수 있습니다.</span>
          </div>
        </div>
      )
    },
    {
      id: 'slide-02',
      title: '거시 금리 정책과 바벨 자산 배분',
      subtitle: '안전 자산(현금흐름)과 위험 자산(성장동력)의 이분형 분할',
      category: 'II. 거시 분석 (MACRO OUTLOOK)',
      presenterNotes: [
        '한은 기준금리 2.50% 동결 장기화 대응 모델.',
        '채권 금리 평탄화 속 분할 매수 가중치 산출 설명.',
        '포트폴리오 설계 핵심 지침 및 수비·공격 양날개 구조 브리핑.'
      ],
      content: (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch h-full" id="slide-02-content">
          <div className="xl:col-span-4 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#c5a059] bg-[#c5a059]/10 px-2.5 py-1 rounded-sm border border-[#c5a059]/20">
                  MACRO STRATEGY
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif leading-snug">
                금리 정책의 변곡점과<br/>
                바벨 전술
              </h3>
              <div className="space-y-3.5 text-xs text-slate-350 my-1">
                <div className="flex gap-2">
                  <span className="text-[#c5a059] font-bold">•</span>
                  <span><b>기준금리 2.50% 동결:</b> 유동성 제한 국면으로 무방향 베팅 최소화 필요.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-[#c5a059] font-bold">•</span>
                  <span><b>장단기 평탄화 대응:</b> 수비적 우량채와 공격적 미래 성장 테마로 분리 대응.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-[#c5a059] font-bold">•</span>
                  <span><b>바벨 포트폴리오:</b> 수익 방어와 상방 개방 효과를 동시 추구.</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 space-y-1">
              <span className="text-[10px] text-[#c5a059] font-mono font-bold block uppercase tracking-wider">주요 타겟 자산</span>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                안전 지주(수비): 우량 회사채, 대체 실물(은), 미국 인프라 리츠<br/>
                기동 지주(공격): 온디바이스 AI, 차세대 원전 소형화 테마
              </p>
            </div>
          </div>

          <div className="xl:col-span-8 bg-slate-950/20 rounded-2xl border border-slate-900">
            <BarbellChart />
          </div>
        </div>
      )
    },
    {
      id: 'slide-03',
      title: '부동산 패러다임과 대체 주거',
      subtitle: '도심 핵심지 독점 및 세제 혜택형 다가구 대안 자산 활용',
      category: 'III. 공간 전략 (REAL ESTATE)',
      presenterNotes: [
        'DSR 규제 심화 속 수도권 신축 희소가치 공고화.',
        '‘농촌 체류형 쉼터’ 등 규제 완화형 숲세권 세컨드 하우스 시장 조망.',
        '실용성 극대화 모빌 주택 및 단기 공간 가치 창출 시뮬레이션 활용.'
      ],
      content: (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch h-full" id="slide-03-content">
          <div className="xl:col-span-4 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-sm border border-emerald-500/20">
                  REAL ESTATE
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif leading-snug">
                수도권 거점 집중과<br/>
                세컨드 하우스
              </h3>
              <div className="space-y-3.5 text-xs text-slate-350 my-1">
                <div className="flex gap-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span><b>인프라 독점:</b> 공급 부족으로 서울 수도권 핵심 단지 희소가치 유지.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span><b>멀티 해비테이션:</b> 주중 도심 생활 + 주말 자연 휴양(5도2촌) 모델 확산.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span><b>모빌 하우스:</b> 설치와 환급이 신속한 조립 공장형 주거 대세.</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 space-y-1">
              <span className="text-[10px] text-emerald-400 font-mono font-bold block uppercase tracking-wider font-semibold">대안 세제 우회 솔루션</span>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                다주택 중과세 규제를 회피하는 <b>농촌 체류형 쉼터</b> 제도 및 가설 모듈러 주택은 부담 없는 여유 레저 투자 대안으로 부각됩니다.
              </p>
            </div>
          </div>

          <div className="xl:col-span-8 bg-slate-950/20 rounded-2xl border border-slate-900">
            <RealEstateViewer />
          </div>
        </div>
      )
    },
    {
      id: 'slide-04',
      title: '정부 지원 정책과 절세 금융',
      subtitle: '국민참여형 원금 보완 펀드 및 생산적 계좌 세액공제 활용',
      category: 'IV. 절세 저수지 (TAX SHIELD)',
      presenterNotes: [
        '모험 성장 투자의 하방을 보강하는 정부 매입 구조 해설.',
        '신규 ISA 가입 대상 및 최대 한도 비과세 혜택 시너지 활용.',
        '종합 소득 공제 요건과 후순위 손실 보완 안전 장치 비교.'
      ],
      content: (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch h-full" id="slide-04-content">
          <div className="xl:col-span-4 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-sm border border-indigo-500/20">
                  GOVERNMENT-BACKED
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif leading-snug">
                후순위 출자 보호와<br/>
                비과세 주머니
              </h3>
              <div className="space-y-3.5 text-xs text-slate-350 my-1">
                <div className="flex gap-2">
                  <span className="text-indigo-400 font-bold">•</span>
                  <span><b>세후 이자 지키기:</b> 수익률 방어를 위한 절세 상품 우선 배치.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-indigo-400 font-bold">•</span>
                  <span><b>국민성장펀드:</b> 정책성 후순위 국고 보강으로 하방 안정성 극대화.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-indigo-400 font-bold">•</span>
                  <span><b>코스닥 연계 특전:</b> 신규 우선 배정 30% 및 10% 소득공제 세제 무장.</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 space-y-1">
              <span className="text-[10px] text-indigo-400 font-mono font-bold block uppercase tracking-wider">계좌 통합 권고</span>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                한도가 전면 상향된 <b>생산적 ISA 종합계좌</b>와 분산 펀드 시스템을 맞물려 주식·배당 소득세를 전액 면제받는 안전 구조를 설계하십시오.
              </p>
            </div>
          </div>

          <div className="xl:col-span-8 bg-slate-950/20 rounded-2xl border border-slate-900">
            <TaxSavingsCalculator />
          </div>
        </div>
      )
    },
    {
      id: 'slide-05',
      title: '격주 분배 월배당 포트폴리오',
      subtitle: '커버드콜 시차 분할 배치 및 만기 매치형 채권 고정 수취',
      category: 'V. 현금 파이프 (ACTIVE CASH)',
      presenterNotes: [
        '배당 기준일 분산(매월 말 vs 15일)을 통한 격주 캐시플로우 수립.',
        '만기 매치형 금리 확정 신용물로 원리금 회수 안착 고정.',
        '배당 주기에 기초한 유동성 확장 시뮬레이터 브리핑.'
      ],
      content: (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch h-full" id="slide-05-content">
          <div className="xl:col-span-4 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#c5a059] bg-[#c5a059]/10 px-2.5 py-1 rounded-sm border border-[#c5a059]/20">
                  CASHFLOW SEED
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif leading-snug">
                격주 단위 현금<br/>
                영속 라인 조립
              </h3>
              <div className="space-y-3.5 text-xs text-slate-350 my-1">
                <div className="flex gap-2">
                  <span className="text-[#c5a059] font-bold">•</span>
                  <span><b>주기성 단축:</b> 기존 1달 배당 대기주기를 시차 분배 조합으로 15일로 단축.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-[#c5a059] font-bold">•</span>
                  <span><b>커버드콜 융합:</b> 고금리 고분배 옵션 파편을 활용해 긴급 배당금 유지.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-[#c5a059] font-bold">•</span>
                  <span><b>만기 확정 채권:</b> 2026년 만기 도래 회사채 블렌딩으로 원리금 안정 회수.</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 space-y-1">
              <span className="text-[10px] text-[#c5a059] font-mono font-bold block uppercase tracking-wider">인컴 포트폴리오 가이드</span>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                TIGER 배당 커버드콜과 신용 등급 우수 회사채를 격 격차로 조합해 파이프라인의 안전 지속 유동성을 극대화합니다.
              </p>
            </div>
          </div>

          <div className="xl:col-span-8 bg-slate-950/20 rounded-2xl border border-slate-900">
            <BiWeeklySimulator />
          </div>
        </div>
      )
    },
    {
      id: 'slide-06',
      title: '부동산 리스크 & 개편 세법 진단',
      subtitle: '해외 리츠 캐시트랩 경계 및 세제 변경 위협 방어',
      category: 'VI. 리스크 관리 (RISK CONTROL)',
      presenterNotes: [
        '감평 하락에 따른 LTV 요건 위반 및 기 송금 유예(Cash Trap) 교훈.',
        '가상자산 2년 유예 호재 및 부부 이월 과세 허점 차단 분석.',
        '안전 마진 확보를 위한 자본 변수의 정밀 수량화 모형 구동.'
      ],
      content: (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch h-full" id="slide-06-content">
          <div className="xl:col-span-4 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded-sm border border-rose-500/20">
                  RISK CONTROL
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif leading-snug">
                자산 동결 위험과<br/>
                개정 조세 방벽
              </h3>
              <div className="space-y-3.5 text-xs text-slate-350 my-1">
                <div className="flex gap-2">
                  <span className="text-rose-400 font-bold">•</span>
                  <span><b>금리 역풍 교훈:</b> 제이알글로벌리츠 LTV 위반 및 송금 보류(캐시트랩) 사례 반추.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-rose-400 font-bold">•</span>
                  <span><b>가상자산 유예:</b> 과세 2년 순연(2027년 연말까지)에 따른 비과세 포지션 유지.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-rose-400 font-bold">•</span>
                  <span><b>이월과세 방어:</b> 우회 증여 단기 매도 규제 강화에 맞춘 합리적 세제 수렴.</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 space-y-1">
              <span className="text-[10px] text-rose-400 font-mono font-bold block uppercase tracking-wider">세무 위험 선제 관리</span>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                복잡해진 혼인·출산 공세 확장을 극대화하고 이월 자산 1년 홀수 요건을 정밀 준수하여 원치 않은 과세 장벽을 피하십시오.
              </p>
            </div>
          </div>

          <div className="xl:col-span-8 bg-slate-950/20 rounded-2xl border border-slate-900">
            <ReitsDiagnostics />
          </div>
        </div>
      )
    },
    {
      id: 'slide-07',
      title: '은(Silver) 랠리와 가계 재무 비율',
      subtitle: '산업용 특수 금속 은 자산 분석 및 5:3:2 자산 수칙',
      category: 'VII. 대체 자산 (ALTERNATIVE)',
      presenterNotes: [
        '인프라 핵심 수요 폭등에 따른 은 공급 부족 랠리 해설.',
        '비상 금고 3개월 치 확보 수칙으로 투자 중기 해체 예방.',
        '금 대비 은(Silver)의 듀얼 변주 랠리 가치 요약 확인.'
      ],
      content: (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch h-full" id="slide-07-content">
          <div className="xl:col-span-4 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded-sm border border-teal-500/20">
                  PORTFOLIO HYGIENE
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif leading-snug">
                대체 안심 자산 및<br/>
                가계 황금 비중
              </h3>
              <div className="space-y-3.5 text-xs text-slate-350 my-1">
                <div className="flex gap-2">
                  <span className="text-teal-400 font-bold">•</span>
                  <span><b>은(Silver) 강세:</b> 실물 안전성 보유 및 그린 에너지 특수 산업 수요 초과 랠리.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-teal-400 font-bold">•</span>
                  <span><b>5대3대2 황금비:</b> 필수소비 50%, 예비여유 30%, 순수투자 20% 분산 원칙 고수.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-teal-400 font-bold">•</span>
                  <span><b>비상 상환 보루:</b> 긴급 유동성 병목에 따른 자산 손절 처분을 구조적 차단.</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 space-y-1">
              <span className="text-[10px] text-teal-400 font-mono font-bold block uppercase tracking-wider">재무 위생 권고</span>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                최소 3개월 연체 예방용 긴급 예비금을 파킹통장, 발행어음형 CMA 등에 상시 예치하여 가계 자립 체력을 완비하십시오.
              </p>
            </div>
          </div>

          <div className="xl:col-span-8 bg-slate-950/20 rounded-2xl border border-slate-900">
            <GoldSilverChart />
          </div>
        </div>
      )
    }
  ];

  // Key navigation handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Direct navigation inside cinema mode
      if (viewMode === 'cinema') {
        if (e.key === 'ArrowRight') {
          goToNext();
        } else if (e.key === 'ArrowLeft') {
          goToPrev();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex, viewMode, slides.length]);

  // Autoplay loop timer
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isAutoplay && viewMode === 'cinema') {
      interval = setInterval(() => {
        setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
      }, 7000); // Auto change slide every 7s
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAutoplay, viewMode, slides.length]);

  const goToNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const goToPrev = () => {
    setCurrentSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleSelectSlide = (idx: number) => {
    setCurrentSlideIndex(idx);
    setViewMode('cinema'); // Switch directly into cinema slideshow view
    if (isAutoplay) setIsAutoplay(false);
  };

  return (
    <div className="flex flex-col space-y-4" id="view-mode-controller-arena">
      
      {/* View Mode Switching Tabs (Premium HUD) */}
      <div className="flex items-center justify-between bg-slate-950/80 border border-slate-800 rounded-2xl px-5 py-4 backdrop-blur-md">
        <div className="flex items-center gap-3.5">
          <BookOpen className="w-5 h-5 text-[#c5a059]" />
          <div>
            <h2 className="text-sm font-bold text-white/90">2026 거시경제 고수익 자산 배분 전략 보고서</h2>
            <p className="text-[10px] text-slate-500 font-mono">가독성 증대 및 전방위 직관 분석 플랫폼</p>
          </div>
        </div>

        {/* Dynamic Selector Option Segment Controls */}
        <div className="flex bg-slate-900/90 rounded-xl p-1 border border-slate-800 shrink-0">
          <button
            onClick={() => setViewMode('hub')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-300 flex items-center gap-2 ${
              viewMode === 'hub' 
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-600/25' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/20'
            }`}
            id="view-mode-hub-btn"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>목차 요약 일괄 보기 (Dashboard Hub)</span>
          </button>
          
          <button
            onClick={() => setViewMode('cinema')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-300 flex items-center gap-2 ${
              viewMode === 'cinema' 
                ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-600/25' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/20'
            }`}
            id="view-mode-cinema-btn"
          >
            <Tv className="w-3.5 h-3.5" />
            <span>프레젠테이션 프리뷰 (Cinema Player)</span>
          </button>
        </div>
      </div>

      {/* RENDER VIEW ACCORDING TO THE SELECT MODE */}
      <AnimatePresence mode="wait">
        {viewMode === 'hub' ? (
          
          /* Visual Directory Dashboard Hub VIEW */
          <motion.div
            key="hub-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            id="hub-view-grid"
          >
            {/* Quick Greeting Panel */}
            <div className="md:col-span-2 lg:col-span-3 bg-gradient-to-br from-[#c5a059]/15 via-slate-950 to-slate-950 p-6 rounded-3xl border border-[#c5a059]/15 flex flex-col md:flex-row md:items-center justify-between gap-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#c5a059]/5 rounded-full filter blur-3xl pointer-events-none" />
              <div className="space-y-2 max-w-2xl relative z-10">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#dfba74] bg-[#c5a059]/10 border border-[#c5a059]/10 rounded-full px-3 py-1">
                  ✦ EXECUTIVE BRIEFING HUB
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-white tracking-tight pt-1">
                  피봇(Pivot) 정책에 발맞춘 자산 보호 및 공격 무기 목록
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  2026년 대외 불확실성 흐름을 극복하기 위해 설계된 7가지 중추 장세 진단 요강입니다. 아래 요약 카드를 읽어보시고 세부 대화형 계산기 및 시뮬레이션을 원클릭 실행하여 즉각 세법 혜택을 시각화하십시오.
                </p>
              </div>
              <button
                onClick={() => handleSelectSlide(0)}
                className="px-5 py-3 rounded-xl text-xs font-bold font-mono tracking-wide bg-white text-black hover:bg-slate-200 transition-all flex items-center justify-center gap-2 self-start md:self-auto shrink-0 shadow-lg"
              >
                <span>첫 번째 슬라이드부터 시작</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Slide Index Summary Cards Grid */}
            {slides.map((slide, idx) => (
              <div 
                key={slide.id}
                className="bg-slate-950/40 border border-slate-850 hover:border-slate-700/80 rounded-2xl p-5 flex flex-col justify-between hover:shadow-xl hover:shadow-[#000]/40 transition-all duration-300 transform hover:-translate-y-1 relative group"
              >
                {/* Micro Category Badge */}
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[9px] font-mono font-bold tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/10 rounded-full px-2.5 py-0.5">
                    {slide.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-600 block group-hover:text-emerald-400/80 transition-colors">
                    #0{idx + 1}
                  </span>
                </div>

                {/* Title */}
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-100 group-hover:text-white transition-colors">
                    {slide.title}
                  </h4>
                  <p className="text-[10px] text-slate-500 line-clamp-1 italic">
                    {slide.subtitle}
                  </p>
                </div>

                {/* Sub Summary Bullets for Quick Assessment */}
                <div className="my-5 border-t border-b border-slate-900 py-3.5 space-y-2">
                  {slide.presenterNotes.slice(0, 2).map((note, nIdx) => (
                    <div key={nIdx} className="flex gap-2 text-xs">
                      <span className="text-[#c5a059] font-bold mt-0.5 shrink-0">✦</span>
                      <span className="text-slate-400 text-[11px] leading-relaxed line-clamp-2">
                        {note}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Launch Button */}
                <button
                  onClick={() => handleSelectSlide(idx)}
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-[#c5a059]/10 text-[#dfba74] border border-[#c5a059]/20 group-hover:bg-slate-900 group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-all flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>세부 진단 및 대화형 차트 열기</span>
                </button>
              </div>
            ))}
          </motion.div>
        ) : (
          
          /* Standard Full Slide Presentation Mode VIEW */
          <motion.div
            key="cinema-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(110vh-140px)] min-h-[700px]"
            id="cinema-slide-player-arena"
          >
            {/* Left Drawer Controller List */}
            <AnimatePresence>
              {showSlideList && (
                <motion.div 
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="lg:col-span-3 bg-slate-950/70 border border-slate-850 rounded-2xl p-4 flex flex-col justify-between overflow-y-auto custom-scrollbar h-full hidden lg:flex"
                  id="cinema-slide-list-drawer"
                >
                  <div>
                    <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-800">
                      <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                        <List className="w-4 h-4 text-[#c5a059]" />
                        보고서 슬라이드 인덱스
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 font-bold">
                        {currentSlideIndex + 1} / {slides.length}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {slides.map((slide, idx) => (
                        <button
                          key={slide.id}
                          onClick={() => setCurrentSlideIndex(idx)}
                          className={`w-full text-left p-2.5 rounded-xl transition-all flex items-start gap-2. group relative border ${
                            currentSlideIndex === idx 
                              ? 'bg-gradient-to-br from-slate-900 via-slate-900/40 to-slate-950 border-[#c5a059]/30 text-[#dfba74] shadow-md' 
                              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 border-transparent'
                          }`}
                        >
                          <div className={`w-4.5 h-4.5 rounded md:mt-0.5 border flex items-center justify-center shrink-0 ${
                            currentSlideIndex === idx 
                              ? 'border-[#c5a059] bg-[#c5a059]/10 text-[#dfba74] font-bold text-[10px]' 
                              : 'border-slate-800 group-hover:border-slate-600 text-[10px]'
                          }`}>
                            {currentSlideIndex === idx ? (
                              <CheckSquare className="w-3 h-3 text-[#c5a059]" />
                            ) : (
                              <span className="text-[8px] font-mono text-slate-600">{idx + 1}</span>
                            )}
                          </div>

                          <div className="overflow-hidden ml-2 flex-1">
                            <span className="text-[8px] font-mono uppercase font-bold text-slate-500 block">
                              {slide.category}
                            </span>
                            <span className="text-[11px] font-bold block truncate mt-0.5" style={{ color: currentSlideIndex === idx ? '#dfba74' : '#94a3b8' }}>
                              {slide.title}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-900 text-center bg-slate-900/20 rounded p-1.5 border border-slate-800/40">
                    <span className="text-[8px] text-slate-500 font-mono tracking-wider block uppercase font-bold">보고 기구 담당</span>
                    <span className="text-xs text-slate-350 font-medium font-mono">2026 거시 자문 세미나</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Central Slide Content Screen Frame */}
            <div className={`flex flex-col justify-between ${showSlideList ? 'lg:col-span-9' : 'lg:col-span-12'} h-full space-y-4`}>
              
              {/* Slide Screen Canvas */}
              <div className="bg-slate-950/40 border border-slate-800 rounded-2xl p-6 relative overflow-hidden flex-1 flex flex-col justify-between backdrop-blur-md bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] [background-position:center_center] shadow-2xl">
                
                {/* Active Slide Header info row */}
                <div className="flex justify-between items-start border-b border-slate-800/60 pb-4 mb-4 shrink-0 z-10 relative">
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#dfba74] bg-[#c5a059]/10 border border-[#c5a059]/20 rounded-full px-2.5 py-0.5 inline-block select-none animate-pulse">
                      {slides[currentSlideIndex].category}
                    </span>
                    <h2 className="text-lg sm:text-2xl font-extrabold text-slate-100 font-serif tracking-tight mt-1.5 flex items-center gap-2">
                      <span>{slides[currentSlideIndex].title}</span>
                    </h2>
                    <p className="text-[10.5px] sm:text-xs text-slate-400 mt-1 font-medium font-mono tracking-wide">
                      ✦ {slides[currentSlideIndex].subtitle}
                    </p>
                  </div>
                  
                  {/* Quick layout drawer keys */}
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setShowSlideList(!showSlideList)}
                      className="p-1.5 text-slate-500 hover:text-slate-300 hover:bg-slate-900 border border-transparent hover:border-slate-800 rounded-lg transition-all hidden lg:block"
                      title="슬라이드 목록 서랍 전환"
                    >
                      <List className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => setShowNotes(!showNotes)}
                      className={`p-1.5 text-slate-500 hover:text-slate-[#dfba74] hover:bg-slate-900 border rounded-lg transition-all ${showNotes ? 'border-[#c5a059]/40 bg-[#c5a059]/5 text-[#dfba74]' : 'border-transparent hover:border-slate-800'}`}
                      title="발표해설 메모 전환"
                    >
                      <Clipboard className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Content Frame (Animated transition) */}
                <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 z-10 relative">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlideIndex}
                      initial={{ opacity: 0, scale: 0.99, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.99, y: -10 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="h-full"
                    >
                      {slides[currentSlideIndex].content}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Deck Bottom Playback navigation controllers */}
                <div className="border-t border-slate-800/50 pt-4 mt-5 flex items-center justify-between gap-4 shrink-0 z-10 relative">
                  
                  <div className="text-xs font-mono text-slate-500 select-none">
                    SLIDE INDEX <span className="text-[#dfba74] font-semibold">0{currentSlideIndex + 1}</span> / 0{slides.length}
                  </div>

                  {/* Middle Controllers Group */}
                  <div className="flex items-center bg-slate-900/90 rounded-xl px-2.5 py-1.5 border border-slate-800/80">
                    <button
                      onClick={goToPrev}
                      className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                      title="이전 슬라이드로 이동"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setIsAutoplay(!isAutoplay)}
                      className={`mx-3 px-3 py-1 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                        isAutoplay 
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/10' 
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/40'
                      }`}
                      title={isAutoplay ? '영화 상영 일시정지' : '자동 자동 순화 루프 고정'}
                    >
                      {isAutoplay ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">정지</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">자동재생</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={goToNext}
                      className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                      title="다음 슬라이드로 이동"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Pip navigator indicators */}
                  <div className="hidden sm:flex items-center gap-1.5">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlideIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          currentSlideIndex === idx ? 'w-6 bg-[#c5a059]' : 'w-1.5 bg-slate-800 hover:bg-slate-700'
                        }`}
                      />
                    ))}
                  </div>

                </div>

              </div>

              {/* Bottom Drawer Presenter Notes */}
              <AnimatePresence>
                {showNotes && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-slate-900/60 border border-slate-850 rounded-2xl p-4 shrink-0 transition-all backdrop-blur-sm"
                    id="cinema-presenter-notes"
                  >
                    <div className="flex items-center gap-1.5 border-b border-slate-850/60 pb-1.5 mb-2.5">
                      <Clipboard className="w-3.5 h-3.5 text-[#dfba74]" />
                      <span className="text-[10px] font-bold text-slate-350 uppercase tracking-wider font-mono">발표자를 위한 대외 강연 해설 명세 (Presenters Reference Note)</span>
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {slides[currentSlideIndex].presenterNotes.map((note, noteIdx) => (
                        <li key={noteIdx} className="text-[11px] text-slate-400 leading-relaxed bg-slate-950/40 p-2.5 rounded border border-slate-850/80 flex gap-2">
                          <span className="text-[#dfba74] font-bold shrink-0">✦</span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
