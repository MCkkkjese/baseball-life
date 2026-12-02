import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  RotateCcw,
  ShieldCheck,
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
  LEGEND: 'border-amber-400/70 bg-gradient-to-br from-amber-500/20 via-slate-900 to-emerald-950/60',
  ELITE: 'border-emerald-400/70 bg-gradient-to-br from-emerald-500/20 via-slate-900 to-sky-950/60',
  SPECIAL: 'border-violet-400/70 bg-gradient-to-br from-violet-500/20 via-slate-900 to-slate-950',
  PRO: 'border-sky-400/70 bg-gradient-to-br from-sky-500/15 via-slate-900 to-slate-950',
  NORMAL: 'border-slate-600 bg-slate-900/90',
  BAD: 'border-rose-500/70 bg-gradient-to-br from-rose-950/70 via-slate-900 to-slate-950',
};

export const EndingScreen: React.FC<EndingScreenProps> = ({
  playerName,
  position,
  talents,
  stats,
  ending,
  records,
  maxStreak,
  onRestart,
  onOpenHandbook,
}) => {
  const [copied, setCopied] = useState(false);
  const [showOnlyWrong, setShowOnlyWrong] = useState(false);

  const totalAnswered = records.length;
  const totalCorrect = records.filter((r) => r.isCorrect).length;
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const stageBreakdown = useMemo(() => {
    return STAGES.map((stage) => {
      const stageRecs = records.filter((r) => r.question.stageId === stage.id);
      const correct = stageRecs.filter((r) => r.isCorrect).length;
      const total = stageRecs.length;
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      return { stage, correct, total, pct };
    });
  }, [records]);

  const filteredRecords = showOnlyWrong ? records.filter((r) => !r.isCorrect) : records;

  const handleCopySummary = async () => {
    const text = [
      `⚾【棒球人生重開模擬器：教育資安與隱私】生涯結算卡`,
      `球員：${playerName}（${position.name} ${position.english}）`,
      `結局：${ending.badge} — ${ending.title}`,
      `答題正確率：${totalCorrect}/${totalAnswered}（${accuracy}%）｜最高連勝：${maxStreak}`,
      `最終能力值：球技 ${stats.skill}｜資安力 ${stats.cyber}｜名譽 ${stats.reputation}｜心理 ${stats.mentality}`,
      `生涯成就：${ending.baseballCareerLine}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-stadium-grid px-4 py-8 md:py-12">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Ending Hero Card */}
        <section
          className={`animate-pop-in rounded-3xl border p-6 shadow-2xl md:p-9 ${TIER_STYLES[ending.tier]}`}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/60 px-3.5 py-1 text-xs font-black tracking-wider text-amber-300">
                <Trophy className="h-3.5 w-3.5" />
                {ending.badge}
              </div>
              <h1 className="text-2xl font-black text-white md:text-4xl">{ending.title}</h1>
              <p className="text-sm font-bold text-emerald-300 md:text-base">{ending.subtitle}</p>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-200">
                {ending.description}
              </p>

              <div className="grid gap-2.5 pt-2 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-slate-950/55 p-3">
                  <div className="text-[11px] font-bold text-slate-400">⚾ 職棒生涯紀錄</div>
                  <div className="mt-1 text-xs font-bold text-white">{ending.baseballCareerLine}</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-slate-950/55 p-3">
                  <div className="text-[11px] font-bold text-slate-400">🛡️ 教育資安貢獻</div>
                  <div className="mt-1 text-xs font-bold text-emerald-200">
                    {ending.cybersecLegacy}
                  </div>
                </div>
              </div>
            </div>

            {/* Mini Collector Card */}
            <div className="w-full shrink-0 rounded-2xl border border-white/15 bg-slate-950/80 p-5 md:w-72">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <div className="text-lg font-black text-white">{playerName}</div>
                  <div className="text-xs text-slate-400">
                    {position.name} ({position.english})
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono-num text-2xl font-black text-emerald-400">
                    {accuracy}%
                  </div>
                  <div className="text-[10px] text-slate-400">資安答對率</div>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {[
                  { label: '⚾ 球技', value: stats.skill, bar: 'bg-emerald-400' },
                  { label: '🛡️ 資安力', value: stats.cyber, bar: 'bg-sky-400' },
                  { label: '🌟 名譽', value: stats.reputation, bar: 'bg-amber-400' },
                  { label: '🧠 心理素質', value: stats.mentality, bar: 'bg-violet-400' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-300">{item.label}</span>
                      <span className="font-mono-num text-white">{item.value}</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-800">
                      <div className={`h-full ${item.bar}`} style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800 pt-3">
                {talents.map((t) => (
                  <span
                    key={t.id}
                    className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-300"
                  >
                    {t.name}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex justify-between text-[11px] text-slate-400">
                <span>完成題數：{totalCorrect}/{totalAnswered}</span>
                <span>最高連勝：{maxStreak}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-emerald-300"
            >
              <RotateCcw className="h-4 w-4" />
              重生再戰（重開棒球人生）
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-slate-950/70 px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-900"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              {copied ? '已複製戰績卡！' : '複製生涯戰績卡'}
            </button>
            <button
              type="button"
              onClick={onOpenHandbook}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/50 px-4 py-3 text-sm font-bold text-slate-200 transition hover:bg-slate-900"
            >
              <BookOpen className="h-4 w-4 text-emerald-400" />
              瀏覽完整 24 題題庫手冊
            </button>
          </div>
        </section>

        {/* 6-Stage Mastery Breakdown */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6">
          <h2 className="flex items-center gap-2 text-base font-black text-white">
            <Award className="h-5 w-5 text-emerald-400" />
            六大教育資安與隱私學習領域掌握度
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {stageBreakdown.map(({ stage, correct, total, pct }) => (
              <div
                key={stage.id}
                className="rounded-xl border border-slate-800 bg-slate-950/65 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400">
                    0{stage.index}. {stage.shortName}
                  </span>
                  <span className="font-mono-num text-xs font-bold text-white">
                    {total > 0 ? `${correct}/${total} (${pct}%)` : '未到達'}
                  </span>
                </div>
                <div className="mt-1 text-xs font-medium text-slate-300">{stage.topicTitle}</div>
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full ${
                      total === 0
                        ? 'bg-slate-700'
                        : pct >= 67
                          ? 'bg-emerald-400'
                          : pct >= 34
                            ? 'bg-amber-400'
                            : 'bg-rose-400'
                    }`}
                    style={{ width: `${total > 0 ? pct : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Detailed Question Review */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-base font-black text-white">
              <ShieldCheck className="h-5 w-5 text-sky-400" />
              本局答題回顧與考點複習（{records.length} 題）
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowOnlyWrong(false)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  !showOnlyWrong ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                }`}
              >
                全部題目
              </button>
              <button
                type="button"
                onClick={() => setShowOnlyWrong(true)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  showOnlyWrong ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                只看錯題 ({records.filter((r) => !r.isCorrect).length})
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {filteredRecords.length === 0 ? (
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6 text-center text-sm font-bold text-emerald-300">
                太強了！本局完全沒有答錯任何題目，堪稱教育資安滿貫王！
              </div>
            ) : (
              filteredRecords.map((rec, idx) => (
                <div
                  key={`${rec.question.id}-${idx}`}
                  className="rounded-xl border border-slate-800 bg-slate-950/65 p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {rec.isCorrect ? (
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" /> 答對
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded bg-rose-500/15 px-2 py-0.5 text-[11px] font-bold text-rose-300">
                        <XCircle className="h-3.5 w-3.5" /> 答錯（你選 {rec.selectedOptionId}，正解{' '}
                        {rec.question.correctOptionId}）
                      </span>
                    )}
                    <span className="font-mono-num text-[11px] text-slate-400">{rec.age} 歲</span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-sky-300">
                      {rec.question.categoryTag}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-white">
                    {rec.question.scenarioTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    <strong className="text-emerald-400">核心考點：</strong>
                    {rec.question.keyTakeaway}
                  </p>
                  <p className="mt-1 text-[11px] text-amber-300/90">
                    出處：{rec.question.legalOrStandardRef}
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
