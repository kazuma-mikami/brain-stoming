"use client";

import { useCallback, useRef, useState } from "react";
import { AgentRole, BrainstormEvent, RoundState, SessionState } from "@/lib/types";

const initialRoleState = () => ({ content: "", status: "idle" as const });

function createInitialRound(round: number): RoundState {
  return {
    round,
    dreamer: initialRoleState(),
    critic: initialRoleState(),
    realist: initialRoleState(),
  };
}

export function useBrainstormSession() {
  const [session, setSession] = useState<SessionState>({
    rounds: [],
    isRunning: false,
    isComplete: false,
    error: null,
  });

  const abortRef = useRef<AbortController | null>(null);

  const startSession = useCallback(async (theme: string, iterations: number) => {
    abortRef.current?.abort();
    const abort = new AbortController();
    abortRef.current = abort;

    setSession({
      rounds: [],
      isRunning: true,
      isComplete: false,
      error: null,
    });

    try {
      const response = await fetch("/api/brainstorm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme, iterations }),
        signal: abort.signal,
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error ?? "APIエラーが発生しました");
      }

      const reader = response.body!.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split("\n\n");
        buffer = parts.pop() ?? "";

        for (const part of parts) {
          const line = part.trim();
          if (!line.startsWith("data:")) continue;
          const json = line.slice("data:".length).trim();
          if (!json) continue;

          let event: BrainstormEvent;
          try {
            event = JSON.parse(json);
          } catch {
            continue;
          }

          handleEvent(event);
        }
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setSession((prev) => ({
        ...prev,
        isRunning: false,
        error: err instanceof Error ? err.message : "予期しないエラーが発生しました",
      }));
    }

    function handleEvent(event: BrainstormEvent) {
      switch (event.type) {
        case "round_start":
          setSession((prev) => ({
            ...prev,
            rounds: [...prev.rounds, createInitialRound(event.round)],
          }));
          break;

        case "agent_start":
          setSession((prev) =>
            updateRound(prev, event.round, event.role, { status: "streaming" })
          );
          break;

        case "agent_delta":
          setSession((prev) =>
            updateRound(prev, event.round, event.role, (role) => ({
              content: role.content + event.delta,
            }))
          );
          break;

        case "agent_complete":
          setSession((prev) =>
            updateRound(prev, event.round, event.role, { status: "complete" })
          );
          break;

        case "session_complete":
          setSession((prev) => ({ ...prev, isRunning: false, isComplete: true }));
          break;

        case "error":
          setSession((prev) => ({
            ...prev,
            isRunning: false,
            error: event.message,
          }));
          break;
      }
    }
  }, []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setSession({
      rounds: [],
      isRunning: false,
      isComplete: false,
      error: null,
    });
  }, []);

  return { session, startSession, reset };
}

type RoleUpdate =
  | Partial<{ content: string; status: "idle" | "streaming" | "complete" }>
  | ((prev: { content: string; status: "idle" | "streaming" | "complete" }) => Partial<{ content: string; status: "idle" | "streaming" | "complete" }>);

function updateRound(
  state: SessionState,
  round: number,
  role: AgentRole,
  update: RoleUpdate
): SessionState {
  return {
    ...state,
    rounds: state.rounds.map((r) => {
      if (r.round !== round) return r;
      const current = r[role];
      const patch = typeof update === "function" ? update(current) : update;
      return { ...r, [role]: { ...current, ...patch } };
    }),
  };
}
