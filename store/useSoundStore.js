import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import mockSounds from '../data/mockSounds';

const wait = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

export const useSoundStore = create(
  persist(
    (set, get) => ({
      sounds: mockSounds,
      favoriteIds: mockSounds.filter((item) => item.isFavorite).map((item) => item.id),
      selectedSoundId: 'sound-001',
      isLoading: false,
      error: null,

      loadSounds: async () => {
        set({ isLoading: true, error: null });
        try {
          await wait(600); // Имитация загрузки с сервера; сами данные доступны офлайн.
          set({ isLoading: false });
          return get().sounds;
        } catch (error) {
          set({ isLoading: false, error: error.message || 'Не удалось загрузить звуки' });
          throw error;
        }
      },

      addSound: async (sound) => {
        await wait(300);
        const id = sound.id || `sound-${Date.now()}`;
        const now = new Date().toISOString();
        const newSound = {
          durationMinutes: 30,
          description: '',
          category: 'Другое',
          categoryGroup: 'Другое',
          icon: 'musical-notes-outline',
          isFavorite: false,
          isPremium: false,
          priority: 'normal',
          status: 'draft',
          statusLabel: 'Черновик',
          statusHistory: [{ status: 'draft', label: 'Создано', date: now }],
          recording: {
            locationName: 'Не указано',
            coordinates: { latitude: null, longitude: null },
            recordedBy: 'Пользователь',
            contact: { name: '', email: '', phone: '' },
          },
          cover: { type: 'local-placeholder', uri: null, accent: '#164E63' },
          createdAt: now,
          updatedAt: now,
          ...sound,
          id,
        };
        set((state) => ({ sounds: [newSound, ...state.sounds] }));
        return newSound;
      },

      updateSound: async (id, fields) => {
        await wait(300);
        const now = new Date().toISOString();
        set((state) => ({
          sounds: state.sounds.map((sound) =>
            sound.id === id
              ? {
                  ...sound,
                  ...fields,
                  updatedAt: now,
                  statusHistory: fields.status && fields.status !== sound.status
                    ? [...(sound.statusHistory || []), {
                        status: fields.status,
                        label: fields.statusLabel || fields.status,
                        date: now,
                      }]
                    : sound.statusHistory,
                }
              : sound
          ),
        }));
        return get().sounds.find((sound) => sound.id === id);
      },

      deleteSound: async (id) => {
        await wait(250);
        set((state) => ({
          sounds: state.sounds.filter((sound) => sound.id !== id),
          favoriteIds: state.favoriteIds.filter((favoriteId) => favoriteId !== id),
          selectedSoundId: state.selectedSoundId === id ? null : state.selectedSoundId,
        }));
      },

      toggleFavorite: (id) => {
        set((state) => {
          const exists = state.favoriteIds.includes(id);
          const favoriteIds = exists
            ? state.favoriteIds.filter((item) => item !== id)
            : [...state.favoriteIds, id];
          return {
            favoriteIds,
            sounds: state.sounds.map((sound) =>
              sound.id === id ? { ...sound, isFavorite: !exists } : sound
            ),
          };
        });
      },

      setSelectedSound: (id) => set({ selectedSoundId: id }),
      getFavorites: () => get().sounds.filter((sound) => get().favoriteIds.includes(sound.id)),
      clearError: () => set({ error: null }),
    }),
    {
      name: 'tishe-sound-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        sounds: state.sounds,
        favoriteIds: state.favoriteIds,
        selectedSoundId: state.selectedSoundId,
      }),
    }
  )
);
