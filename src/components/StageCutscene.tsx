import React, { useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { StageInfo } from '../types/game';

interface StageCutsceneProps {
  stage: StageInfo;
  playerName: string;
  isFirstStage: boolean;
  onContinue: () => void;
}

const STAGE_GRADIENTS: Record<number, string> = {
  1: 'from-emerald-500 to-teal-500',
  2: 'from-sky-500 to-blue-600',
  3: 'from-amber-500 to-orange-500',
  4: 'from-violet-500 to-indigo-600',
  5: 'from-rose-500 to-pink-600',
  6: 'from-amber-400 via-yellow-500 to-orange-500',
};

export const StageCutscene: React.FC<StageCutsceneProps> = ({
  stage,
  playerName,
  isFirstStage,
  onContinue,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onContinue();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onContinue]);

  const gradient = STAGE_GRADIENTS[stage.index] ?? STAGE_GRADIENTS[1];

  return (
    <div
      onClick={onContinue}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-slate-900/45 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-stage-zoom relative w-full max-w-lg overflow-hidden rounded-[2rem] border-2 border-white bg-white/95 p-7 text-center shadow-2xl"
      >
        {/* Flying Baseball Animation */}
        <div className="pointer-events-none relative mx-auto mb-3 flex h-16 w-48 items-center justify-center overflow-visible">
          <div className="animate-ball-arc text-4xl drop-shadow-md">⚾</div>
        </div>

        {/* Stage Level Pill */}
        <div
          className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${gradient} px-4 py-1.5 text-xs font-black tracking-wider text-white shadow-md`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {isFirstStage ? 'CAREER START' : `STAGE UP! 晉級第 ${stage.index} 階段`}
        </div>

        {/* Huge Stage Name */}
        <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          {stage.shortName}
        </h2>
        <div className="mt-1.5 flex items-center justify-center gap-2 text-sm font-bold text-slate-500">
          <span className="font-mono-num rounded-md bg-slate-100 px-2 py-0.5 text-slate-700">
            {stage.ageRange}
          </span>
          <span>·</span>
          <span>{stage.league}</span>
        </div>

        {/* Topic Mission Box */}
        <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/80 px-4 py-3.5">
          <div className="text-[11px] font-black tracking-wider text-emerald-700">
            {playerName} 的本階段資安試煉
          </div>
          <div className="mt-1 text-base font-black text-slate-900">{stage.topicTitle}</div>
        </div>

        {/* Auto-advance progress bar */}
        <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div className={`animate-progress-fill h-full rounded-full bg-gradient-to-r ${gradient}`} />
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-black text-white transition hover:bg-slate-700"
        >
          踏上球場
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
