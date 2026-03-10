"use client";

import { RoundState } from "@/lib/types";

interface EvolutionTimelineProps {
  rounds: RoundState[];
}

export default function EvolutionTimeline({ rounds }: EvolutionTimelineProps) {
  const completedRounds = rounds.filter(
    (r) => r.realist.status === "complete" && r.realist.content
  );

  if (completedRounds.length === 0) return null;

  return (
    <div className="mt-8 p-6 rounded-xl border border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20">
      <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
        <span>💡</span>
        <span>アイデアの進化</span>
      </h2>
      <div className="flex flex-col md:flex-row gap-4 items-start">
        {completedRounds.map((round, idx) => (
          <div key={round.round} className="flex items-start gap-3 flex-1">
            {/* Card */}
            <div className="flex-1 rounded-lg border border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-900 p-4 shadow-sm">
              <div className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-2">
                ラウンド {round.round} の現実家プラン
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed line-clamp-4">
                {round.realist.content.slice(0, 200)}
                {round.realist.content.length > 200 ? "..." : ""}
              </p>
            </div>
            {/* Arrow (between cards) */}
            {idx < completedRounds.length - 1 && (
              <div className="hidden md:flex items-center pt-8 text-purple-400 text-xl flex-shrink-0">
                →
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
