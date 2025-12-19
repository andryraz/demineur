import { useSettingsStore } from "@/store/useSettingsStore";
import { Ionicons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import { Switch, Text, TouchableOpacity, View } from "react-native";

export default function OptionsScreen({ onBack }: any) {

  const store = useSettingsStore();

  const [tempVolume, setTempVolume] = useState(store.volume);
  const [tempVibration, setTempVibration] = useState(
    store.vibrationEnabled
  );
  const [tempDifficulty, setTempDifficulty] = useState(
    store.difficulty
  );

  const decreaseVolume = () => {
    setTempVolume(Math.max(0, tempVolume - 0.1));
  };

  const increaseVolume = () => {
    setTempVolume(Math.min(1, tempVolume + 0.1));
  };

  const muteVolume = () => {
    setTempVolume(0);
  };

  const saveSettings = () => {
    store.applySettings(
      tempVolume,
      tempVibration,
      tempDifficulty
    );
    onBack(); 
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        Options
      </Text>

      <Text style={{ marginTop: 20, marginBottom: 10 }}>
        Volume
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
  
        <TouchableOpacity
          onPress={decreaseVolume}
          style={{
            width: 44,
            height: 44,
            borderRadius: 10,
            backgroundColor: "#FFD966",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons name="remove" size={24} color="#000" />
        </TouchableOpacity>

        <Slider
          style={{ flex: 1, marginHorizontal: 10 }}
          minimumValue={0}
          maximumValue={1}
          value={tempVolume}
          onValueChange={setTempVolume}
        />

        <TouchableOpacity
          onPress={increaseVolume}
          style={{
            width: 44,
            height: 44,
            borderRadius: 10,
            backgroundColor: "#FFD966",
            justifyContent: "center",
            alignItems: "center",
            marginRight: 6,
          }}
        >
          <Ionicons name="add" size={24} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={muteVolume}
          style={{
            width: 44,
            height: 44,
            borderRadius: 10,
            backgroundColor: "#FFD966",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons
            name={
              tempVolume === 0
                ? "volume-mute"
                : "volume-high"
            }
            size={22}
            color="#000"
          />
        </TouchableOpacity>
      </View>

      <Text style={{ marginTop: 30, marginBottom: 10 }}>
        Vibration
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Ionicons
          name={
            tempVibration
              ? "phone-portrait"
              : "phone-portrait-outline"
          }
          size={28}
          color={tempVibration ? "#00B300" : "#999"}
        />

        <Switch
          value={tempVibration}
          onValueChange={setTempVibration}
        />
      </View>

      <Text style={{ marginTop: 30, marginBottom: 10 }}>
        Difficulté
      </Text>

      <Picker
        selectedValue={tempDifficulty}
        onValueChange={(value) =>
          setTempDifficulty(value)
        }
      >
        <Picker.Item label="Facile" value="easy" />
        <Picker.Item label="Medium" value="medium" />
        <Picker.Item label="Difficile" value="hard" />
      </Picker>

      <TouchableOpacity
        onPress={saveSettings}
        style={{
          marginTop: 40,
          padding: 15,
          backgroundColor: "#1bb5fc",
          borderRadius: 10,
        }}
      >
        <Text
          style={{
            color: "#fff",
            textAlign: "center",
            fontWeight: "bold",
            fontSize: 16,
          }}
        >
          Sauvegarder
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onBack} style={{ marginTop: 20 }}>
        <Text style={{ color: "#999" }}>
          ← Retour sans sauvegarder
        </Text>
      </TouchableOpacity>
    </View>
  );
}
