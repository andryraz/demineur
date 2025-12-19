import { useState } from "react";
import { View } from "react-native";

import BackgroundMusic from "@/components/BackgroundMusic";
import GameScreen from "./GameScreen";
import HelpScreen from "./HelpScreen";
import MenuScreen from "./MenuScreen";
import OptionsScreen from "./OptionsScreen";

export default function Index() {
  const [screen, setScreen] = useState<
    "menu" | "game" | "help" | "options"
  >("menu");

  return (
    <View style={{ flex: 1 }}>
      <BackgroundMusic />

      {screen === "menu" && (
        <MenuScreen onNavigate={setScreen} />
      )}

      {screen === "game" && (
        <GameScreen onBack={() => setScreen("menu")} />
      )}

      {screen === "help" && (
        <HelpScreen onBack={() => setScreen("menu")} />
      )}

      {screen === "options" && (
        <OptionsScreen onBack={() => setScreen("menu")} />
      )}
    </View>
  );
}
