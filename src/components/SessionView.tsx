"use client";

import { RoundState } from "@/lib/types";
import IterationPanel from "./IterationPanel";
import EvolutionTimeline from "./EvolutionTimeline";

interface SessionViewProps {
  rounds: RoundState[];
  isRunning: boolean;
  isComplete: boolean;
  error: string | null;
}

export default function SessionView({
  rounds,
  isRunning,
  isComplete,
  error,
}: SessionViewProps) {
  if (error) {
    return (
      <div className="mt-6 p-4 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 text-sm">
        <strong>エラー:</strong> {error}
      </div>
    );
  }

  if (rounds.length === 0) {
    return (
      <div className="mt-12 text-center text-gray-400 dark:text-gray-500">
        <div className="text-5xl mb-4">🧠</div>
        <p className="text-lg font-medium">テーマを入力して「開始する」を押してください</p>
        <p className="text-sm mt-2">3つのAIエージェントが自動的にアイデアを発展させます</p>
      </div>
    );
  }

  const currentRound = isRunning ? rounds[rounds.length - 1]?.round ?? 1 : -1;

  return (
    <div className="mt-6">
      {rounds.map((round) => (
        <IterationPanel
          key={round.round}
          roundState={round}
          totalRounds={rounds.length}
          isCurrentRound={round.round === currentRound}
        />
      ))}

      {isComplete && (
        <div className="text-center py-4 text-green-600 dark:text-green-400 font-semibold text-sm">
          ✓ セッション完了 — すべてのラウンドが終了しました
        </div>
      )}

      <EvolutionTimeline rounds={rounds} />
    </div>
  );
}
