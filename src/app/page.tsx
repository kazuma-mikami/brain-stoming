"use client";

import ThemeInput from "@/components/ThemeInput";
import SessionView from "@/components/SessionView";
import { useBrainstormSession } from "@/hooks/useBrainstormSession";

export default function Home() {
  const { session, startSession, reset } = useBrainstormSession();

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🧠</span>
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                三部屋ブレインストーミング
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                ディズニーのクリエイティブ戦略 — ドリーマー × 批評家 × 現実家
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Input section */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 mb-6">
          <ThemeInput
            onStart={startSession}
            isRunning={session.isRunning}
            onReset={reset}
          />
        </div>

        {/* How it works (only shown before starting) */}
        {session.rounds.length === 0 && !session.error && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[
              {
                icon: "🌈",
                title: "ドリーマー",
                desc: "制約を無視して、最も大胆で革新的なアイデアを自由に発想します。",
                color: "border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800",
              },
              {
                icon: "🔍",
                title: "批評家",
                desc: "ドリーマーのアイデアを鋭く分析し、問題点・リスクを明らかにします。",
                color: "border-slate-200 bg-slate-50 dark:bg-slate-950/20 dark:border-slate-700",
              },
              {
                icon: "⚙️",
                title: "現実家",
                desc: "両者の視点を統合し、実行可能な洗練されたプランを策定します。",
                color: "border-emerald-200 bg-emerald-50 dark:bg-emerald-950/20 dark:border-emerald-800",
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`rounded-xl border p-4 ${item.color}`}
              >
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="font-bold text-sm mb-1">{item.title}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">{item.desc}</div>
              </div>
            ))}
          </div>
        )}

        {/* Session output */}
        <SessionView
          rounds={session.rounds}
          isRunning={session.isRunning}
          isComplete={session.isComplete}
          error={session.error}
        />
      </div>
    </main>
  );
}
