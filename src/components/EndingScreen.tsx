import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { STAGES } from '../data/stages';
import { AnsweredRecord, EndingInfo, PlayerStats, PositionOption, Talent } from '../types/game';

interface EndingScreenProps {
  playerName: string;
  position: PositionOption;
  talents: Talent[];
  stats: PlayerStats;
  ending: EndingInfo;
  records: AnsweredRecord[];
  maxStreak: number;
  onRestart: () => void;
  onOpenHandbook: () => void;
}

const TIER_STYLES: Record<EndingInfo['tier'], string> = {
  LEGEND: 'border-amber-400/70 bg-gradient-to-br from-amber-500/20 via-slate-900 to-emerald-950/50',
  ELITE: 'border-emerald-400/70 bg-gradient-to-br from-emerald-500/15 via-slate-900 to-slate-950',
  SPECIAL: 'border-violet-400/70 bg-gradient-to-br from-violet-500/15 via-slate-900 to-slate-950',
  PRO: 'border-sky-400/70 bg-gradient-to-br from-sky-500/15 via-slate-900 to-slate-950',
  NORMAL: 'border-slate-700 bg-slate-900/90',
  BAD: 'border-rose-500/70 bg-gradient-to-br from-rose-950/60 via-slate-900 to-slate-950',
};

export const EndingScreen: React.FC<EndingScreenProps> = ({
  playerName,
  position,
  stats,
  ending,
  records,
  maxStreak,
  onRestart,
  onOpenHandbook,
}) => {
  const [copied, setCopied] = useState(false);
  const [showWrongOnly, setShowWrongOnly] = useState(true);

  const totalAnswered = records.length;
  const totalCorrect = records.filter((r) => r.isCorrect).length;
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const stageBreakdown = useMemo(
    () =>
      STAGES.map((stage) => {
        const recs = records.filter((r) => r.question.stageId === stage.id);
        const correct = recs.filter((r) => r.isCorrect).length;
        return { stage, correct, total: recs.length };
      }),
    [records]
  );

  const displayRecords = showWrongOnly ? records.filter((r) => !r.isCorrect) : records;

  const handleCopySummary = async () => {
    const text = [
      `⚾ 棒球人生重開模擬器｜${playerName}（${position.name}）`,
      `結局：${ending.badge} — ${ending.title}`,
      `答對率：${totalCorrect}/${totalAnswered}（${accuracy}%）｜最高連勝 ${maxStreak}`,
      `球技 ${stats.skill}｜資安 ${stats.cyber}｜名譽 ${stats.reputation}｜心理 ${stats.mentality}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-stadium-grid px-4 py-8">
      <div className="mx-auto max-w-3xl space-y-5">
        {/* Main Ending Card */}
        <section
          className={`animate-pop-in rounded-3xl border p-6 shadow-2xl sm:p-8 ${TIER_STYLES[ending.tier]}`}
        >
          <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/60 px-3 py-1 text-xs font-black text-amber-300">
            <Trophy className="h-3.5 w-3.5" />
            {ending.badge}
          </div>
          <h1 className="mt-3 text-2xl font-black text-white sm:text-3xl">{ending.title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">{ending.description}</p>

          {/* Compact Final Numbers */}
          <div className="mt-5 grid grid-cols-5 gap-2 text-center">
            {[
              { label: '答對率', val: `${accuracy}%`, accent: 'text-emerald-400' },
              { label: '⚾ 球技', val: stats.skill, accent: 'text-white' },
              { label: '🛡️ 資安', val: stats.cyber, accent: 'text-white' },
              { label: '🌟 名譽', val: stats.reputation, accent: 'text-white' },
              { label: '🧠 心理', val: stats.mentality, accent: 'text-white' },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/10 bg-slate-950/65 py-2.5"
              >
                <div className="text-[10px] text-slate-400">{s.label}</div>
                <div className={`font-mono-num mt-0.5 text-base font-black ${s.accent}`}>
                  {s.val}
                </div>
              </div>
            ))}
          </div>

          {/* 6-Stage Mini Score Strip */}
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {stageBreakdown.map(({ stage, correct, total }) => (
              <div
                key={stage.id}
                className="rounded-lg bg-slate-950/55 px-2 py-1.5 text-center text-[11px]"
              >
                <div className="text-slate-400">{stage.shortName}</div>
                <div className="font-mono-num font-bold text-white">
                  {total > 0 ? `${correct}/${total}` : '—'}
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-black text-slate-950 transition hover:bg-emerald-300"
            >
              <RotateCcw className="h-4 w-4" />
              重生再戰
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/60 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-slate-900"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              {copied ? '已複製' : '複製戰績'}
            </button>
            <button
              type="button"
              onClick={onOpenHandbook}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/60 px-4 py-2.5 text-xs font-bold text-slate-200 transition hover:bg-slate-900"
            >
              <BookOpen className="h-4 w-4 text-emerald-400" />
              題庫手冊
            </button>
          </div>
        </section>

        {/* Compact Review Section */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/85 p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-black text-white">考點複習</h2>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setShowWrongOnly(true)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                  showWrongOnly ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                錯題 ({records.filter((r) => !r.isCorrect).length})
              </button>
              <button
                type="button"
                onClick={() => setShowWrongOnly(false)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                  !showWrongOnly ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                }`}
              >
                全部 ({records.length})
              </button>
            </div>
          </div>

          <div className="mt-3 space-y-2.5">
            {displayRecords.length === 0 ? (
              <p className="py-4 text-center text-xs font-bold text-emerald-300">
                本局零失誤，完美過關！
              </p>
            ) : (
              displayRecords.map((rec, idx) => (
                <div
                  key={`${rec.question.id}-${idx}`}
                  className="rounded-xl border border-slate-800 bg-slate-950/65 p-3.5 text-xs"
                >
                  <div className="flex items-center gap-2">
                    {rec.isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                    )}
                    <span className="font-bold text-white">{rec.question.categoryTag}</span>
                    {!rec.isCorrect && (
                      <span className="text-rose-300">
                        （正解 {rec.question.correctOptionId}）
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 leading-relaxed text-slate-300">
                    {rec.question.keyTakeaway}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
