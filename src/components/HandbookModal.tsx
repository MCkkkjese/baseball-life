import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Eye, EyeOff, Scale, ShieldAlert, X } from 'lucide-react';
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-800 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">教育現場資安與隱私：大學進階題庫手冊</h2>
              <p className="text-xs text-slate-400">
                共 6 大階段、24 題大學／國考等級情境題與台灣法規標準對照
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            aria-label="關閉手冊"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Stage Tabs */}
        <div className="flex shrink-0 gap-2 overflow-x-auto border-b border-slate-800 bg-slate-950/60 px-6 py-3">
          {STAGES.map((stage) => {
            const active = stage.id === activeStage;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStage(stage.id)}
                className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                0{stage.index}. {stage.shortName}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {/* Stage Summary Card */}
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
            <div className="text-xs font-bold text-emerald-400">
              {currentStage.name}（{currentStage.ageRange}）
            </div>
            <h3 className="mt-1 text-base font-black text-white">{currentStage.topicTitle}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {currentStage.topicSubtitle}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {currentStage.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-md border border-emerald-500/30 bg-slate-950/70 px-2 py-0.5 text-[11px] font-medium text-emerald-300"
                >
                  # {kw}
                </span>
              ))}
            </div>
          </div>

          {/* Questions List */}
          <div className="space-y-4">
            {stageQuestions.map((q, idx) => {
              const revealed = !!revealedIds[q.id];
              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-slate-800 bg-slate-950/65 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-num rounded bg-slate-800 px-2 py-0.5 text-xs font-bold text-slate-200">
                        Q{idx + 1}
                      </span>
                      <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                        {q.difficulty}
                      </span>
                      <span className="rounded bg-sky-500/15 px-2 py-0.5 text-[11px] font-bold text-sky-300">
                        {q.categoryTag}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleReveal(q.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-bold text-slate-200 transition hover:border-emerald-400/50 hover:text-emerald-300"
                    >
                      {revealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {revealed ? '隱藏詳解' : '查看正解與法規解析'}
                    </button>
                  </div>

                  <h4 className="mt-3 text-sm font-bold text-white">{q.scenarioTitle}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {q.baseballContext}
                  </p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-slate-100">
                    {q.question}
                  </p>

                  <div className="mt-3 grid gap-2">
                    {q.options.map((opt) => {
                      const isCorrect = opt.id === q.correctOptionId;
                      return (
                        <div
                          key={opt.id}
                          className={`rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                            revealed && isCorrect
                              ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-100'
                              : 'border-slate-800 bg-slate-900/70 text-slate-300'
                          }`}
                        >
                          <span className="font-mono-num mr-2 font-bold text-slate-400">
                            ({opt.id})
                          </span>
                          {opt.text}
                          {revealed && isCorrect && (
                            <CheckCircle2 className="ml-2 inline h-4 w-4 text-emerald-400" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {revealed && (
                    <div className="mt-4 space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/90 p-4 text-xs">
                      <div className="leading-relaxed text-slate-200">
                        <span className="font-bold text-emerald-400">【進階解析】</span>
                        {q.explanation}
                      </div>
                      <div className="flex items-start gap-2 text-amber-300">
                        <Scale className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>
                          <strong>法規／標準出處：</strong>
                          {q.legalOrStandardRef}
                        </span>
                      </div>
                      <div className="flex items-start gap-2 text-sky-300">
                        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>
                          <strong>核心考點：</strong>
                          {q.keyTakeaway}
                        </span>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
