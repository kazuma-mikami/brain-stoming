"use client";

import { useState } from "react";
import { RoundState } from "@/lib/types";
import RoomCard from "./RoomCard";

interface IterationPanelProps {
  roundState: RoundState;
  totalRounds: number;
  isCurrentRound: boolean;
}

export default function IterationPanel({
  roundState,
  totalRounds,
  isCurrentRound,
}: IterationPanelProps) {
  const [collapsed, setCollapsed] = useState(false);

  const isComplete =
    roundState.dreamer.status === "complete" &&
    roundState.critic.status === "complete" &&
    roundState.realist.status === "complete";

  const isActive = !isComplete || isCurrentRound;

  return (
    <div className="mb-6">
      {/* Round header */}
      <button
        onClick={() => setCollapsed((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span
            className={`w-3 h-3 rounded-full ${
              isComplete
                ? "bg-green-500"
                : isActive
                ? "bg-blue-500 animate-pulse"
                : "bg-gray-300"
            }`}
          />
          <span className="font-semibold text-sm">
            ラウンド {roundState.round} / {totalRounds}
          </span>
          {isComplete && (
            <span className="text-xs text-green-600 dark:text-green-400 font-medium">
              完了
            </span>
          )}
        </div>
        <span className="text-gray-400 text-sm">{collapsed ? "展開 ▼" : "折りたたむ ▲"}</span>
      </button>

      {/* Three rooms grid */}
      {!collapsed && (
        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
          <RoomCard
            role="dreamer"
            content={roundState.dreamer.content}
            status={roundState.dreamer.status}
          />
          <RoomCard
            role="critic"
            content={roundState.critic.content}
            status={roundState.critic.status}
          />
          <RoomCard
            role="realist"
            content={roundState.realist.content}
            status={roundState.realist.status}
          />
        </div>
      )}
    </div>
  );
}
