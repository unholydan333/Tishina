import { create } from 'zustand';
import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';

// Короткие зацикленные дорожки: по одной на категорию
const FILES = {
  'Дождь': require('../assets/sounds/rain.wav'),
  'Море': require('../assets/sounds/sea.wav'),
  'Лес': require('../assets/sounds/forest.wav'),
  'Белый шум': require('../assets/sounds/white.wav'),
  'Космос': require('../assets/sounds/space.wav'),
  'Музыка': require('../assets/sounds/music.wav'),
};

let player = null;

export const usePlayerStore = create((set, get) => ({
  playingId: null,
  volume: 60,

  play: (sound) => {
    get().stop();
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
    player = createAudioPlayer(FILES[sound.category] ?? FILES['Белый шум']);
    player.loop = true;
    player.volume = get().volume / 100;
    player.play();
    set({ playingId: sound.id });
  },

  stop: () => {
    player?.pause();
    player?.remove();
    player = null;
    set({ playingId: null });
  },

  setVolume: (value) => {
    const volume = Math.min(100, Math.max(0, value));
    if (player) player.volume = volume / 100;
    set({ volume });
  },
}));
