import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  GraduationCap,
  History,
  RotateCcw,
  Scale,
  ShieldAlert,
  Sparkles,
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
  questionIndexInStage: number; // 0, 1, 2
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

function formatDeltaBadge(val?: number) {
  if (!val) return null;
  const positive = val > 0;
  return (
    <span
      className={`font-mono-num ml-1.5 rounded px-1.5 py-0.5 text-[11px] font-black ${
        positive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
      }`}
    >
      {positive ? `+${val}` : val}
    </span>
  );
}

export const GameScreen: React.FC<GameScreenProps> = ({
  playerName,
  position,
  talents,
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
  const answered = selectedOptionId !== null;
  const isCorrect = selectedOptionId === currentQuestion.correctOptionId;
  const isLastOfStage = questionIndexInStage + 1 >= totalQuestionsInStage;
  const isFinalQuestion = currentStage.index === STAGES.length && isLastOfStage;

  const isDangerCyber = stats.cyber <= 22;
  const isDangerRep = stats.reputation <= 22;

  return (
    <div className="min-h-screen bg-stadium-grid pb-12">
      {/* Sticky MLB Scoreboard HUD */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-3">
          {/* Top bar: Player & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 font-mono-num text-sm font-black text-emerald-300">
                {position.english}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black text-white">{playerName}</span>
                  <span className="font-mono-num rounded bg-amber-400/15 px-2 py-0.5 text-xs font-black text-amber-300">
                    {currentAge} 歲
                  </span>
                  {streak >= 2 && (
                    <span className="inline-flex items-center gap-1 rounded bg-orange-500/20 px-2 py-0.5 text-xs font-black text-orange-300">
                      <Flame className="h-3.5 w-3.5" /> 連勝 x{streak}
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-400">
                  {currentStage.name} ・ 第 {questionIndexInStage + 1}/{totalQuestionsInStage} 回合
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenHandbook}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-emerald-400/50 hover:text-emerald-300"
              >
                <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
                法規手冊
              </button>
              <button
                type="button"
                onClick={onRestart}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-bold text-slate-400 transition hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                重開
              </button>
            </div>
          </div>

          {/* 4 Core Attributes */}
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              {
                key: 'skill' as const,
                label: '⚾ 球技',
                value: stats.skill,
                delta: lastDelta?.skill,
                color: 'bg-emerald-400',
                danger: false,
              },
              {
                key: 'cyber' as const,
                label: '🛡️ 資安力',
                value: stats.cyber,
                delta: lastDelta?.cyber,
                color: isDangerCyber ? 'bg-rose-500' : 'bg-sky-400',
                danger: isDangerCyber,
              },
              {
                key: 'reputation' as const,
                label: '🌟 名譽',
                value: stats.reputation,
                delta: lastDelta?.reputation,
                color: isDangerRep ? 'bg-rose-500' : 'bg-amber-400',
                danger: isDangerRep,
              },
              {
                key: 'mentality' as const,
                label: '🧠 心理素質',
                value: stats.mentality,
                delta: lastDelta?.mentality,
                color: 'bg-violet-400',
                danger: false,
              },
            ].map((s) => (
              <div
                key={s.key}
                className={`rounded-xl border px-3 py-2 transition ${
                  s.danger
                    ? 'border-rose-500/70 bg-rose-950/30'
                    : 'border-slate-800 bg-slate-900/80'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-300">{s.label}</span>
                  <span className="flex items-center">
                    <span className="font-mono-num text-white">{s.value}</span>
                    {answered && formatDeltaBadge(s.delta)}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${s.color}`}
                    style={{ width: `${s.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* 6-Stage MLB Road Progress Bar */}
          <div className="mt-3 grid grid-cols-6 gap-1.5">
            {STAGES.map((stage) => {
              const completed = stage.index < currentStage.index;
              const active = stage.index === currentStage.index;
              return (
                <div
                  key={stage.id}
                  className={`rounded-lg px-2 py-1 text-center text-[10px] font-bold transition sm:text-[11px] ${
                    active
                      ? 'bg-emerald-500 text-slate-950 shadow shadow-emerald-500/30'
                      : completed
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-slate-900 text-slate-500'
                  }`}
                >
                  <span className="hidden sm:inline">0{stage.index}. </span>
                  {stage.shortName}
                </div>
              );
            })}
          </div>
        </div>
      </header>

      {/* Danger Alert Banner */}
      {(isDangerCyber || isDangerRep) && (
        <div className="mx-auto mt-4 max-w-6xl px-4">
          <div className="flex items-center gap-2.5 rounded-xl border border-rose-500/50 bg-rose-950/60 px-4 py-2.5 text-xs font-bold text-rose-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
            警告：{isDangerCyber ? '資安力' : '名譽'}已陷入危險邊緣！若歸零將直接觸發職棒生涯翻車結局，請謹慎作答！
          </div>
        </div>
      )}

      {/* Main Content Split */}
      <main className="mx-auto mt-5 grid max-w-6xl gap-6 px-4 lg:grid-cols-12">
        {/* Left/Main: Stage Info + University Quiz Scenario */}
        <div className="space-y-5 lg:col-span-8">
          {/* Current Stage Academic Banner */}
          <section className="rounded-2xl border border-emerald-500/25 bg-slate-900/85 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                <GraduationCap className="h-3.5 w-3.5" />
                {currentStage.name}（{currentStage.league}）
              </span>
              <span className="font-mono-num text-xs text-slate-400">
                本階段主題進度 {questionIndexInStage + 1} / {totalQuestionsInStage}
              </span>
            </div>
            <h2 className="mt-2.5 text-lg font-black text-white">
              主題：{currentStage.topicTitle}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {currentStage.topicSubtitle}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {currentStage.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-md border border-slate-700/80 bg-slate-950/70 px-2 py-0.5 text-[11px] font-medium text-slate-300"
                >
                  #{kw}
                </span>
              ))}
            </div>
          </section>

          {/* Active Scenario Question Card */}
          <section
            key={currentQuestion.id}
            className="animate-pop-in rounded-3xl border border-slate-700/90 bg-slate-900/95 p-6 shadow-2xl"
          >
            {/* Meta tags */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-amber-500/15 px-2.5 py-1 text-xs font-black text-amber-300">
                {currentQuestion.difficulty}
              </span>
              <span className="rounded-md bg-sky-500/15 px-2.5 py-1 text-xs font-bold text-sky-300">
                {currentQuestion.categoryTag}
              </span>
            </div>

            <h3 className="mt-3.5 text-xl font-black leading-snug text-white">
              {currentQuestion.scenarioTitle}
            </h3>

            {/* Baseball Life Context */}
            <div className="mt-3 rounded-2xl border border-emerald-500/20 bg-emerald-950/25 p-4 text-sm leading-relaxed text-emerald-100/95">
              <span className="mr-1.5 font-bold text-emerald-400">⚾ 人生情境：</span>
              {currentQuestion.baseballContext}
            </div>

            {/* Formal Question */}
            <p className="mt-4 text-base font-bold leading-relaxed text-slate-100">
              {currentQuestion.question}
            </p>

            {/* 4 Options */}
            <div className="mt-5 space-y-3">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                const isRightOption = opt.id === currentQuestion.correctOptionId;

                let btnClass =
                  'border-slate-700/90 bg-slate-950/75 text-slate-200 hover:border-emerald-400/70 hover:bg-slate-800/90';

                if (answered) {
                  if (isRightOption) {
                    btnClass =
                      'border-emerald-400 bg-emerald-500/15 text-emerald-50 ring-1 ring-emerald-400/60';
                  } else if (isSelected && !isRightOption) {
                    btnClass =
                      'border-rose-500 bg-rose-500/15 text-rose-100 ring-1 ring-rose-500/60';
                  } else {
                    btnClass = 'border-slate-800 bg-slate-950/40 text-slate-500 opacity-65';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={answered}
                    onClick={() => onSelectOption(opt.id)}
                    className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left text-sm leading-relaxed transition ${btnClass}`}
                  >
                    <span className="font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-xs font-black text-slate-200">
                      {opt.id}
                    </span>
                    <span className="flex-1">{opt.text}</span>
                    {answered && isRightOption && (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    )}
                    {answered && isSelected && !isRightOption && (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Post-Answer Detailed Academic Feedback */}
            {answered && (
              <div
                className={`animate-pop-in mt-6 rounded-2xl border p-5 ${
                  isCorrect
                    ? 'border-emerald-500/40 bg-emerald-950/30'
                    : 'border-rose-500/40 bg-rose-950/30'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-base font-black">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                        <span className="text-emerald-300">完美防守！擊出資安全壘打！</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5 text-rose-400" />
                        <span className="text-rose-300">
                          遭到三振失分！正確答案為 ({currentQuestion.correctOptionId})
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  <strong className="text-white">【大學進階解析】</strong>
                  {currentQuestion.explanation}
                </p>

                <div className="mt-3 space-y-2 rounded-xl border border-white/10 bg-slate-950/65 p-3.5 text-xs">
                  <div className="flex items-start gap-2 text-amber-300">
                    <Scale className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      <strong>法規與標準依據：</strong>
                      {currentQuestion.legalOrStandardRef}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-sky-300">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      <strong>必考重點整理：</strong>
                      {currentQuestion.keyTakeaway}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onNextTurn}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 px-5 py-3.5 text-sm font-black text-slate-950 shadow-lg transition hover:brightness-110"
                >
                  {stats.cyber <= 0 || stats.reputation <= 0
                    ? '查看生涯最終結局'
                    : isFinalQuestion
                      ? '完成 MLB 試煉・揭曉人生結局！'
                      : isLastOfStage
                        ? `晉級下一求學階段：${STAGES[currentStage.index]?.shortName}`
                        : '進入下一個球季年度'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Active Talents + Life Simulator Timeline Log */}
        <aside className="space-y-5 lg:col-span-4">
          {/* Active Talents */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              已裝備的人生天賦
            </h3>
            <div className="mt-3 space-y-2">
              {talents.map((t) => (
                <div
                  key={t.id}
                  className="rounded-xl border border-slate-800 bg-slate-950/65 px-3 py-2"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-white">
                    <span>{t.name}</span>
                    <span className="font-mono-num text-[10px] text-amber-300">{t.rarity}</span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-400">{t.effectSummary}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Life Log Timeline */}
          <div className="flex max-h-[560px] flex-col rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <h3 className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs font-black uppercase tracking-wider text-emerald-300">
              <span className="flex items-center gap-1.5">
                <History className="h-4 w-4" />
                棒球人生大事記
              </span>
              <span className="font-mono-num text-[11px] text-slate-400">{logs.length} 筆紀錄</span>
            </h3>
            <div className="mt-3 flex-1 space-y-2.5 overflow-y-auto pr-1">
              {logs.map((entry) => (
                <div
                  key={entry.id}
                  className={`animate-pop-in rounded-xl border p-3 text-xs ${
                    entry.type === 'milestone'
                      ? 'border-emerald-500/30 bg-emerald-500/10'
                      : entry.type === 'quiz_result'
                        ? entry.isCorrect
                          ? 'border-sky-500/25 bg-sky-950/30'
                          : 'border-rose-500/30 bg-rose-950/30'
                        : 'border-slate-800 bg-slate-950/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num rounded bg-slate-950 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                      {entry.age} 歲
                    </span>
                    <span className="text-[10px] font-medium text-slate-400">
                      {entry.stageName}
                    </span>
                  </div>
                  <div className="mt-1.5 font-bold text-white">{entry.title}</div>
                  <p className="mt-1 leading-relaxed text-slate-300">{entry.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
};
