import { create } from "zustand";

type Difficulty = "easy" | "medium" | "hard";

type SettingsState = {
  volume: number;
  vibrationEnabled: boolean;
  difficulty: Difficulty;

  applySettings: (
    volume: number,
    vibration: boolean,
    difficulty: Difficulty
  ) => void;
};

export const useSettingsStore = create<SettingsState>((set) => ({
  volume: 1,
  vibrationEnabled: true,
  difficulty: "medium",

  applySettings: (volume, vibration, difficulty) =>
    set({
      volume,
      vibrationEnabled: vibration,
      difficulty,
    }),
}));

