import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
  History,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
  Zap,
} from 'lucide-react';
import { STAGES } from '../data/stages';
import { YearLifeEvent } from '../data/yearLifeEvents';
import {
  LifeLogEntry,
  PlayerStats,
  PositionOption,
  QuizQuestion,
  StageInfo,
  StatDelta,
  Talent,
} from '../types/game';

interface GameScreenProps {
  playerName: string;
  position: PositionOption;
  talents: Talent[];
  stats: PlayerStats;
  lastDelta: StatDelta | null;
  currentStage: StageInfo;
  questionIndexInStage: number;
  totalQuestionsInStage: number;
  yearEvent: YearLifeEvent;
  turnStep: 'life_event' | 'crisis';
  currentQuestion: QuizQuestion;
  selectedOptionId: 'A' | 'B' | 'C' | 'D' | null;
  streak: number;
  logs: LifeLogEntry[];
  muted: boolean;
  onToggleMute: () => void;
  onProceedToCrisis: () => void;
  onSelectOption: (optionId: 'A' | 'B' | 'C' | 'D') => void;
  onNextTurn: () => void;
  onOpenHandbook: () => void;
  onRestart: () => void;
}

const STAGE_THEME: Record<number, { pill: string; ring: string; grad: string }> = {
  1: { pill: 'bg-emerald-500 text-white', ring: 'border-emerald-300', grad: 'from-emerald-500 to-teal-500' },
  2: { pill: 'bg-sky-500 text-white', ring: 'border-sky-300', grad: 'from-sky-500 to-blue-500' },
  3: { pill: 'bg-amber-500 text-white', ring: 'border-amber-300', grad: 'from-amber-500 to-orange-500' },
  4: { pill: 'bg-violet-500 text-white', ring: 'border-violet-300', grad: 'from-violet-500 to-indigo-500' },
  5: { pill: 'bg-rose-500 text-white', ring: 'border-rose-300', grad: 'from-rose-500 to-pink-500' },
  6: { pill: 'bg-amber-500 text-white', ring: 'border-amber-400', grad: 'from-amber-500 via-yellow-500 to-orange-500' },
};

function DeltaPill({ val }: { val?: number }) {
  if (!val) return null;
  return (
    <span
      className={`font-mono-num ml-1 text-xs font-black ${
        val > 0 ? 'text-emerald-600' : 'text-rose-600'
      }`}
    >
      {val > 0 ? `+${val}` : val}
    </span>
  );
}

function renderDeltaChips(delta: StatDelta) {
  const items = [
    { label: '⚾ 球技', val: delta.skill },
    { label: '🛡️ 資安', val: delta.cyber },
    { label: '🌟 名譽', val: delta.reputation },
    { label: '🧠 心理', val: delta.mentality },
  ].filter((i) => i.val && i.val !== 0);

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {items.map((item) => {
        const pos = (item.val ?? 0) > 0;
        return (
          <span
            key={item.label}
            className={`font-mono-num rounded-xl px-3 py-1 text-xs font-black ${
              pos
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-rose-100 text-rose-700'
            }`}
          >
            {item.label} {pos ? `+${item.val}` : item.val}
          </span>
        );
      })}
    </div>
  );
}

export const GameScreen: React.FC<GameScreenProps> = ({
  playerName,
  position,
  stats,
  lastDelta,
  currentStage,
  questionIndexInStage,
  totalQuestionsInStage,
  yearEvent,
  turnStep,
  currentQuestion,
  selectedOptionId,
  streak,
  logs,
  muted,
  onToggleMute,
  onProceedToCrisis,
  onSelectOption,
  onNextTurn,
  onOpenHandbook,
  onRestart,
}) => {
  const [showLog, setShowLog] = useState(false);
  const [showFullExplain, setShowFullExplain] = useState(false);

  const answered = selectedOptionId !== null;
  const isCorrect = selectedOptionId === currentQuestion.correctOptionId;
  const isLastOfStage = questionIndexInStage + 1 >= totalQuestionsInStage;
  const isFinalQuestion = currentStage.index === STAGES.length && isLastOfStage;

  const isDangerCyber = stats.cyber <= 22;
  const isDangerRep = stats.reputation <= 22;
  const theme = STAGE_THEME[currentStage.index] ?? STAGE_THEME[1];

  const handleNext = () => {
    setShowFullExplain(false);
    onNextTurn();
  };

  return (
    <div className="min-h-screen pb-14">
      {/* Crisp White Sticky Game HUD */}
      <header className="sticky top-0 z-30 border-b border-white/80 bg-white/92 shadow-sm backdrop-blur-md">
        <div className="mx-auto max-w-3xl px-4 py-2.5">
          <div className="flex items-center justify-between gap-2">
            {/* Player Jersey + Prominent Age & Grade */}
            <div className="flex items-center gap-2">
              <span className="font-mono-num flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-xs font-black text-white shadow-sm">
                {position.english}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-sm font-black text-slate-900">{playerName}</span>
                  <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-black text-amber-900">
                    {yearEvent.age} 歲 · {yearEvent.gradeLabel}
                  </span>
                  {streak >= 2 && (
                    <span className="inline-flex items-center gap-0.5 rounded-md bg-orange-100 px-1.5 py-0.5 text-[11px] font-black text-orange-700">
                      <Flame className="h-3 w-3" /> {streak} 連安
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Utility Controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleMute}
                className="rounded-xl border border-slate-200 bg-white p-1.5 text-slate-600 shadow-xs transition hover:border-emerald-400 hover:text-emerald-700"
                title={muted ? '開啟音效' : '靜音'}
                aria-label={muted ? '開啟音效' : '靜音'}
              >
                {muted ? <VolumeX className="h-4 w-4 text-slate-400" /> : <Volume2 className="h-4 w-4 text-emerald-600" />}
              </button>
              <button
                type="button"
                onClick={() => setShowLog((v) => !v)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 shadow-xs transition hover:border-emerald-400 hover:text-emerald-700"
              >
                <History className="h-3.5 w-3.5 text-emerald-600" />
                日誌 ({logs.length})
              </button>
              <button
                type="button"
                onClick={onOpenHandbook}
                className="rounded-xl border border-slate-200 bg-white p-1.5 text-slate-600 shadow-xs transition hover:border-emerald-400 hover:text-emerald-700"
                title="資安圖鑑"
                aria-label="資安圖鑑"
              >
                <BookOpen className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onRestart}
                className="rounded-xl border border-slate-200 bg-white p-1.5 text-slate-500 shadow-xs transition hover:border-rose-300 hover:text-rose-600"
                title="重新開始"
                aria-label="重新開始"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 4 Bright Stat Pills */}
          <div className="mt-2.5 grid grid-cols-4 gap-2">
            {[
              { label: '⚾ 球技', val: stats.skill, delta: lastDelta?.skill, bar: 'bg-emerald-500', danger: false },
              { label: '🛡️ 資安', val: stats.cyber, delta: lastDelta?.cyber, bar: isDangerCyber ? 'bg-rose-500' : 'bg-sky-500', danger: isDangerCyber },
              { label: '🌟 名譽', val: stats.reputation, delta: lastDelta?.reputation, bar: isDangerRep ? 'bg-rose-500' : 'bg-amber-500', danger: isDangerRep },
              { label: '🧠 心理', val: stats.mentality, delta: lastDelta?.mentality, bar: 'bg-violet-500', danger: false },
            ].map((s) => (
              <div
                key={s.label}
                className={`rounded-xl border px-2.5 py-1.5 transition ${
                  s.danger
                    ? 'border-rose-400 bg-rose-50'
                    : 'border-slate-200/80 bg-slate-50/90'
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-500">{s.label}</span>
                  <span className="font-mono-num font-black text-slate-900">
                    {s.val}
                    {(answered || turnStep === 'life_event') && <DeltaPill val={s.delta} />}
                  </span>
                </div>
                <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${s.bar}`}
                    style={{ width: `${s.val}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Main Centered Game Arena */}
      <main className="mx-auto mt-4 max-w-3xl space-y-4 px-4">
        {/* Highlighted Stage & Age/Grade Spotlight Banner */}
        <section
          className={`overflow-hidden rounded-3xl border-2 bg-white/92 shadow-lg backdrop-blur-md ${theme.ring}`}
        >
          <div className={`bg-gradient-to-r ${theme.grad} px-5 py-3 text-white`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="font-mono-num rounded-lg bg-white/25 px-2.5 py-0.5 text-xs font-black backdrop-blur-xs">
                  STAGE 0{currentStage.index}
                </span>
                <h1 className="text-lg font-black tracking-tight sm:text-xl">
                  {currentStage.shortName}
                </h1>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-white/95">
                <Trophy className="h-3.5 w-3.5" />
                {currentStage.league}
              </div>
            </div>
          </div>

          {/* 6-Stage Baseball Road */}
          <div className="flex items-center justify-between gap-1 overflow-x-auto px-4 py-2.5">
            {STAGES.map((stage) => {
              const isCurrent = stage.index === currentStage.index;
              const isDone = stage.index < currentStage.index;
              return (
                <div
                  key={stage.id}
                  className={`flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-1 text-[11px] font-black transition ${
                    isCurrent
                      ? `${theme.pill} shadow-sm scale-105`
                      : isDone
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {isCurrent && <span className="animate-bounce">⚾</span>}
                  {isDone && <span>✓</span>}
                  <span>{stage.shortName}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Danger Alert */}
        {(isDangerCyber || isDangerRep) && (
          <div className="flex items-center gap-2 rounded-2xl border border-rose-300 bg-rose-50/95 px-4 py-2.5 text-xs font-black text-rose-700 shadow-sm">
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500" />
            危機警告：{isDangerCyber ? '資安力' : '名譽'}即將歸零，請謹慎做出決策！
          </div>
        )}

        {/* Collapsible Life Log Drawer */}
        {showLog && (
          <section className="animate-pop-in rounded-2xl border border-white bg-white/95 p-4 shadow-md backdrop-blur-md">
            <div className="mb-2 flex items-center justify-between text-xs font-black text-emerald-700">
              <span>⚾ 棒球人生大事記</span>
              <button
                type="button"
                onClick={() => setShowLog(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                收合
              </button>
            </div>
            <div className="max-h-52 space-y-2 overflow-y-auto pr-1">
              {logs.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs"
                >
                  <span className="font-mono-num mr-2 font-black text-amber-600">
                    {entry.age}歲
                  </span>
                  <span className="font-bold text-slate-900">{entry.title}</span>
                  <p className="mt-0.5 text-slate-500">{entry.summary}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ==================== STEP 1: ANNUAL BASEBALL LIFE EVENT CARD ==================== */}
        {turnStep === 'life_event' && (
          <section
            key={`life-${yearEvent.age}`}
            className="animate-stage-zoom rounded-3xl border-2 border-white bg-white/95 p-6 text-center shadow-2xl backdrop-blur-md sm:p-9"
          >
            {/* Big Age & Grade Stamp */}
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-sm font-black text-amber-800 shadow-xs">
              <Sparkles className="h-4 w-4 text-amber-500" />
              {yearEvent.age} 歲 ・ {yearEvent.gradeLabel}
            </div>

            {/* Big Event Icon */}
            <div className="mx-auto mt-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-50 to-sky-50 text-5xl shadow-inner">
              {yearEvent.emoji}
            </div>

            <div className="mt-4 inline-block rounded-lg bg-slate-900 px-3 py-1 text-xs font-black text-white">
              {yearEvent.tag}
            </div>

            <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              {yearEvent.title}
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {yearEvent.story}
            </p>

            {/* Immediate Life Event Stat Changes */}
            <div className="mt-5">{renderDeltaChips(yearEvent.delta)}</div>

            <button
              type="button"
              onClick={onProceedToCrisis}
              className="mt-7 inline-flex w-full max-w-md items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-4 text-base font-black text-white shadow-lg shadow-orange-500/25 transition hover:brightness-105 active:scale-[0.99]"
            >
              <Zap className="h-5 w-5 fill-white" />
              突發事件！面對 {yearEvent.age} 歲資安危機
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        )}

        {/* ==================== STEP 2: CYBERSECURITY CRISIS AT-BAT ==================== */}
        {turnStep === 'crisis' && (
          <section
            key={currentQuestion.id}
            className="animate-pop-in rounded-3xl border border-white/90 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:p-7"
          >
            {/* Prominent Year & Crisis Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-black text-white">
                  ⚡ {yearEvent.age} 歲 · {yearEvent.gradeLabel}
                </span>
                <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700">
                  {currentQuestion.categoryTag}
                </span>
              </div>
              <span className="rounded-lg bg-amber-50 px-2 py-0.5 text-[11px] font-black text-amber-700">
                {currentQuestion.difficulty}
              </span>
            </div>

            {/* Story Context Bubble */}
            <div className="mt-4 rounded-2xl border border-emerald-100 bg-emerald-50/70 px-4 py-3 text-sm leading-relaxed text-slate-700">
              {currentQuestion.baseballContext}
            </div>

            {/* Decision Prompt */}
            <h2 className="mt-3.5 text-base font-black leading-relaxed text-slate-900 sm:text-lg">
              {currentQuestion.question}
            </h2>

            {/* 4 Tactile Game Choice Cards */}
            <div className="mt-4 space-y-2.5">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                const isRight = opt.id === currentQuestion.correctOptionId;

                let style =
                  'border-slate-200 bg-white text-slate-800 shadow-xs hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-50/40 hover:shadow-md';

                if (answered) {
                  if (isRight) {
                    style = 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-sm';
                  } else if (isSelected) {
                    style = 'border-rose-400 bg-rose-50 text-rose-950';
                  } else {
                    style = 'border-slate-100 bg-slate-50/60 text-slate-400 opacity-65';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={answered}
                    onClick={() => onSelectOption(opt.id)}
                    className={`flex w-full items-start gap-3 rounded-2xl border-2 p-3.5 text-left text-sm font-medium leading-relaxed transition-all ${style}`}
                  >
                    <span
                      className={`font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                        answered && isRight
                          ? 'bg-emerald-500 text-white'
                          : answered && isSelected
                            ? 'bg-rose-500 text-white'
                            : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {opt.id}
                    </span>
                    <span className="flex-1">{opt.text}</span>
                    {answered && isRight && (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                    )}
                    {answered && isSelected && !isRight && (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Animated Baseball Result Callout */}
            {answered && (
              <div
                className={`mt-5 rounded-2xl border-2 p-4 ${
                  isCorrect
                    ? 'animate-homerun border-emerald-400 bg-emerald-50/90'
                    : 'animate-strike border-rose-300 bg-rose-50/90'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-base font-black ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect
                      ? '💥 HOME RUN！完美化解資安危機！'
                      : `💨 STRIKE OUT！遭到三振（正解 ${currentQuestion.correctOptionId}）`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowFullExplain((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-lg bg-white/80 px-2.5 py-1 text-xs font-bold text-slate-600 hover:text-slate-900"
                  >
                    {showFullExplain ? '收合詳解' : '完整解析'}
                    {showFullExplain ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <p className="mt-2 text-sm font-bold leading-relaxed text-slate-800">
                  {currentQuestion.keyTakeaway}
                </p>
                <p className="mt-1 text-[11px] font-bold text-amber-700">
                  出處：{currentQuestion.legalOrStandardRef}
                </p>

                {showFullExplain && (
                  <p className="mt-3 border-t border-slate-200/80 pt-3 text-xs leading-relaxed text-slate-600">
                    {currentQuestion.explanation}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3.5 text-sm font-black text-white shadow-md shadow-emerald-500/25 transition hover:brightness-105"
                >
                  {stats.cyber <= 0 || stats.reputation <= 0
                    ? '查看生涯結局'
                    : isFinalQuestion
                      ? '🏆 揭曉 MLB 生涯結局'
                      : isLastOfStage
                        ? `🚀 晉級下一階段：${STAGES[currentStage.index]?.shortName}`
                        : `邁向下一歲 →`}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
};
