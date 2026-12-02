import React, { useMemo, useState } from 'react';
import { BookOpen, Dices, Play, Sparkles } from 'lucide-react';
import { POSITIONS, STAGES } from '../data/stages';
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
  SSR: 'border-amber-400 bg-amber-50/90',
  SR: 'border-violet-400 bg-violet-50/90',
  R: 'border-sky-400 bg-sky-50/90',
  N: 'border-slate-300 bg-slate-50/90',
};

const RARITY_BADGE: Record<TalentRarity, string> = {
  SSR: 'bg-amber-400 text-amber-950',
  SR: 'bg-violet-500 text-white',
  R: 'bg-sky-500 text-white',
  N: 'bg-slate-400 text-white',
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
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl space-y-4">
        {/* Bright Game Title Banner */}
        <header className="flex items-center justify-between gap-3 rounded-3xl border border-white/80 bg-white/90 px-6 py-4 shadow-lg backdrop-blur-md">
          <div>
            <div className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black text-emerald-700">
              <Sparkles className="h-3 w-3" />
              教育現場資安與隱私 × 野球養成
            </div>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              ⚾ 棒球人生重開模擬器
            </h1>
          </div>
          <button
            type="button"
            onClick={onOpenHandbook}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm transition hover:border-emerald-400 hover:text-emerald-700"
          >
            <BookOpen className="h-3.5 w-3.5 text-emerald-600" />
            資安圖鑑
          </button>
        </header>

        {/* Compact Stage Road Preview */}
        <div className="flex items-center justify-between gap-1 overflow-x-auto rounded-2xl border border-white/80 bg-white/85 px-4 py-2.5 text-[11px] font-bold text-slate-600 shadow-sm backdrop-blur-md">
          {STAGES.map((stage, i) => (
            <React.Fragment key={stage.id}>
              <span
                className={`shrink-0 rounded-lg px-2 py-1 ${
                  i === 0
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : i === STAGES.length - 1
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-slate-100 text-slate-600'
                }`}
              >
                {stage.shortName}
              </span>
              {i < STAGES.length - 1 && <span className="text-slate-300">→</span>}
            </React.Fragment>
          ))}
        </div>

        {/* Main White Game Setup Card */}
        <main className="space-y-5 rounded-3xl border border-white/90 bg-white/92 p-5 shadow-xl backdrop-blur-md sm:p-7">
          {/* Name & Position */}
          <div className="grid gap-4 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <label className="mb-1.5 block text-xs font-black text-slate-500">球員登錄名</label>
              <input
                type="text"
                maxLength={14}
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="輸入名字"
                className="w-full rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2.5 text-sm font-black text-slate-900 outline-none transition focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-7">
              <label className="mb-1.5 block text-xs font-black text-slate-500">守備位置</label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {POSITIONS.map((pos) => {
                  const active = pos.id === positionId;
                  return (
                    <button
                      key={pos.id}
                      type="button"
                      onClick={() => setPositionId(pos.id)}
                      className={`rounded-xl border-2 px-2 py-2 text-center transition ${
                        active
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-sm'
                          : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-800'
                      }`}
                    >
                      <div className="font-mono-num text-[11px] font-black text-emerald-600">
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
              <span className="text-xs font-black text-slate-600">
                開局天賦抽卡{' '}
                <span className="font-mono-num text-emerald-600">
                  ({selectedTalentIds.length}/3)
                </span>
              </span>
              <button
                type="button"
                onClick={handleReroll}
                className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-black text-amber-700 transition hover:bg-amber-100"
              >
                <Dices className="h-3.5 w-3.5" />
                重抽天賦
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
                    className={`rounded-2xl border-2 p-3 text-left transition ${
                      selected
                        ? `${RARITY_STYLES[talent.rarity]} ring-2 ring-emerald-400/50 shadow-sm`
                        : 'border-slate-200 bg-slate-50/70 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-black text-slate-900">{talent.name}</span>
                      <span
                        className={`font-mono-num rounded-md px-1.5 py-0.5 text-[10px] font-black ${RARITY_BADGE[talent.rarity]}`}
                      >
                        {talent.rarity}
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] font-bold text-emerald-700">
                      {talent.effectSummary}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Initial Stats + Play CTA */}
          <div className="space-y-4 border-t border-slate-100 pt-4">
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { label: '⚾ 球技', value: previewStats.skill, color: 'text-emerald-600' },
                { label: '🛡️ 資安', value: previewStats.cyber, color: 'text-sky-600' },
                { label: '🌟 名譽', value: previewStats.reputation, color: 'text-amber-600' },
                { label: '🧠 心理', value: previewStats.mentality, color: 'text-violet-600' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/90 py-2"
                >
                  <div className="text-[11px] font-bold text-slate-500">{s.label}</div>
                  <div className={`font-mono-num mt-0.5 text-lg font-black ${s.color}`}>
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
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-4 text-base font-black text-white shadow-lg shadow-emerald-500/30 transition hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Play className="h-5 w-5 fill-white" />
              Play Ball！重生 10 歲加入少棒隊
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};
