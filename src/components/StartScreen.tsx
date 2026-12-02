import React, { useMemo, useState } from 'react';
import { BookOpen, Dices, Play } from 'lucide-react';
import { POSITIONS } from '../data/stages';
import { TALENTS } from '../data/talents';
import { PlayerStats, PositionId, Talent, TalentRarity } from '../types/game';

interface StartScreenProps {
  onStart: (
    playerName: string,
    positionId: PositionId,
    talents: Talent[],
    initialStats: PlayerStats
  ) => void;
  onOpenHandbook: () => void;
}

const RARITY_STYLES: Record<TalentRarity, string> = {
  SSR: 'border-amber-400/70 bg-amber-500/10',
  SR: 'border-violet-400/70 bg-violet-500/10',
  R: 'border-sky-400/70 bg-sky-500/10',
  N: 'border-slate-600 bg-slate-800/70',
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
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const canStart = playerName.trim().length > 0 && selectedTalentIds.length === 3;

  return (
    <div className="flex min-h-screen items-center justify-center bg-stadium-grid px-4 py-8">
      <div className="w-full max-w-2xl space-y-5">
        {/* Clean Minimal Header */}
        <header className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              ⚾ 棒球人生重開模擬器
            </h1>
            <p className="mt-1 text-sm text-emerald-300/90">
              教育現場資安與隱私 × 國小少棒到 MLB
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenHandbook}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2 text-xs font-bold text-slate-200 transition hover:border-emerald-400/60 hover:text-emerald-300"
          >
            <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
            題庫手冊
          </button>
        </header>

        {/* Single Clean Setup Card */}
        <main className="space-y-6 rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl sm:p-7">
          {/* Name & Position */}
          <div className="grid gap-4 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <label className="mb-1.5 block text-xs font-bold text-slate-400">球員姓名</label>
              <input
                type="text"
                maxLength={14}
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="輸入名字"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm font-bold text-white outline-none transition focus:border-emerald-400"
              />
            </div>

            <div className="sm:col-span-7">
              <label className="mb-1.5 block text-xs font-bold text-slate-400">守備位置</label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {POSITIONS.map((pos) => {
                  const active = pos.id === positionId;
                  return (
                    <button
                      key={pos.id}
                      type="button"
                      onClick={() => setPositionId(pos.id)}
                      className={`rounded-xl border px-2 py-2 text-center transition ${
                        active
                          ? 'border-emerald-400 bg-emerald-500/15 text-white'
                          : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <div className="font-mono-num text-[11px] font-black text-emerald-400">
                        {pos.english}
                      </div>
                      <div className="text-xs font-bold">{pos.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Talent Draft */}
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300">
                選擇天賦{' '}
                <span className="font-mono-num text-emerald-400">
                  ({selectedTalentIds.length}/3)
                </span>
              </span>
              <button
                type="button"
                onClick={handleReroll}
                className="inline-flex items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/10 px-2.5 py-1 text-xs font-bold text-amber-300 transition hover:bg-amber-500/20"
              >
                <Dices className="h-3.5 w-3.5" />
                重抽
              </button>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {rolledTalents.map((talent) => {
                const selected = selectedTalentIds.includes(talent.id);
                return (
                  <button
                    key={talent.id}
                    type="button"
                    onClick={() => toggleTalent(talent.id)}
                    className={`rounded-xl border p-3 text-left transition ${
                      selected
                        ? `${RARITY_STYLES[talent.rarity]} ring-1 ring-emerald-400`
                        : 'border-slate-800 bg-slate-950/60 opacity-65 hover:opacity-100'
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
                    <div className="mt-1 text-[11px] text-emerald-300/90">
                      {talent.effectSummary}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact Initial Stats + Start Button */}
          <div className="space-y-4 border-t border-slate-800 pt-5">
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { label: '⚾ 球技', value: previewStats.skill },
                { label: '🛡️ 資安', value: previewStats.cyber },
                { label: '🌟 名譽', value: previewStats.reputation },
                { label: '🧠 心理', value: previewStats.mentality },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-slate-800 bg-slate-950/70 py-2"
                >
                  <div className="text-[11px] text-slate-400">{s.label}</div>
                  <div className="font-mono-num mt-0.5 text-base font-black text-white">
                    {s.value}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              disabled={!canStart}
              onClick={() =>
                onStart(playerName.trim(), positionId, selectedTalents, previewStats)
              }
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-6 py-3.5 text-base font-black text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Play className="h-4 w-4 fill-slate-950" />
              重生 10 歲・開始棒球人生
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};
