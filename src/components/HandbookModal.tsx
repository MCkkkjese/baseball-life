import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Eye, EyeOff, X } from 'lucide-react';
import { ALL_QUESTIONS } from '../data/questions';
import { STAGES } from '../data/stages';
import { StageId } from '../types/game';

interface HandbookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HandbookModal: React.FC<HandbookModalProps> = ({ isOpen, onClose }) => {
  const [activeStage, setActiveStage] = useState<StageId>('elementary');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const currentStage = STAGES.find((s) => s.id === activeStage) ?? STAGES[0];
  const stageQuestions = ALL_QUESTIONS.filter((q) => q.stageId === activeStage);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white bg-white shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-emerald-600" />
            <h2 className="text-base font-black text-slate-900">教育資安圖鑑與題庫手冊（24 題）</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="關閉手冊"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Stage Tabs */}
        <div className="flex shrink-0 gap-1.5 overflow-x-auto border-b border-slate-100 bg-slate-50 px-5 py-3">
          {STAGES.map((stage) => {
            const active = stage.id === activeStage;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStage(stage.id)}
                className={`shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-black transition ${
                  active
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'bg-white text-slate-500 hover:text-slate-900'
                }`}
              >
                0{stage.index} {stage.shortName}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/50 p-5">
          <div className="rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-black text-emerald-800">
            本階段主題：{currentStage.topicTitle}
          </div>

          {stageQuestions.map((q, idx) => {
            const revealed = !!revealedIds[q.id];
            return (
              <article
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold">
                    <span className="font-mono-num text-slate-400">Q{idx + 1}</span>
                    <span className="rounded-md bg-sky-50 px-2 py-0.5 text-sky-700">
                      {q.categoryTag}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleReveal(q.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
                  >
                    {revealed ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                    {revealed ? '隱藏' : '看正解'}
                  </button>
                </div>

                <p className="mt-2 text-sm font-bold leading-relaxed text-slate-900">{q.question}</p>

                <div className="mt-2.5 space-y-1.5">
                  {q.options.map((opt) => {
                    const isCorrect = opt.id === q.correctOptionId;
                    return (
                      <div
                        key={opt.id}
                        className={`rounded-xl border px-3 py-2 text-xs leading-relaxed ${
                          revealed && isCorrect
                            ? 'border-emerald-400 bg-emerald-50 font-bold text-emerald-950'
                            : 'border-slate-200/80 bg-slate-50/70 text-slate-700'
                        }`}
                      >
                        <span className="font-mono-num mr-1.5 font-black text-slate-400">
                          ({opt.id})
                        </span>
                        {opt.text}
                        {revealed && isCorrect && (
                          <CheckCircle2 className="ml-1.5 inline h-3.5 w-3.5 text-emerald-600" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {revealed && (
                  <div className="mt-3 rounded-xl border border-emerald-100 bg-emerald-50/50 p-3 text-xs leading-relaxed text-slate-700">
                    <p className="font-bold text-emerald-800">{q.keyTakeaway}</p>
                    <p className="mt-1.5 text-slate-600">{q.explanation}</p>
                    <p className="mt-1.5 text-[11px] font-bold text-amber-700">
                      出處：{q.legalOrStandardRef}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
