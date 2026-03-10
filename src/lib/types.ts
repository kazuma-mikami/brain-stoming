export type AgentRole = "dreamer" | "critic" | "realist";
export type AgentStatus = "idle" | "streaming" | "complete";

export interface RoleState {
  content: string;
  status: AgentStatus;
}

export interface RoundState {
  round: number;
  dreamer: RoleState;
  critic: RoleState;
  realist: RoleState;
}

export interface SessionState {
  rounds: RoundState[];
  isRunning: boolean;
  isComplete: boolean;
  error: string | null;
}

// SSE event types
export type BrainstormEvent =
  | { type: "round_start"; round: number; totalRounds: number }
  | { type: "agent_start"; round: number; role: AgentRole }
  | { type: "agent_delta"; round: number; role: AgentRole; delta: string }
  | { type: "agent_complete"; round: number; role: AgentRole; fullText: string }
  | { type: "session_complete" }
  | { type: "error"; message: string };
