export type TimeControl =
  | { mode: "none" }
  | { mode: "increment"; seconds: number }
  | { mode: "delay"; seconds: number };

export type Player = {
  id: string;
  name: string;
  remainingMs: number;
  eliminated: boolean;
};

export type GameStatus = "setup" | "running" | "paused" | "finished";

export type GameState = {
  status: GameStatus;
  players: Player[];
  activeIndex: number;
  timeControl: TimeControl;
  delayRemainingMs: number;
  lastTickAtMs: number;
};

export type SetupConfig = {
  playerCount: 2 | 3 | 4;
  baseTimeMs: number;
  timeControl: TimeControl;
  playerNames: string[];
};
