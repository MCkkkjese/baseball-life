import { useMemo, useState } from 'react';
import { EndingScreen } from './components/EndingScreen';
import { GameScreen } from './components/GameScreen';
import { HandbookModal } from './components/HandbookModal';
import { StageCutscene } from './components/StageCutscene';
import { StartScreen } from './components/StartScreen';
import { evaluateEnding } from './data/endings';
import { pickQuestionsForStage } from './data/questions';
import { POSITIONS, STAGES } from './data/stages';
import { YEAR_LIFE_EVENTS } from './data/yearLifeEvents';
import {
  AnsweredRecord,
  LifeLogEntry,
  PlayerStats,
  PositionId,
  QuizQuestion,
  StageId,
  StageInfo,
  StatDelta,
  Talent,
} from './types/game';
import { gameSound } from './utils/sound';

type Phase = 'start' | 'playing' | 'ending';
type TurnStep = 'life_event' | 'crisis';

const QUESTIONS_PER_STAGE = 3;

const clamp = (val: number) => Math.max(0, Math.min(100, Math.round(val)));

function applyDelta(stats: PlayerStats, delta: StatDelta): PlayerStats {
  return {
    skill: clamp(stats.skill + (delta.skill ?? 0)),
    cyber: clamp(stats.cyber + (delta.cyber ?? 0)),
    reputation: clamp(stats.reputation + (delta.reputation ?? 0)),
    mentality: clamp(stats.mentality + (delta.mentality ?? 0)),
  };
}

export function App() {
  const [phase, setPhase] = useState<Phase>('start');
  const [handbookOpen, setHandbookOpen] = useState(false);
  const [cutsceneStage, setCutsceneStage] = useState<StageInfo | null>(null);
  const [muted, setMuted] = useState(false);

  // Player Profile
  const [playerName, setPlayerName] = useState('陳大谷');
  const [positionId, setPositionId] = useState<PositionId>('pitcher');
  const [talents, setTalents] = useState<Talent[]>([]);

  // Game State
  const [stats, setStats] = useState<PlayerStats>({
    skill: 35,
    cyber: 35,
    reputation: 35,
    mentality: 35,
  });
  const [stageIdx, setStageIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [turnStep, setTurnStep] = useState<TurnStep>('life_event');
  const [stageQuestionsMap, setStageQuestionsMap] = useState<Record<StageId, QuizQuestion[]>>(
    {} as Record<StageId, QuizQuestion[]>
  );
  const [selectedOptionId, setSelectedOptionId] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [lastDelta, setLastDelta] = useState<StatDelta | null>(null);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [logs, setLogs] = useState<LifeLogEntry[]>([]);
  const [records, setRecords] = useState<AnsweredRecord[]>([]);
  const [earlyFailReason, setEarlyFailReason] = useState<'cyber' | 'reputation' | undefined>(
    undefined
  );

  const position = useMemo(
    () => POSITIONS.find((p) => p.id === positionId) ?? POSITIONS[0],
    [positionId]
  );

  const currentStage = STAGES[stageIdx] ?? STAGES[0];
  const currentStageQuestions = stageQuestionsMap[currentStage.id] ?? [];
  const currentQuestion = currentStageQuestions[questionIdx];
  const currentYearEvent =
    YEAR_LIFE_EVENTS[currentStage.id][questionIdx] ?? YEAR_LIFE_EVENTS[currentStage.id][0];

  const handleToggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      gameSound.muted = next;
      return next;
    });
  };

  const handleStart = (
    name: string,
    posId: PositionId,
    chosenTalents: Talent[],
    initialStats: PlayerStats
  ) => {
    const map = {} as Record<StageId, QuizQuestion[]>;
    STAGES.forEach((stage) => {
      map[stage.id] = pickQuestionsForStage(stage.id, QUESTIONS_PER_STAGE);
    });

    const firstStage = STAGES[0];
    const firstEvent = YEAR_LIFE_EVENTS[firstStage.id][0];
    const statsAfterFirstEvent = applyDelta(initialStats, firstEvent.delta);

    gameSound.playStageUp();

    setPlayerName(name);
    setPositionId(posId);
    setTalents(chosenTalents);
    setStats(statsAfterFirstEvent);
    setStageQuestionsMap(map);
    setStageIdx(0);
    setQuestionIdx(0);
    setTurnStep('life_event');
    setSelectedOptionId(null);
    setLastDelta(firstEvent.delta);
    setStreak(0);
    setMaxStreak(0);
    setRecords([]);
    setEarlyFailReason(undefined);
    setLogs([
      {
        id: `life-${firstEvent.age}`,
        age: firstEvent.age,
        stageId: firstStage.id,
        stageName: firstEvent.gradeLabel,
        type: 'flavor',
        title: `${firstEvent.emoji} ${firstEvent.title}`,
        summary: firstEvent.story,
        delta: firstEvent.delta,
      },
    ]);
    setPhase('playing');
    setCutsceneStage(firstStage);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleProceedToCrisis = () => {
    gameSound.playYearTurn();
    setLastDelta(null);
    setTurnStep('crisis');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (optionId: 'A' | 'B' | 'C' | 'D') => {
    if (selectedOptionId !== null || !currentQuestion) return;

    const isCorrect = optionId === currentQuestion.correctOptionId;
    setSelectedOptionId(optionId);

    const computedDelta: StatDelta = {};
    if (isCorrect) {
      gameSound.playHomeRun();
      const extraSkill = talents.reduce((acc, t) => acc + (t.correctSkillBonus ?? 0), 0);
      const extraCyber = talents.reduce((acc, t) => acc + (t.correctCyberBonus ?? 0), 0);
      const extraRep = talents.reduce((acc, t) => acc + (t.correctRepBonus ?? 0), 0);
      const streakBonus = streak >= 2 ? 2 : 0;

      computedDelta.skill = (currentQuestion.reward.skill ?? 0) + extraSkill + streakBonus;
      computedDelta.cyber = (currentQuestion.reward.cyber ?? 0) + extraCyber;
      computedDelta.reputation = (currentQuestion.reward.reputation ?? 0) + extraRep;
      computedDelta.mentality = currentQuestion.reward.mentality ?? 0;

      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setMaxStreak((prev) => Math.max(prev, nextStreak));
    } else {
      gameSound.playStrikeOut();
      const reduction = Math.min(
        0.55,
        talents.reduce((acc, t) => acc + (t.wrongPenaltyReduction ?? 0), 0)
      );
      const factor = 1 - reduction;

      computedDelta.skill = currentQuestion.penalty.skill
        ? Math.round(currentQuestion.penalty.skill * factor)
        : 0;
      computedDelta.cyber = currentQuestion.penalty.cyber
        ? Math.round(currentQuestion.penalty.cyber * factor)
        : 0;
      computedDelta.reputation = currentQuestion.penalty.reputation
        ? Math.round(currentQuestion.penalty.reputation * factor)
        : 0;
      computedDelta.mentality = currentQuestion.penalty.mentality
        ? Math.round(currentQuestion.penalty.mentality * factor)
        : 0;

      setStreak(0);
    }

    const nextStats = applyDelta(stats, computedDelta);
    setStats(nextStats);
    setLastDelta(computedDelta);

    setRecords((prev) => [
      ...prev,
      {
        question: currentQuestion,
        selectedOptionId: optionId,
        isCorrect,
        age: currentYearEvent.age,
      },
    ]);

    setLogs((prev) => [
      {
        id: `q-${currentQuestion.id}-${Date.now()}`,
        age: currentYearEvent.age,
        stageId: currentStage.id,
        stageName: currentYearEvent.gradeLabel,
        type: 'quiz_result',
        isCorrect,
        questionId: currentQuestion.id,
        title: isCorrect
          ? `💥 全壘打！化解「${currentQuestion.categoryTag}」`
          : `💨 三振失分：「${currentQuestion.categoryTag}」`,
        summary: currentQuestion.keyTakeaway,
        delta: computedDelta,
      },
      ...prev,
    ]);
  };

  const enterYearEvent = (nextStageObj: StageInfo, nextQIdx: number, triggerCutscene: boolean) => {
    const nextEvent = YEAR_LIFE_EVENTS[nextStageObj.id][nextQIdx];
    if (nextEvent) {
      setStats((prev) => applyDelta(prev, nextEvent.delta));
      setLastDelta(nextEvent.delta);
      setLogs((prev) => [
        {
          id: `life-${nextEvent.age}-${Date.now()}`,
          age: nextEvent.age,
          stageId: nextStageObj.id,
          stageName: nextEvent.gradeLabel,
          type: 'flavor',
          title: `${nextEvent.emoji} ${nextEvent.title}`,
          summary: nextEvent.story,
          delta: nextEvent.delta,
        },
        ...prev,
      ]);
    }
    setQuestionIdx(nextQIdx);
    setTurnStep('life_event');
    setSelectedOptionId(null);
    if (triggerCutscene) {
      gameSound.playStageUp();
      setCutsceneStage(nextStageObj);
    } else {
      gameSound.playYearTurn();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextTurn = () => {
    if (stats.cyber <= 0) {
      setEarlyFailReason('cyber');
      setPhase('ending');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (stats.reputation <= 0) {
      setEarlyFailReason('reputation');
      setPhase('ending');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (questionIdx + 1 < currentStageQuestions.length) {
      enterYearEvent(currentStage, questionIdx + 1, false);
    } else if (stageIdx + 1 < STAGES.length) {
      const nextStage = STAGES[stageIdx + 1];
      setStageIdx(stageIdx + 1);
      enterYearEvent(nextStage, 0, true);
    } else {
      gameSound.playStageUp();
      setPhase('ending');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRestart = () => {
    setPhase('start');
    setCutsceneStage(null);
    setSelectedOptionId(null);
    setLastDelta(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const accuracy =
    records.length > 0 ? records.filter((r) => r.isCorrect).length / records.length : 0;

  const ending = useMemo(
    () => evaluateEnding(stats, accuracy, earlyFailReason),
    [stats, accuracy, earlyFailReason]
  );

  const stadiumBgUrl = `${import.meta.env.BASE_URL}stadium-bg.jpg`;

  return (
    <div className="relative min-h-screen">
      {/* Full-bleed Sunlit Baseball Stadium Background */}
      <div
        className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${stadiumBgUrl})` }}
      />
      {/* Bright White Airy Overlay */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-white/55 via-white/40 to-white/65" />

      {phase === 'start' && (
        <StartScreen
          onStart={handleStart}
          onOpenHandbook={() => setHandbookOpen(true)}
        />
      )}

      {phase === 'playing' && currentQuestion && currentYearEvent && (
        <GameScreen
          playerName={playerName}
          position={position}
          talents={talents}
          stats={stats}
          lastDelta={lastDelta}
          currentStage={currentStage}
          questionIndexInStage={questionIdx}
          totalQuestionsInStage={currentStageQuestions.length}
          yearEvent={currentYearEvent}
          turnStep={turnStep}
          currentQuestion={currentQuestion}
          selectedOptionId={selectedOptionId}
          streak={streak}
          logs={logs}
          muted={muted}
          onToggleMute={handleToggleMute}
          onProceedToCrisis={handleProceedToCrisis}
          onSelectOption={handleSelectOption}
          onNextTurn={handleNextTurn}
          onOpenHandbook={() => setHandbookOpen(true)}
          onRestart={handleRestart}
        />
      )}

      {phase === 'ending' && (
        <EndingScreen
          playerName={playerName}
          position={position}
          talents={talents}
          stats={stats}
          ending={ending}
          records={records}
          maxStreak={maxStreak}
          onRestart={handleRestart}
          onOpenHandbook={() => setHandbookOpen(true)}
        />
      )}

      {cutsceneStage && (
        <StageCutscene
          stage={cutsceneStage}
          playerName={playerName}
          isFirstStage={cutsceneStage.index === 1}
          onContinue={() => setCutsceneStage(null)}
        />
      )}

      <HandbookModal isOpen={handbookOpen} onClose={() => setHandbookOpen(false)} />
    </div>
  );
}

export default App;
