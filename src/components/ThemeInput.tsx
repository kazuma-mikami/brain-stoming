"use client";

import { FormEvent, useState } from "react";

interface ThemeInputProps {
  onStart: (theme: string, iterations: number) => void;
  isRunning: boolean;
  onReset: () => void;
}

export default function ThemeInput({ onStart, isRunning, onReset }: ThemeInputProps) {
  const [theme, setTheme] = useState("");
  const [iterations, setIterations] = useState(3);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!theme.trim() || isRunning) return;
    onStart(theme.trim(), iterations);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
          ブレインストーミングのテーマ
        </label>
        <textarea
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          placeholder="例: 未来の教育システム、リモートワーク時代の新しいオフィス空間、持続可能な都市交通..."
          disabled={isRunning}
          rows={2}
          className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            ラウンド数:
          </label>
          <select
            value={iterations}
            onChange={(e) => setIterations(Number(e.target.value))}
            disabled={isRunning}
            className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}回
              </option>
            ))}
          </select>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            ({iterations}ラウンド × 3エージェント)
          </span>
        </div>

        <div className="flex gap-2 ml-auto">
          {isRunning && (
            <button
              type="button"
              onClick={onReset}
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              停止
            </button>
          )}
          <button
            type="submit"
            disabled={isRunning || !theme.trim()}
            className="px-6 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isRunning ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">⟳</span> 実行中...
              </span>
            ) : (
              "開始する →"
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
