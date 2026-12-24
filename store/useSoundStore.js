
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import mockSounds from '../data/mockSounds';
import { table, Query } from '../lib/appwrite';
import { soundApi } from '../services/soundApi';

export const useSoundStore = create(
  persist(
    (set, get) => ({
      sounds: mockSounds,
      favoriteIds: mockSounds
        .filter((item) => item.isFavorite)
        .map((item) => item.id),
      selectedSoundId: 'sound-001',
      isLoading: false,
      error: null,

      // Получение списка звуков с сервера
      loadSounds: async () => {
        set({ isLoading: true, error: null });

        try {
          const remoteSounds = await soundApi.getAll();

          // Сохраняем локальные избранные звуки
          const localFavorites = get().favoriteIds;

          const updatedSounds = remoteSounds.map((sound) => ({
            ...sound,
            isFavorite: localFavorites.includes(sound.id),
          }));

          // Не удаляем звуки, созданные локально
          const remoteIds = new Set(
            updatedSounds.map((sound) => sound.id)
          );

          const localOnlySounds = get().sounds.filter(
            (sound) => !remoteIds.has(sound.id)
          );

          const sounds = [
            ...updatedSounds,
            ...localOnlySounds,
          ];

          set({
            sounds,
            isLoading: false,
          });

          return sounds;
        } catch (error) {
          set({
            isLoading: false,
            error: error.message || 'Не удалось загрузить звуки',
          });

          // Оставляем локальные данные доступными
          return get().sounds;
        }
      },

      // Получение одного звука по ID
      loadSoundById: async (id) => {
        set({ isLoading: true, error: null });

        try {
          const sound = await soundApi.getById(id);

          set((state) => ({
            sounds: state.sounds.some((item) => item.id === id)
              ? state.sounds.map((item) =>
                  item.id === id
                    ? {
                        ...sound,
                        isFavorite: state.favoriteIds.includes(id),
                      }
                    : item
                )
              : [sound, ...state.sounds],
            selectedSoundId: id,
            isLoading: false,
          }));

          return sound;
        } catch (error) {
          set({
            isLoading: false,
            error: error.message || 'Не удалось загрузить звук',
          });

          // Если сервер недоступен, пробуем взять звук из хранилища
          const localSound = get().sounds.find(
            (item) => item.id === id
          );

          if (localSound) {
            return localSound;
          }

          throw error;
        }
      },

      addSound: async (sound) => {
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
          statusHistory: [
            {
              status: 'draft',
              label: 'Создано',
              date: now,
            },
          ],
          recording: {
            locationName: 'Не указано',
            coordinates: {
              latitude: null,
              longitude: null,
            },
            recordedBy: 'Пользователь',
            contact: {
              name: '',
              email: '',
              phone: '',
            },
          },
          cover: {
            type: 'local-placeholder',
            uri: null,
            accent: '#164E63',
          },
          createdAt: now,
          updatedAt: now,
          ...sound,
          id,
        };

        set((state) => ({
          sounds: [newSound, ...state.sounds],
        }));

        return newSound;
      },

      updateSound: async (id, fields) => {
        const now = new Date().toISOString();

        set((state) => ({
          sounds: state.sounds.map((sound) =>
            sound.id === id
              ? {
                  ...sound,
                  ...fields,
                  updatedAt: now,
                  statusHistory:
                    fields.status &&
                    fields.status !== sound.status
                      ? [
                          ...(sound.statusHistory || []),
                          {
                            status: fields.status,
                            label:
                              fields.statusLabel || fields.status,
                            date: now,
                          },
                        ]
                      : sound.statusHistory,
                }
              : sound
          ),
        }));

        return get().sounds.find((sound) => sound.id === id);
      },

      deleteSound: async (id) => {
        set((state) => ({
          sounds: state.sounds.filter(
            (sound) => sound.id !== id
          ),
          favoriteIds: state.favoriteIds.filter(
            (favoriteId) => favoriteId !== id
          ),
          selectedSoundId:
            state.selectedSoundId === id
              ? null
              : state.selectedSoundId,
        }));
      },

      loadFavorites: async () => {
        try {
          const rows = await table('favorites').list();
          set({ favoriteIds: rows.map((row) => row.sound_id) });
        } catch (error) {
          set({ error: error.message });
        }
      },

      toggleFavorite: async (id) => {
        const before = get().favoriteIds;
        const exists = before.includes(id);
        // Сразу меняем интерфейс, при ошибке сервера откатываем
        set({ favoriteIds: exists ? before.filter((item) => item !== id) : [...before, id] });

        try {
          if (exists) {
            const rows = await table('favorites').list([Query.equal('sound_id', id)]);
            await Promise.all(rows.map((row) => table('favorites').remove(row.id)));
          } else {
            await table('favorites').create({ sound_id: id });
          }
        } catch (error) {
          set({ favoriteIds: before, error: error.message });
        }
      },

      setSelectedSound: (id) =>
        set({ selectedSoundId: id }),

      getFavorites: () =>
        get().sounds.filter((sound) =>
          get().favoriteIds.includes(sound.id)
        ),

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
