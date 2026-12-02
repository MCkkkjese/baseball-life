import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Dices,
  Flame,
  Play,
  Shield,
  Sparkles,
  Trophy,
  User,
} from 'lucide-react';
import { POSITIONS, STAGES } from '../data/stages';
import { TALENTS } from '../data/talents';
import { PlayerStats, PositionId, Talent, TalentRarity } from '../types/game';

interface StartScreenProps {
  onStart: (playerName: string, positionId: PositionId, talents: Talent[], initialStats: PlayerStats) => void;
  onOpenHandbook: () => void;
}

const RARITY_STYLES: Record<TalentRarity, string> = {
  SSR: 'border-amber-400/70 bg-amber-500/10 text-amber-200',
  SR: 'border-violet-400/70 bg-violet-500/10 text-violet-200',
  R: 'border-sky-400/70 bg-sky-500/10 text-sky-200',
  N: 'border-slate-600 bg-slate-800/70 text-slate-200',
};

const RARITY_BADGE: Record<TalentRarity, string> = {
  SSR: 'bg-amber-400 text-slate-950',
  SR: 'bg-violet-400 text-slate-950',
  R: 'bg-sky-400 text-slate-950',
  N: 'bg-slate-600 text-slate-100',
};

function rollSixTalents(): Talent[] {
  return [...TALENTS].sort(() => Math.random() - 0.5).slice(0, 6);
}

const clamp = (val: number) => Math.max(0, Math.min(100, val));

export const StartScreen: React.FC<StartScreenProps> = ({ onStart, onOpenHandbook }) => {
  const [playerName, setPlayerName] = useState('陳大谷');
  const [positionId, setPositionId] = useState<PositionId>('pitcher');
  const [rolledTalents, setRolledTalents] = useState<Talent[]>(() => rollSixTalents());
  const [selectedTalentIds, setSelectedTalentIds] = useState<string[]>(() =>
    rolledTalents.slice(0, 3).map((t) => t.id)
  );

  const selectedPosition = useMemo(
    () => POSITIONS.find((p) => p.id === positionId) ?? POSITIONS[0],
    [positionId]
  );

  const selectedTalents = useMemo(
    () => rolledTalents.filter((t) => selectedTalentIds.includes(t.id)),
    [rolledTalents, selectedTalentIds]
  );

  const previewStats = useMemo<PlayerStats>(() => {
    const base: PlayerStats = { skill: 30, cyber: 30, reputation: 35, mentality: 35 };
    const add = (delta?: Partial<PlayerStats>) => {
      if (!delta) return;
      base.skill += delta.skill ?? 0;
      base.cyber += delta.cyber ?? 0;
      base.reputation += delta.reputation ?? 0;
      base.mentality += delta.mentality ?? 0;
    };
    add(selectedPosition.bonus);
    selectedTalents.forEach((t) => add(t.initialBonus));
    return {
      skill: clamp(base.skill),
      cyber: clamp(base.cyber),
      reputation: clamp(base.reputation),
      mentality: clamp(base.mentality),
    };
  }, [selectedPosition, selectedTalents]);

  const handleReroll = () => {
    const next = rollSixTalents();
    setRolledTalents(next);
    setSelectedTalentIds(next.slice(0, 3).map((t) => t.id));
  };

  const toggleTalent = (id: string) => {
    setSelectedTalentIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const canStart = playerName.trim().length > 0 && selectedTalentIds.length === 3;

  return (
    <div className="min-h-screen bg-stadium-grid px-4 py-8 md:py-12">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Hero Header */}
        <header className="relative overflow-hidden rounded-3xl border border-emerald-500/25 bg-slate-900/85 p-6 shadow-2xl shadow-emerald-950/40 backdrop-blur md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-300">
                <Shield className="h-3.5 w-3.5" />
                教育現場資訊安全與隱私 × 大學進階互動教學
              </div>
              <h1 className="text-3xl font-black tracking-tight text-white md:text-5xl">
                棒球人生重開模擬器
                <span className="mt-1 block bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-xl font-bold text-transparent md:text-2xl">
                  從國小少棒到 MLB 名人堂的資安試煉
                </span>
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
                重生回到 10 歲加入少棒隊！每個求學與職棒階段對應一門「教育現場資安與隱私」大學進階主題。
                在 18 場高難度情境抉擇中守護帳號、個資與 AI 倫理，打造你的 MLB 傳奇生涯！
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3">
              <button
                type="button"
                onClick={onOpenHandbook}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/90 px-4 py-3 text-sm font-bold text-slate-100 transition hover:border-emerald-400/50 hover:bg-slate-800"
              >
                <BookOpen className="h-4 w-4 text-emerald-400" />
                開啟資安法規與題庫手冊 (24 題)
              </button>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-center text-xs text-slate-400">
                <span className="font-bold text-amber-300">6 大求學階段</span> ・{' '}
                <span className="font-bold text-emerald-300">大學／國考難度</span> ・{' '}
                <span className="font-bold text-sky-300">7 種多重結局</span>
              </div>
            </div>
          </div>

          {/* Stage Roadmap Strip */}
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {STAGES.map((stage) => (
              <div
                key={stage.id}
                className="rounded-xl border border-slate-800/90 bg-slate-950/60 p-3 text-left"
              >
                <div className="font-mono-num text-[11px] font-bold text-emerald-400">
                  STAGE 0{stage.index}
                </div>
                <div className="mt-0.5 text-xs font-bold text-white">{stage.shortName}</div>
                <div className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-400">
                  {stage.topicTitle}
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* Character Setup Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Name + Position + Preview */}
          <div className="space-y-6 lg:col-span-5">
            {/* Player Name */}
            <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-200">
                <User className="h-4 w-4 text-emerald-400" />
                球員登錄姓名
              </label>
              <input
                type="text"
                maxLength={14}
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="輸入你的球員名字..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-base font-bold text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
              />
            </section>

            {/* Position Selection */}
            <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
              <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-200">
                <Trophy className="h-4 w-4 text-amber-400" />
                選擇守備位置
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {POSITIONS.map((pos) => {
                  const active = pos.id === positionId;
                  return (
                    <button
                      key={pos.id}
                      type="button"
                      onClick={() => setPositionId(pos.id)}
                      className={`rounded-xl border p-3 text-left transition ${
                        active
                          ? 'border-emerald-400 bg-emerald-500/15 shadow-lg shadow-emerald-950/40'
                          : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-white">{pos.name}</span>
                        <span className="font-mono-num rounded bg-slate-800 px-1.5 py-0.5 text-[11px] font-bold text-emerald-300">
                          {pos.english}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-slate-400">{pos.tagline}</p>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {selectedPosition.description}
              </p>
            </section>

            {/* Starting Stats Preview */}
            <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
              <h2 className="mb-3 flex items-center justify-between text-sm font-bold text-slate-200">
                <span className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-rose-400" />
                  10 歲開局初始能力值
                </span>
                <span className="font-mono-num text-xs text-slate-400">MAX 100</span>
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: '⚾ 球技', value: previewStats.skill, color: 'bg-emerald-400' },
                  { label: '🛡️ 資安力', value: previewStats.cyber, color: 'bg-sky-400' },
                  { label: '🌟 名譽', value: previewStats.reputation, color: 'bg-amber-400' },
                  { label: '🧠 心理素質', value: previewStats.mentality, color: 'bg-violet-400' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-800 bg-slate-950/70 p-3"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-300">{stat.label}</span>
                      <span className="font-mono-num text-white">{stat.value}</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${stat.color}`}
                        style={{ width: `${stat.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Classic Life Simulator Talent Draft (6 pick 3) */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-5 lg:col-span-7">
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="flex items-center gap-2 text-base font-bold text-white">
                    <Sparkles className="h-4 w-4 text-amber-400" />
                    人生重開天賦抽卡（請選擇 3 項天賦）
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    已選{' '}
                    <span className="font-mono-num font-bold text-emerald-400">
                      {selectedTalentIds.length} / 3
                    </span>{' '}
                    ・ 天賦將影響開局數值與答題加成
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReroll}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-500/10 px-3.5 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-500/20"
                >
                  <Dices className="h-4 w-4" />
                  重新抽天賦
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {rolledTalents.map((talent) => {
                  const selected = selectedTalentIds.includes(talent.id);
                  return (
                    <button
                      key={talent.id}
                      type="button"
                      onClick={() => toggleTalent(talent.id)}
                      className={`relative rounded-xl border p-3.5 text-left transition ${
                        selected
                          ? `${RARITY_STYLES[talent.rarity]} ring-2 ring-emerald-400/80`
                          : 'border-slate-800 bg-slate-950/60 text-slate-300 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-white">{talent.name}</span>
                        <span
                          className={`font-mono-num rounded px-1.5 py-0.5 text-[10px] font-black ${RARITY_BADGE[talent.rarity]}`}
                        >
                          {talent.rarity}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {talent.description}
                      </p>
                      <div className="mt-2 rounded-lg bg-slate-950/70 px-2.5 py-1.5 text-[11px] font-medium text-emerald-300">
                        {talent.effectSummary}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-5">
              <button
                type="button"
                disabled={!canStart}
                onClick={() =>
                  onStart(playerName.trim(), positionId, selectedTalents, previewStats)
                }
                className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 px-6 py-4 text-base font-black text-slate-950 shadow-xl shadow-emerald-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Play className="h-5 w-5 fill-slate-950" />
                開啟棒球資安人生（重生至 10 歲少棒隊）
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
