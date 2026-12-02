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
  XCircle,
} from 'lucide-react';
import { STAGES } from '../data/stages';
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
  currentAge: number;
  currentQuestion: QuizQuestion;
  selectedOptionId: 'A' | 'B' | 'C' | 'D' | null;
  streak: number;
  logs: LifeLogEntry[];
  onSelectOption: (optionId: 'A' | 'B' | 'C' | 'D') => void;
  onNextTurn: () => void;
  onOpenHandbook: () => void;
  onRestart: () => void;
}

function DeltaPill({ val }: { val?: number }) {
  if (!val) return null;
  return (
    <span
      className={`font-mono-num ml-1 text-[11px] font-black ${
        val > 0 ? 'text-emerald-400' : 'text-rose-400'
      }`}
    >
      {val > 0 ? `+${val}` : val}
    </span>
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
  currentAge,
  currentQuestion,
  selectedOptionId,
  streak,
  logs,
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

  const latestEvent = logs[0];

  const handleNext = () => {
    setShowFullExplain(false);
    onNextTurn();
  };

  return (
    <div className="min-h-screen bg-stadium-grid pb-12">
      {/* Slim Sticky Scoreboard Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-slate-950/92 backdrop-blur-md">
        <div className="mx-auto max-w-3xl px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="font-mono-num rounded-lg bg-emerald-500/15 px-2 py-1 text-xs font-black text-emerald-300">
                {currentAge} 歲
              </span>
              <span className="text-sm font-black text-white">{playerName}</span>
              <span className="hidden text-xs text-slate-400 sm:inline">
                · {position.name}
              </span>
              {streak >= 2 && (
                <span className="inline-flex items-center gap-0.5 rounded bg-orange-500/20 px-1.5 py-0.5 text-[11px] font-black text-orange-300">
                  <Flame className="h-3 w-3" /> {streak}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowLog((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-slate-300 transition hover:text-white"
              >
                <History className="h-3.5 w-3.5 text-emerald-400" />
                日誌 ({logs.length})
              </button>
              <button
                type="button"
                onClick={onOpenHandbook}
                className="rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-300 transition hover:text-emerald-300"
                title="題庫手冊"
                aria-label="題庫手冊"
              >
                <BookOpen className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onRestart}
                className="rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-400 transition hover:text-white"
                title="重新開始"
                aria-label="重新開始"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 4 Compact Stat Chips */}
          <div className="mt-2.5 grid grid-cols-4 gap-2">
            {[
              { label: '⚾ 球技', val: stats.skill, delta: lastDelta?.skill, danger: false },
              { label: '🛡️ 資安', val: stats.cyber, delta: lastDelta?.cyber, danger: isDangerCyber },
              { label: '🌟 名譽', val: stats.reputation, delta: lastDelta?.reputation, danger: isDangerRep },
              { label: '🧠 心理', val: stats.mentality, delta: lastDelta?.mentality, danger: false },
            ].map((s) => (
              <div
                key={s.label}
                className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-xs ${
                  s.danger
                    ? 'border-rose-500/70 bg-rose-950/40'
                    : 'border-slate-800 bg-slate-900/80'
                }`}
              >
                <span className="text-[11px] text-slate-400">{s.label}</span>
                <span className="font-mono-num font-black text-white">
                  {s.val}
                  {answered && <DeltaPill val={s.delta} />}
                </span>
              </div>
            ))}
          </div>

          {/* Minimal 6-Stage Stepper */}
          <div className="mt-2.5 flex items-center gap-1.5">
            {STAGES.map((stage) => {
              const done = stage.index < currentStage.index;
              const active = stage.index === currentStage.index;
              return (
                <div
                  key={stage.id}
                  className={`h-1.5 flex-1 rounded-full transition-all ${
                    active
                      ? 'bg-emerald-400'
                      : done
                        ? 'bg-emerald-500/40'
                        : 'bg-slate-800'
                  }`}
                  title={stage.shortName}
                />
              );
            })}
            <span className="ml-1 shrink-0 text-[11px] font-bold text-emerald-300">
              {currentStage.shortName} {questionIndexInStage + 1}/{totalQuestionsInStage}
            </span>
          </div>
        </div>
      </header>

      {/* Main Single-Column Focus Container */}
      <main className="mx-auto mt-5 max-w-3xl space-y-4 px-4">
        {/* Danger Warning */}
        {(isDangerCyber || isDangerRep) && (
          <div className="flex items-center gap-2 rounded-xl border border-rose-500/50 bg-rose-950/60 px-3.5 py-2 text-xs font-bold text-rose-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
            {isDangerCyber ? '資安力' : '名譽'}過低，歸零將提前結束職棒生涯！
          </div>
        )}

        {/* Collapsible Life Log Drawer */}
        {showLog ? (
          <section className="animate-pop-in rounded-2xl border border-slate-800 bg-slate-900/90 p-4">
            <div className="mb-2.5 flex items-center justify-between text-xs font-bold text-emerald-300">
              <span>棒球人生大事記</span>
              <button
                type="button"
                onClick={() => setShowLog(false)}
                className="text-slate-400 hover:text-white"
              >
                收合
              </button>
            </div>
            <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
              {logs.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs"
                >
                  <span className="font-mono-num mr-2 font-bold text-amber-300">
                    {entry.age}歲
                  </span>
                  <span className="font-bold text-white">{entry.title}</span>
                  <p className="mt-0.5 text-slate-400">{entry.summary}</p>
                </div>
              ))}
            </div>
          </section>
        ) : (
          latestEvent &&
          !answered && (
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-800/80 bg-slate-900/60 px-3.5 py-2.5 text-xs text-slate-300">
              <span className="font-mono-num shrink-0 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                {latestEvent.age}歲
              </span>
              <span className="truncate font-medium">{latestEvent.title}</span>
            </div>
          )
        )}

        {/* Clean Active Question Card */}
        <section
          key={currentQuestion.id}
          className="animate-pop-in rounded-3xl border border-slate-800 bg-slate-900/95 p-5 shadow-2xl sm:p-7"
        >
          {/* Minimal Tag Line */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
              {currentStage.shortName} · {currentQuestion.categoryTag}
            </span>
            <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-amber-300">
              {currentQuestion.difficulty}
            </span>
          </div>

          {/* Baseball Context + Formal Question */}
          <p className="mt-3.5 text-xs leading-relaxed text-slate-400">
            {currentQuestion.baseballContext}
          </p>
          <h2 className="mt-2.5 text-base font-bold leading-relaxed text-white sm:text-lg">
            {currentQuestion.question}
          </h2>

          {/* 4 Options */}
          <div className="mt-5 space-y-2.5">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id;
              const isRight = opt.id === currentQuestion.correctOptionId;

              let style =
                'border-slate-800 bg-slate-950/75 text-slate-200 hover:border-emerald-400/70 hover:bg-slate-800/80';

              if (answered) {
                if (isRight) {
                  style = 'border-emerald-400 bg-emerald-500/15 text-emerald-50';
                } else if (isSelected) {
                  style = 'border-rose-500 bg-rose-500/15 text-rose-100';
                } else {
                  style = 'border-slate-800/60 bg-slate-950/40 text-slate-500 opacity-60';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={answered}
                  onClick={() => onSelectOption(opt.id)}
                  className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left text-sm leading-relaxed transition ${style}`}
                >
                  <span className="font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-xs font-black text-slate-200">
                    {opt.id}
                  </span>
                  <span className="flex-1">{opt.text}</span>
                  {answered && isRight && (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  )}
                  {answered && isSelected && !isRight && (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Crisp Post-Answer Feedback */}
          {answered && (
            <div
              className={`animate-pop-in mt-5 rounded-2xl border p-4 ${
                isCorrect
                  ? 'border-emerald-500/40 bg-emerald-950/25'
                  : 'border-rose-500/40 bg-rose-950/25'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-sm font-black ${
                    isCorrect ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {isCorrect
                    ? '✅ 答對！擊出資安全壘打'
                    : `❌ 答錯！正確答案為 (${currentQuestion.correctOptionId})`}
                </span>
                <button
                  type="button"
                  onClick={() => setShowFullExplain((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-300 hover:text-white"
                >
                  {showFullExplain ? '收合詳解' : '完整解析'}
                  {showFullExplain ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* 1-line Key Takeaway */}
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-100">
                {currentQuestion.keyTakeaway}
              </p>
              <p className="mt-1 text-[11px] text-amber-300/90">
                出處：{currentQuestion.legalOrStandardRef}
              </p>

              {/* Optional Full Explanation */}
              {showFullExplain && (
                <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-slate-300">
                  {currentQuestion.explanation}
                </p>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-emerald-300"
              >
                {stats.cyber <= 0 || stats.reputation <= 0
                  ? '查看結局'
                  : isFinalQuestion
                    ? '揭曉 MLB 生涯結局'
                    : isLastOfStage
                      ? `晉級：${STAGES[currentStage.index]?.shortName}`
                      : '下一個年度'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
