import { useSettingsStore } from "@/store/useSettingsStore";
import { Audio } from "expo-av";
import { useEffect } from "react";

let sound: Audio.Sound | null = null;

export const playBackgroundMusic = async () => {
  if (!sound) return;

  try {
    await sound.playAsync();
  } catch (e) {
    console.log("Lecture audio bloquée (normal)", e);
  }
};

export default function BackgroundMusic() {
  const volume = useSettingsStore((state) => state.volume);

  useEffect(() => {
    const initAudio = async () => {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: false,
        playsInSilentModeIOS: true,
      });

      const result = await Audio.Sound.createAsync(
        require("@/assets/sound.mp3"),
        {
          isLooping: true,
          volume,
          shouldPlay: false,
        }
      );

      sound = result.sound;
    };

    initAudio();

    return () => {
      sound?.unloadAsync();
      sound = null;
    };
  }, []);

  useEffect(() => {
    sound?.setVolumeAsync(volume);
  }, [volume]);

  return null;
}
