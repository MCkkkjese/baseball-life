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
  LEGEND: 'border-amber-400 bg-gradient-to-br from-amber-50 via-white to-emerald-50',
  ELITE: 'border-emerald-400 bg-gradient-to-br from-emerald-50 via-white to-sky-50',
  SPECIAL: 'border-violet-400 bg-gradient-to-br from-violet-50 via-white to-white',
  PRO: 'border-sky-400 bg-gradient-to-br from-sky-50 via-white to-white',
  NORMAL: 'border-slate-300 bg-white/95',
  BAD: 'border-rose-400 bg-gradient-to-br from-rose-50 via-white to-white',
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
    <div className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-4xl space-y-5">
        {/* Bright Collector Ending Card */}
        <section
          className={`animate-stage-zoom rounded-3xl border-2 p-6 shadow-2xl backdrop-blur-md sm:p-8 ${TIER_STYLES[ending.tier]}`}
        >
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-black text-amber-800">
            <Trophy className="h-3.5 w-3.5" />
            {ending.badge}
          </div>
          <h1 className="mt-3 text-2xl font-black text-slate-900 sm:text-3xl">{ending.title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{ending.description}</p>

          {/* Compact Final Numbers */}
          <div className="mt-5 grid grid-cols-5 gap-2 text-center">
            {[
              { label: '答對率', val: `${accuracy}%`, accent: 'text-emerald-600' },
              { label: '⚾ 球技', val: stats.skill, accent: 'text-slate-900' },
              { label: '🛡️ 資安', val: stats.cyber, accent: 'text-sky-600' },
              { label: '🌟 名譽', val: stats.reputation, accent: 'text-amber-600' },
              { label: '🧠 心理', val: stats.mentality, accent: 'text-violet-600' },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-slate-200/80 bg-white/90 py-2.5 shadow-xs"
              >
                <div className="text-[10px] font-bold text-slate-500">{s.label}</div>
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
                className="rounded-xl border border-slate-200/70 bg-white/80 px-2 py-1.5 text-center text-[11px]"
              >
                <div className="font-bold text-slate-500">{stage.shortName}</div>
                <div className="font-mono-num font-black text-slate-900">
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
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-2.5 text-sm font-black text-white shadow-md transition hover:brightness-105"
            >
              <RotateCcw className="h-4 w-4" />
              重生再戰
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-black text-slate-700 transition hover:bg-slate-50"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              {copied ? '已複製戰績' : '複製戰績卡'}
            </button>
            <button
              type="button"
              onClick={onOpenHandbook}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-black text-slate-700 transition hover:bg-slate-50"
            >
              <BookOpen className="h-4 w-4 text-emerald-600" />
              資安圖鑑
            </button>
          </div>
        </section>

        {/* Compact Review Section */}
        <section className="rounded-3xl border border-white/90 bg-white/95 p-5 shadow-lg backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-black text-slate-900">賽後檢討與考點複習</h2>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setShowWrongOnly(true)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                  showWrongOnly ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                錯題 ({records.filter((r) => !r.isCorrect).length})
              </button>
              <button
                type="button"
                onClick={() => setShowWrongOnly(false)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                  !showWrongOnly ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                全部 ({records.length})
              </button>
            </div>
          </div>

          <div className="mt-3 space-y-2.5">
            {displayRecords.length === 0 ? (
              <p className="py-4 text-center text-xs font-black text-emerald-600">
                本局零失誤，完全比賽過關！
              </p>
            ) : (
              displayRecords.map((rec, idx) => (
                <div
                  key={`${rec.question.id}-${idx}`}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-xs"
                >
                  <div className="flex items-center gap-2">
                    {rec.isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                    )}
                    <span className="font-black text-slate-900">{rec.question.categoryTag}</span>
                    {!rec.isCorrect && (
                      <span className="font-bold text-rose-600">
                        （正解 {rec.question.correctOptionId}）
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 leading-relaxed text-slate-600">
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
