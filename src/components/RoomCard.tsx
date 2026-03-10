"use client";

import { useEffect, useRef } from "react";
import { AgentRole, AgentStatus } from "@/lib/types";
import { AGENT_METADATA } from "@/lib/agents";

interface RoomCardProps {
  role: AgentRole;
  content: string;
  status: AgentStatus;
}

const ROOM_STYLES: Record<AgentRole, { bg: string; border: string; badge: string }> = {
  dreamer: {
    bg: "from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30",
    border: "border-amber-300 dark:border-amber-700",
    badge: "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200",
  },
  critic: {
    bg: "from-slate-50 to-blue-50 dark:from-slate-950/30 dark:to-blue-950/30",
    border: "border-slate-300 dark:border-slate-600",
    badge: "bg-slate-100 text-slate-800 dark:bg-slate-800/50 dark:text-slate-200",
  },
  realist: {
    bg: "from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30",
    border: "border-emerald-300 dark:border-emerald-700",
    badge: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200",
  },
};

const STATUS_LABELS: Record<AgentStatus, string> = {
  idle: "待機中",
  streaming: "思考中...",
  complete: "完了",
};

export default function RoomCard({ role, content, status }: RoomCardProps) {
  const meta = AGENT_METADATA[role];
  const styles = ROOM_STYLES[role];
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "streaming" && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [content, status]);

  return (
    <div
      className={`flex flex-col rounded-xl border bg-gradient-to-br ${styles.bg} ${styles.border} shadow-sm overflow-hidden`}
    >
      {/* Header */}
      <div className={`flex items-center justify-between px-4 py-3 border-b ${styles.border}`}>
        <div className="flex items-center gap-2">
          <span className="text-xl">{meta.icon}</span>
          <div>
            <div className="font-bold text-sm">{meta.label}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{meta.description}</div>
          </div>
        </div>
        <span
          className={`text-xs px-2 py-1 rounded-full font-medium ${styles.badge} ${
            status === "streaming" ? "animate-pulse" : ""
          }`}
        >
          {status === "complete" ? "✓ 完了" : STATUS_LABELS[status]}
        </span>
      </div>

      {/* Content */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 min-h-48 max-h-96 text-sm leading-relaxed"
      >
        {status === "idle" ? (
          <p className="text-gray-400 dark:text-gray-500 italic">前のエージェントの完了を待っています...</p>
        ) : content ? (
          <pre className="whitespace-pre-wrap font-sans text-gray-800 dark:text-gray-200">
            {content}
          </pre>
        ) : (
          <div className="flex items-center gap-2 text-gray-400">
            <span className="animate-spin">⟳</span>
            <span>生成中...</span>
          </div>
        )}
      </div>
    </div>
  );
}
