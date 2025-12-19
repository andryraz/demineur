import { Box } from "@/components/box";
import { useSettingsStore } from "@/store/useSettingsStore";
import { indexStyles } from "@/styles/index-styles";
import { createBoard } from "@/utilities/create-board";
import { difficultyConfig } from "@/utilities/difficulty-config";
import { useState } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from "react-native";

export default function GameScreen({ onBack }: any) {
  const difficulty = useSettingsStore((state) => state.difficulty);
  const { size, bombs } = difficultyConfig[difficulty];

  const [board, setBoard] = useState(() =>
    createBoard(size, bombs)
  );

  const [gameOver, setGameOver] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const vibrationEnabled = useSettingsStore(
    (state) => state.vibrationEnabled
  );

  const revealRecursive = (tempBoard: any, r: number, c: number) => {
    if (tempBoard[r][c].revealed) return;

    tempBoard[r][c].revealed = true;

    if (tempBoard[r][c].adjacent === 0) {
      const dirs = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],          [0, 1],
        [1, -1],  [1, 0], [1, 1],
      ];

      dirs.forEach(([dr, dc]) => {
        const nr = r + dr;
        const nc = c + dc;
        if (tempBoard[nr]?.[nc] && !tempBoard[nr][nc].isBomb) {
          revealRecursive(tempBoard, nr, nc);
        }
      });
    }
  };

  const handlePress = (r: number, c: number) => {
    if (gameOver) return;

    const tempBoard = board.map(row =>
      row.map(cell => ({ ...cell }))
    );

    const cell = tempBoard[r][c];

    if (cell.isBomb) {
      if (vibrationEnabled) {
        Vibration.vibrate(300);
      }
      setGameOver(true);
      setShowAll(true);
      setBoard(tempBoard);
      return;
    }

    revealRecursive(tempBoard, r, c);
    setBoard(tempBoard);
  };

  return (
    <View style={indexStyles.container}>
      <TouchableOpacity onPress={onBack}>
        <Text style={{ color: "#1bb5fc", marginBottom: 10 }}>
          ← Retour au menu
        </Text>
      </TouchableOpacity>

      <ScrollView
        horizontal
        contentContainerStyle={{ alignItems: "center" }}
        minimumZoomScale={1}
        maximumZoomScale={2}
      >
        <ScrollView
          minimumZoomScale={1}
          maximumZoomScale={2}
        >
          {board.map((row, r) => (
            <View key={r} style={indexStyles.horizontalView}>
              {row.map((cell, c) => (
                <Box
                  key={`${r}-${c}`}
                  cell={cell}
                  index1={r}
                  index2={c}
                  onPress={handlePress}
                  showAll={showAll}
                />
              ))}
            </View>
          ))}
        </ScrollView>
      </ScrollView>
      {gameOver && (
        <Text
          style={{
            color: "red",
            marginTop: 10,
            fontWeight: "bold",
          }}
        >
          GAME OVER
        </Text>
      )}
    </View>
  );
}
