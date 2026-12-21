const mockSounds = [
  {
    "id": "sound-001",
    "title": "Ночной дождь",
    "description": "Ровный природный фон, который помогает расслабиться перед сном.",
    "category": "Дождь",
    "categoryGroup": "Природа",
    "icon": "rainy-outline",
    "durationMinutes": 30,
    "isFavorite": true,
    "isPremium": true,
    "priority": "low",
    "status": "published",
    "statusLabel": "Опубликовано",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-01T09:00:00.000Z"
      },
      {
        "status": "published",
        "label": "Опубликовано",
        "date": "2026-11-01T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Карелия, Россия",
      "coordinates": {
        "latitude": 61.785,
        "longitude": 34.346
      },
      "recordedBy": "Команда Tishe",
      "contact": {
        "name": "Команда Tishe",
        "email": "sound-team-1@example.com",
        "phone": "+48 500 100 001"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#164E63"
    },
    "createdAt": "2026-11-01T09:00:00.000Z",
    "updatedAt": "2026-11-01T10:30:00.000Z"
  },
  {
    "id": "sound-002",
    "title": "Тихий лес",
    "description": "Мягкая звуковая атмосфера для спокойного отдыха и концентрации.",
    "category": "Лес",
    "categoryGroup": "Природа",
    "icon": "leaf-outline",
    "durationMinutes": 45,
    "isFavorite": false,
    "isPremium": false,
    "priority": "normal",
    "status": "draft",
    "statusLabel": "Черновик",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-02T09:00:00.000Z"
      },
      {
        "status": "draft",
        "label": "Черновик",
        "date": "2026-11-02T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Татры, Польша",
      "coordinates": {
        "latitude": 49.27,
        "longitude": 19.981
      },
      "recordedBy": "Анна Миронова",
      "contact": {
        "name": "Анна Миронова",
        "email": "sound-team-2@example.com",
        "phone": "+48 500 100 002"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#14532D"
    },
    "createdAt": "2026-11-02T09:00:00.000Z",
    "updatedAt": "2026-11-02T10:30:00.000Z"
  },
  {
    "id": "sound-003",
    "title": "Морские волны",
    "description": "Ненавязчивый звук с плавной динамикой и без резких переходов.",
    "category": "Море",
    "categoryGroup": "Вода",
    "icon": "water-outline",
    "durationMinutes": 60,
    "isFavorite": true,
    "isPremium": false,
    "priority": "high",
    "status": "processing",
    "statusLabel": "Обработка",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-03T09:00:00.000Z"
      },
      {
        "status": "processing",
        "label": "Обработка",
        "date": "2026-11-03T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Балтийское побережье, Польша",
      "coordinates": {
        "latitude": 54.352,
        "longitude": 18.646
      },
      "recordedBy": "Алексей Волков",
      "contact": {
        "name": "Алексей Волков",
        "email": "sound-team-3@example.com",
        "phone": "+48 500 100 003"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#1D4ED8"
    },
    "createdAt": "2026-11-03T09:00:00.000Z",
    "updatedAt": "2026-11-03T10:30:00.000Z"
  },
  {
    "id": "sound-004",
    "title": "Белый шум",
    "description": "Ровный природный фон, который помогает расслабиться перед сном.",
    "category": "Белый шум",
    "categoryGroup": "Шум",
    "icon": "radio-outline",
    "durationMinutes": 90,
    "isFavorite": false,
    "isPremium": false,
    "priority": "low",
    "status": "published",
    "statusLabel": "Опубликовано",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-04T09:00:00.000Z"
      },
      {
        "status": "published",
        "label": "Опубликовано",
        "date": "2026-11-04T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Озеро Байкал, Россия",
      "coordinates": {
        "latitude": 53.558,
        "longitude": 108.165
      },
      "recordedBy": "Студия Soundscape",
      "contact": {
        "name": "Студия Soundscape",
        "email": "sound-team-4@example.com",
        "phone": "+48 500 100 004"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#334155"
    },
    "createdAt": "2026-11-04T09:00:00.000Z",
    "updatedAt": "2026-11-04T10:30:00.000Z"
  },
  {
    "id": "sound-005",
    "title": "Космический сон",
    "description": "Мягкая звуковая атмосфера для спокойного отдыха и концентрации.",
    "category": "Космос",
    "categoryGroup": "Атмосфера",
    "icon": "planet-outline",
    "durationMinutes": 30,
    "isFavorite": false,
    "isPremium": false,
    "priority": "normal",
    "status": "draft",
    "statusLabel": "Черновик",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-05T09:00:00.000Z"
      },
      {
        "status": "draft",
        "label": "Черновик",
        "date": "2026-11-05T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Шотландское нагорье, Великобритания",
      "coordinates": {
        "latitude": 57.12,
        "longitude": -4.71
      },
      "recordedBy": "Команда Tishe",
      "contact": {
        "name": "Команда Tishe",
        "email": "sound-team-1@example.com",
        "phone": "+48 500 100 005"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#164E63"
    },
    "createdAt": "2026-11-05T09:00:00.000Z",
    "updatedAt": "2026-11-05T10:30:00.000Z"
  },
  {
    "id": "sound-006",
    "title": "Мягкое пианино",
    "description": "Ненавязчивый звук с плавной динамикой и без резких переходов.",
    "category": "Музыка",
    "categoryGroup": "Музыка",
    "icon": "musical-notes-outline",
    "durationMinutes": 45,
    "isFavorite": true,
    "isPremium": false,
    "priority": "high",
    "status": "processing",
    "statusLabel": "Обработка",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-06T09:00:00.000Z"
      },
      {
        "status": "processing",
        "label": "Обработка",
        "date": "2026-11-06T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Исландия",
      "coordinates": {
        "latitude": 64.963,
        "longitude": -19.02
      },
      "recordedBy": "Анна Миронова",
      "contact": {
        "name": "Анна Миронова",
        "email": "sound-team-2@example.com",
        "phone": "+48 500 100 006"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#14532D"
    },
    "createdAt": "2026-11-06T09:00:00.000Z",
    "updatedAt": "2026-11-06T10:30:00.000Z"
  },
  {
    "id": "sound-007",
    "title": "Дождь по крыше",
    "description": "Ровный природный фон, который помогает расслабиться перед сном.",
    "category": "Дождь",
    "categoryGroup": "Природа",
    "icon": "rainy-outline",
    "durationMinutes": 60,
    "isFavorite": false,
    "isPremium": false,
    "priority": "low",
    "status": "published",
    "statusLabel": "Опубликовано",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-07T09:00:00.000Z"
      },
      {
        "status": "published",
        "label": "Опубликовано",
        "date": "2026-11-07T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Карелия, Россия",
      "coordinates": {
        "latitude": 61.785,
        "longitude": 34.346
      },
      "recordedBy": "Алексей Волков",
      "contact": {
        "name": "Алексей Волков",
        "email": "sound-team-3@example.com",
        "phone": "+48 500 100 007"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#1D4ED8"
    },
    "createdAt": "2026-11-07T09:00:00.000Z",
    "updatedAt": "2026-11-07T10:30:00.000Z"
  },
  {
    "id": "sound-008",
    "title": "Лес после дождя",
    "description": "Мягкая звуковая атмосфера для спокойного отдыха и концентрации.",
    "category": "Лес",
    "categoryGroup": "Природа",
    "icon": "leaf-outline",
    "durationMinutes": 90,
    "isFavorite": false,
    "isPremium": true,
    "priority": "normal",
    "status": "draft",
    "statusLabel": "Черновик",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-08T09:00:00.000Z"
      },
      {
        "status": "draft",
        "label": "Черновик",
        "date": "2026-11-08T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Татры, Польша",
      "coordinates": {
        "latitude": 49.27,
        "longitude": 19.981
      },
      "recordedBy": "Студия Soundscape",
      "contact": {
        "name": "Студия Soundscape",
        "email": "sound-team-4@example.com",
        "phone": "+48 500 100 008"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#334155"
    },
    "createdAt": "2026-11-08T09:00:00.000Z",
    "updatedAt": "2026-11-08T10:30:00.000Z"
  },
  {
    "id": "sound-009",
    "title": "Шум прибоя",
    "description": "Ненавязчивый звук с плавной динамикой и без резких переходов.",
    "category": "Море",
    "categoryGroup": "Вода",
    "icon": "water-outline",
    "durationMinutes": 30,
    "isFavorite": false,
    "isPremium": false,
    "priority": "high",
    "status": "processing",
    "statusLabel": "Обработка",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-09T09:00:00.000Z"
      },
      {
        "status": "processing",
        "label": "Обработка",
        "date": "2026-11-09T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Балтийское побережье, Польша",
      "coordinates": {
        "latitude": 54.352,
        "longitude": 18.646
      },
      "recordedBy": "Команда Tishe",
      "contact": {
        "name": "Команда Tishe",
        "email": "sound-team-1@example.com",
        "phone": "+48 500 100 009"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#164E63"
    },
    "createdAt": "2026-11-09T09:00:00.000Z",
    "updatedAt": "2026-11-09T10:30:00.000Z"
  },
  {
    "id": "sound-010",
    "title": "Розовый шум",
    "description": "Ровный природный фон, который помогает расслабиться перед сном.",
    "category": "Белый шум",
    "categoryGroup": "Шум",
    "icon": "radio-outline",
    "durationMinutes": 45,
    "isFavorite": false,
    "isPremium": false,
    "priority": "low",
    "status": "published",
    "statusLabel": "Опубликовано",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-10T09:00:00.000Z"
      },
      {
        "status": "published",
        "label": "Опубликовано",
        "date": "2026-11-10T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Озеро Байкал, Россия",
      "coordinates": {
        "latitude": 53.558,
        "longitude": 108.165
      },
      "recordedBy": "Анна Миронова",
      "contact": {
        "name": "Анна Миронова",
        "email": "sound-team-2@example.com",
        "phone": "+48 500 100 010"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#14532D"
    },
    "createdAt": "2026-11-10T09:00:00.000Z",
    "updatedAt": "2026-11-10T10:30:00.000Z"
  },
  {
    "id": "sound-011",
    "title": "Звёздная пыль",
    "description": "Мягкая звуковая атмосфера для спокойного отдыха и концентрации.",
    "category": "Космос",
    "categoryGroup": "Атмосфера",
    "icon": "planet-outline",
    "durationMinutes": 60,
    "isFavorite": false,
    "isPremium": false,
    "priority": "normal",
    "status": "draft",
    "statusLabel": "Черновик",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-11T09:00:00.000Z"
      },
      {
        "status": "draft",
        "label": "Черновик",
        "date": "2026-11-11T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Шотландское нагорье, Великобритания",
      "coordinates": {
        "latitude": 57.12,
        "longitude": -4.71
      },
      "recordedBy": "Алексей Волков",
      "contact": {
        "name": "Алексей Волков",
        "email": "sound-team-3@example.com",
        "phone": "+48 500 100 011"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#1D4ED8"
    },
    "createdAt": "2026-11-11T09:00:00.000Z",
    "updatedAt": "2026-11-11T10:30:00.000Z"
  },
  {
    "id": "sound-012",
    "title": "Колыбельная",
    "description": "Ненавязчивый звук с плавной динамикой и без резких переходов.",
    "category": "Музыка",
    "categoryGroup": "Музыка",
    "icon": "musical-notes-outline",
    "durationMinutes": 90,
    "isFavorite": false,
    "isPremium": false,
    "priority": "high",
    "status": "processing",
    "statusLabel": "Обработка",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-12T09:00:00.000Z"
      },
      {
        "status": "processing",
        "label": "Обработка",
        "date": "2026-11-12T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Исландия",
      "coordinates": {
        "latitude": 64.963,
        "longitude": -19.02
      },
      "recordedBy": "Студия Soundscape",
      "contact": {
        "name": "Студия Soundscape",
        "email": "sound-team-4@example.com",
        "phone": "+48 500 100 012"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#334155"
    },
    "createdAt": "2026-11-12T09:00:00.000Z",
    "updatedAt": "2026-11-12T10:30:00.000Z"
  },
  {
    "id": "sound-013",
    "title": "Гроза вдали",
    "description": "Ровный природный фон, который помогает расслабиться перед сном.",
    "category": "Дождь",
    "categoryGroup": "Природа",
    "icon": "rainy-outline",
    "durationMinutes": 30,
    "isFavorite": false,
    "isPremium": false,
    "priority": "low",
    "status": "published",
    "statusLabel": "Опубликовано",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-13T09:00:00.000Z"
      },
      {
        "status": "published",
        "label": "Опубликовано",
        "date": "2026-11-13T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Карелия, Россия",
      "coordinates": {
        "latitude": 61.785,
        "longitude": 34.346
      },
      "recordedBy": "Команда Tishe",
      "contact": {
        "name": "Команда Tishe",
        "email": "sound-team-1@example.com",
        "phone": "+48 500 100 013"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#164E63"
    },
    "createdAt": "2026-11-13T09:00:00.000Z",
    "updatedAt": "2026-11-13T10:30:00.000Z"
  },
  {
    "id": "sound-014",
    "title": "Пение птиц",
    "description": "Мягкая звуковая атмосфера для спокойного отдыха и концентрации.",
    "category": "Лес",
    "categoryGroup": "Природа",
    "icon": "leaf-outline",
    "durationMinutes": 45,
    "isFavorite": false,
    "isPremium": false,
    "priority": "normal",
    "status": "draft",
    "statusLabel": "Черновик",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-14T09:00:00.000Z"
      },
      {
        "status": "draft",
        "label": "Черновик",
        "date": "2026-11-14T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Татры, Польша",
      "coordinates": {
        "latitude": 49.27,
        "longitude": 19.981
      },
      "recordedBy": "Анна Миронова",
      "contact": {
        "name": "Анна Миронова",
        "email": "sound-team-2@example.com",
        "phone": "+48 500 100 014"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#14532D"
    },
    "createdAt": "2026-11-14T09:00:00.000Z",
    "updatedAt": "2026-11-14T10:30:00.000Z"
  },
  {
    "id": "sound-015",
    "title": "Океанский бриз",
    "description": "Ненавязчивый звук с плавной динамикой и без резких переходов.",
    "category": "Море",
    "categoryGroup": "Вода",
    "icon": "water-outline",
    "durationMinutes": 60,
    "isFavorite": false,
    "isPremium": true,
    "priority": "high",
    "status": "processing",
    "statusLabel": "Обработка",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-15T09:00:00.000Z"
      },
      {
        "status": "processing",
        "label": "Обработка",
        "date": "2026-11-15T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Балтийское побережье, Польша",
      "coordinates": {
        "latitude": 54.352,
        "longitude": 18.646
      },
      "recordedBy": "Алексей Волков",
      "contact": {
        "name": "Алексей Волков",
        "email": "sound-team-3@example.com",
        "phone": "+48 500 100 015"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#1D4ED8"
    },
    "createdAt": "2026-11-15T09:00:00.000Z",
    "updatedAt": "2026-11-15T10:30:00.000Z"
  },
  {
    "id": "sound-016",
    "title": "Коричневый шум",
    "description": "Ровный природный фон, который помогает расслабиться перед сном.",
    "category": "Белый шум",
    "categoryGroup": "Шум",
    "icon": "radio-outline",
    "durationMinutes": 90,
    "isFavorite": false,
    "isPremium": false,
    "priority": "low",
    "status": "published",
    "statusLabel": "Опубликовано",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-16T09:00:00.000Z"
      },
      {
        "status": "published",
        "label": "Опубликовано",
        "date": "2026-11-16T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Озеро Байкал, Россия",
      "coordinates": {
        "latitude": 53.558,
        "longitude": 108.165
      },
      "recordedBy": "Студия Soundscape",
      "contact": {
        "name": "Студия Soundscape",
        "email": "sound-team-4@example.com",
        "phone": "+48 500 100 016"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#334155"
    },
    "createdAt": "2026-11-16T09:00:00.000Z",
    "updatedAt": "2026-11-16T10:30:00.000Z"
  },
  {
    "id": "sound-017",
    "title": "Лунная орбита",
    "description": "Мягкая звуковая атмосфера для спокойного отдыха и концентрации.",
    "category": "Космос",
    "categoryGroup": "Атмосфера",
    "icon": "planet-outline",
    "durationMinutes": 30,
    "isFavorite": false,
    "isPremium": false,
    "priority": "normal",
    "status": "draft",
    "statusLabel": "Черновик",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-17T09:00:00.000Z"
      },
      {
        "status": "draft",
        "label": "Черновик",
        "date": "2026-11-17T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Шотландское нагорье, Великобритания",
      "coordinates": {
        "latitude": 57.12,
        "longitude": -4.71
      },
      "recordedBy": "Команда Tishe",
      "contact": {
        "name": "Команда Tishe",
        "email": "sound-team-1@example.com",
        "phone": "+48 500 100 017"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#164E63"
    },
    "createdAt": "2026-11-17T09:00:00.000Z",
    "updatedAt": "2026-11-17T10:30:00.000Z"
  },
  {
    "id": "sound-018",
    "title": "Спокойные клавиши",
    "description": "Ненавязчивый звук с плавной динамикой и без резких переходов.",
    "category": "Музыка",
    "categoryGroup": "Музыка",
    "icon": "musical-notes-outline",
    "durationMinutes": 45,
    "isFavorite": false,
    "isPremium": false,
    "priority": "high",
    "status": "processing",
    "statusLabel": "Обработка",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-18T09:00:00.000Z"
      },
      {
        "status": "processing",
        "label": "Обработка",
        "date": "2026-11-18T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Исландия",
      "coordinates": {
        "latitude": 64.963,
        "longitude": -19.02
      },
      "recordedBy": "Анна Миронова",
      "contact": {
        "name": "Анна Миронова",
        "email": "sound-team-2@example.com",
        "phone": "+48 500 100 018"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#14532D"
    },
    "createdAt": "2026-11-18T09:00:00.000Z",
    "updatedAt": "2026-11-18T10:30:00.000Z"
  },
  {
    "id": "sound-019",
    "title": "Капли на стекле",
    "description": "Ровный природный фон, который помогает расслабиться перед сном.",
    "category": "Дождь",
    "categoryGroup": "Природа",
    "icon": "rainy-outline",
    "durationMinutes": 60,
    "isFavorite": false,
    "isPremium": false,
    "priority": "low",
    "status": "published",
    "statusLabel": "Опубликовано",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-19T09:00:00.000Z"
      },
      {
        "status": "published",
        "label": "Опубликовано",
        "date": "2026-11-19T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Карелия, Россия",
      "coordinates": {
        "latitude": 61.785,
        "longitude": 34.346
      },
      "recordedBy": "Алексей Волков",
      "contact": {
        "name": "Алексей Волков",
        "email": "sound-team-3@example.com",
        "phone": "+48 500 100 019"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#1D4ED8"
    },
    "createdAt": "2026-11-19T09:00:00.000Z",
    "updatedAt": "2026-11-19T10:30:00.000Z"
  },
  {
    "id": "sound-020",
    "title": "Утренний лес",
    "description": "Мягкая звуковая атмосфера для спокойного отдыха и концентрации.",
    "category": "Лес",
    "categoryGroup": "Природа",
    "icon": "leaf-outline",
    "durationMinutes": 90,
    "isFavorite": false,
    "isPremium": false,
    "priority": "normal",
    "status": "draft",
    "statusLabel": "Черновик",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-20T09:00:00.000Z"
      },
      {
        "status": "draft",
        "label": "Черновик",
        "date": "2026-11-20T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Татры, Польша",
      "coordinates": {
        "latitude": 49.27,
        "longitude": 19.981
      },
      "recordedBy": "Студия Soundscape",
      "contact": {
        "name": "Студия Soundscape",
        "email": "sound-team-4@example.com",
        "phone": "+48 500 100 020"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#334155"
    },
    "createdAt": "2026-11-20T09:00:00.000Z",
    "updatedAt": "2026-11-20T10:30:00.000Z"
  },
  {
    "id": "sound-021",
    "title": "Морской берег",
    "description": "Ненавязчивый звук с плавной динамикой и без резких переходов.",
    "category": "Море",
    "categoryGroup": "Вода",
    "icon": "water-outline",
    "durationMinutes": 30,
    "isFavorite": false,
    "isPremium": false,
    "priority": "high",
    "status": "processing",
    "statusLabel": "Обработка",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-21T09:00:00.000Z"
      },
      {
        "status": "processing",
        "label": "Обработка",
        "date": "2026-11-21T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Балтийское побережье, Польша",
      "coordinates": {
        "latitude": 54.352,
        "longitude": 18.646
      },
      "recordedBy": "Команда Tishe",
      "contact": {
        "name": "Команда Tishe",
        "email": "sound-team-1@example.com",
        "phone": "+48 500 100 021"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#164E63"
    },
    "createdAt": "2026-11-21T09:00:00.000Z",
    "updatedAt": "2026-11-21T10:30:00.000Z"
  },
  {
    "id": "sound-022",
    "title": "Шум вентилятора",
    "description": "Ровный природный фон, который помогает расслабиться перед сном.",
    "category": "Белый шум",
    "categoryGroup": "Шум",
    "icon": "radio-outline",
    "durationMinutes": 45,
    "isFavorite": false,
    "isPremium": true,
    "priority": "low",
    "status": "published",
    "statusLabel": "Опубликовано",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-22T09:00:00.000Z"
      },
      {
        "status": "published",
        "label": "Опубликовано",
        "date": "2026-11-22T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Озеро Байкал, Россия",
      "coordinates": {
        "latitude": 53.558,
        "longitude": 108.165
      },
      "recordedBy": "Анна Миронова",
      "contact": {
        "name": "Анна Миронова",
        "email": "sound-team-2@example.com",
        "phone": "+48 500 100 022"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#14532D"
    },
    "createdAt": "2026-11-22T09:00:00.000Z",
    "updatedAt": "2026-11-22T10:30:00.000Z"
  },
  {
    "id": "sound-023",
    "title": "Глубокий космос",
    "description": "Мягкая звуковая атмосфера для спокойного отдыха и концентрации.",
    "category": "Космос",
    "categoryGroup": "Атмосфера",
    "icon": "planet-outline",
    "durationMinutes": 60,
    "isFavorite": false,
    "isPremium": false,
    "priority": "normal",
    "status": "draft",
    "statusLabel": "Черновик",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-23T09:00:00.000Z"
      },
      {
        "status": "draft",
        "label": "Черновик",
        "date": "2026-11-23T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Шотландское нагорье, Великобритания",
      "coordinates": {
        "latitude": 57.12,
        "longitude": -4.71
      },
      "recordedBy": "Алексей Волков",
      "contact": {
        "name": "Алексей Волков",
        "email": "sound-team-3@example.com",
        "phone": "+48 500 100 023"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#1D4ED8"
    },
    "createdAt": "2026-11-23T09:00:00.000Z",
    "updatedAt": "2026-11-23T10:30:00.000Z"
  },
  {
    "id": "sound-024",
    "title": "Нежная мелодия",
    "description": "Ненавязчивый звук с плавной динамикой и без резких переходов.",
    "category": "Музыка",
    "categoryGroup": "Музыка",
    "icon": "musical-notes-outline",
    "durationMinutes": 90,
    "isFavorite": false,
    "isPremium": false,
    "priority": "high",
    "status": "processing",
    "statusLabel": "Обработка",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-24T09:00:00.000Z"
      },
      {
        "status": "processing",
        "label": "Обработка",
        "date": "2026-11-24T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Исландия",
      "coordinates": {
        "latitude": 64.963,
        "longitude": -19.02
      },
      "recordedBy": "Студия Soundscape",
      "contact": {
        "name": "Студия Soundscape",
        "email": "sound-team-4@example.com",
        "phone": "+48 500 100 024"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#334155"
    },
    "createdAt": "2026-11-24T09:00:00.000Z",
    "updatedAt": "2026-11-24T10:30:00.000Z"
  },
  {
    "id": "sound-025",
    "title": "Дождь в палатке",
    "description": "Ровный природный фон, который помогает расслабиться перед сном.",
    "category": "Дождь",
    "categoryGroup": "Природа",
    "icon": "rainy-outline",
    "durationMinutes": 30,
    "isFavorite": false,
    "isPremium": false,
    "priority": "low",
    "status": "published",
    "statusLabel": "Опубликовано",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-25T09:00:00.000Z"
      },
      {
        "status": "published",
        "label": "Опубликовано",
        "date": "2026-11-25T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Карелия, Россия",
      "coordinates": {
        "latitude": 61.785,
        "longitude": 34.346
      },
      "recordedBy": "Команда Tishe",
      "contact": {
        "name": "Команда Tishe",
        "email": "sound-team-1@example.com",
        "phone": "+48 500 100 025"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#164E63"
    },
    "createdAt": "2026-11-25T09:00:00.000Z",
    "updatedAt": "2026-11-25T10:30:00.000Z"
  },
  {
    "id": "sound-026",
    "title": "Хвойный ветер",
    "description": "Мягкая звуковая атмосфера для спокойного отдыха и концентрации.",
    "category": "Лес",
    "categoryGroup": "Природа",
    "icon": "leaf-outline",
    "durationMinutes": 45,
    "isFavorite": false,
    "isPremium": false,
    "priority": "normal",
    "status": "draft",
    "statusLabel": "Черновик",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-26T09:00:00.000Z"
      },
      {
        "status": "draft",
        "label": "Черновик",
        "date": "2026-11-26T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Татры, Польша",
      "coordinates": {
        "latitude": 49.27,
        "longitude": 19.981
      },
      "recordedBy": "Анна Миронова",
      "contact": {
        "name": "Анна Миронова",
        "email": "sound-team-2@example.com",
        "phone": "+48 500 100 026"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#14532D"
    },
    "createdAt": "2026-11-26T09:00:00.000Z",
    "updatedAt": "2026-11-26T10:30:00.000Z"
  },
  {
    "id": "sound-027",
    "title": "Подводный мир",
    "description": "Ненавязчивый звук с плавной динамикой и без резких переходов.",
    "category": "Море",
    "categoryGroup": "Вода",
    "icon": "water-outline",
    "durationMinutes": 60,
    "isFavorite": false,
    "isPremium": false,
    "priority": "high",
    "status": "processing",
    "statusLabel": "Обработка",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-27T09:00:00.000Z"
      },
      {
        "status": "processing",
        "label": "Обработка",
        "date": "2026-11-27T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Балтийское побережье, Польша",
      "coordinates": {
        "latitude": 54.352,
        "longitude": 18.646
      },
      "recordedBy": "Алексей Волков",
      "contact": {
        "name": "Алексей Волков",
        "email": "sound-team-3@example.com",
        "phone": "+48 500 100 027"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#1D4ED8"
    },
    "createdAt": "2026-11-27T09:00:00.000Z",
    "updatedAt": "2026-11-27T10:30:00.000Z"
  },
  {
    "id": "sound-028",
    "title": "Шум поезда",
    "description": "Ровный природный фон, который помогает расслабиться перед сном.",
    "category": "Белый шум",
    "categoryGroup": "Шум",
    "icon": "radio-outline",
    "durationMinutes": 90,
    "isFavorite": false,
    "isPremium": false,
    "priority": "low",
    "status": "published",
    "statusLabel": "Опубликовано",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-01T09:00:00.000Z"
      },
      {
        "status": "published",
        "label": "Опубликовано",
        "date": "2026-11-01T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Озеро Байкал, Россия",
      "coordinates": {
        "latitude": 53.558,
        "longitude": 108.165
      },
      "recordedBy": "Студия Soundscape",
      "contact": {
        "name": "Студия Soundscape",
        "email": "sound-team-4@example.com",
        "phone": "+48 500 100 028"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#334155"
    },
    "createdAt": "2026-11-01T09:00:00.000Z",
    "updatedAt": "2026-11-01T10:30:00.000Z"
  },
  {
    "id": "sound-029",
    "title": "Туманность",
    "description": "Мягкая звуковая атмосфера для спокойного отдыха и концентрации.",
    "category": "Космос",
    "categoryGroup": "Атмосфера",
    "icon": "planet-outline",
    "durationMinutes": 30,
    "isFavorite": false,
    "isPremium": true,
    "priority": "normal",
    "status": "draft",
    "statusLabel": "Черновик",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-02T09:00:00.000Z"
      },
      {
        "status": "draft",
        "label": "Черновик",
        "date": "2026-11-02T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Шотландское нагорье, Великобритания",
      "coordinates": {
        "latitude": 57.12,
        "longitude": -4.71
      },
      "recordedBy": "Команда Tishe",
      "contact": {
        "name": "Команда Tishe",
        "email": "sound-team-1@example.com",
        "phone": "+48 500 100 029"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#164E63"
    },
    "createdAt": "2026-11-02T09:00:00.000Z",
    "updatedAt": "2026-11-02T10:30:00.000Z"
  },
  {
    "id": "sound-030",
    "title": "Фортепиано ночью",
    "description": "Ненавязчивый звук с плавной динамикой и без резких переходов.",
    "category": "Музыка",
    "categoryGroup": "Музыка",
    "icon": "musical-notes-outline",
    "durationMinutes": 45,
    "isFavorite": false,
    "isPremium": false,
    "priority": "high",
    "status": "processing",
    "statusLabel": "Обработка",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-03T09:00:00.000Z"
      },
      {
        "status": "processing",
        "label": "Обработка",
        "date": "2026-11-03T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Исландия",
      "coordinates": {
        "latitude": 64.963,
        "longitude": -19.02
      },
      "recordedBy": "Анна Миронова",
      "contact": {
        "name": "Анна Миронова",
        "email": "sound-team-2@example.com",
        "phone": "+48 500 100 030"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#14532D"
    },
    "createdAt": "2026-11-03T09:00:00.000Z",
    "updatedAt": "2026-11-03T10:30:00.000Z"
  },
  {
    "id": "sound-031",
    "title": "Ливень за окном",
    "description": "Ровный природный фон, который помогает расслабиться перед сном.",
    "category": "Дождь",
    "categoryGroup": "Природа",
    "icon": "rainy-outline",
    "durationMinutes": 60,
    "isFavorite": false,
    "isPremium": false,
    "priority": "low",
    "status": "published",
    "statusLabel": "Опубликовано",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-04T09:00:00.000Z"
      },
      {
        "status": "published",
        "label": "Опубликовано",
        "date": "2026-11-04T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Карелия, Россия",
      "coordinates": {
        "latitude": 61.785,
        "longitude": 34.346
      },
      "recordedBy": "Алексей Волков",
      "contact": {
        "name": "Алексей Волков",
        "email": "sound-team-3@example.com",
        "phone": "+48 500 100 031"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#1D4ED8"
    },
    "createdAt": "2026-11-04T09:00:00.000Z",
    "updatedAt": "2026-11-04T10:30:00.000Z"
  },
  {
    "id": "sound-032",
    "title": "Лесная поляна",
    "description": "Мягкая звуковая атмосфера для спокойного отдыха и концентрации.",
    "category": "Лес",
    "categoryGroup": "Природа",
    "icon": "leaf-outline",
    "durationMinutes": 90,
    "isFavorite": false,
    "isPremium": false,
    "priority": "normal",
    "status": "draft",
    "statusLabel": "Черновик",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-05T09:00:00.000Z"
      },
      {
        "status": "draft",
        "label": "Черновик",
        "date": "2026-11-05T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Татры, Польша",
      "coordinates": {
        "latitude": 49.27,
        "longitude": 19.981
      },
      "recordedBy": "Студия Soundscape",
      "contact": {
        "name": "Студия Soundscape",
        "email": "sound-team-4@example.com",
        "phone": "+48 500 100 032"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#334155"
    },
    "createdAt": "2026-11-05T09:00:00.000Z",
    "updatedAt": "2026-11-05T10:30:00.000Z"
  },
  {
    "id": "sound-033",
    "title": "Прилив",
    "description": "Ненавязчивый звук с плавной динамикой и без резких переходов.",
    "category": "Море",
    "categoryGroup": "Вода",
    "icon": "water-outline",
    "durationMinutes": 30,
    "isFavorite": false,
    "isPremium": false,
    "priority": "high",
    "status": "processing",
    "statusLabel": "Обработка",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-06T09:00:00.000Z"
      },
      {
        "status": "processing",
        "label": "Обработка",
        "date": "2026-11-06T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Балтийское побережье, Польша",
      "coordinates": {
        "latitude": 54.352,
        "longitude": 18.646
      },
      "recordedBy": "Команда Tishe",
      "contact": {
        "name": "Команда Tishe",
        "email": "sound-team-1@example.com",
        "phone": "+48 500 100 033"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#164E63"
    },
    "createdAt": "2026-11-06T09:00:00.000Z",
    "updatedAt": "2026-11-06T10:30:00.000Z"
  },
  {
    "id": "sound-034",
    "title": "Шелест листвы",
    "description": "Ровный природный фон, который помогает расслабиться перед сном.",
    "category": "Белый шум",
    "categoryGroup": "Шум",
    "icon": "radio-outline",
    "durationMinutes": 45,
    "isFavorite": false,
    "isPremium": false,
    "priority": "low",
    "status": "published",
    "statusLabel": "Опубликовано",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-07T09:00:00.000Z"
      },
      {
        "status": "published",
        "label": "Опубликовано",
        "date": "2026-11-07T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Озеро Байкал, Россия",
      "coordinates": {
        "latitude": 53.558,
        "longitude": 108.165
      },
      "recordedBy": "Анна Миронова",
      "contact": {
        "name": "Анна Миронова",
        "email": "sound-team-2@example.com",
        "phone": "+48 500 100 034"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#14532D"
    },
    "createdAt": "2026-11-07T09:00:00.000Z",
    "updatedAt": "2026-11-07T10:30:00.000Z"
  },
  {
    "id": "sound-035",
    "title": "Далёкие звёзды",
    "description": "Мягкая звуковая атмосфера для спокойного отдыха и концентрации.",
    "category": "Космос",
    "categoryGroup": "Атмосфера",
    "icon": "planet-outline",
    "durationMinutes": 60,
    "isFavorite": false,
    "isPremium": false,
    "priority": "normal",
    "status": "draft",
    "statusLabel": "Черновик",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-08T09:00:00.000Z"
      },
      {
        "status": "draft",
        "label": "Черновик",
        "date": "2026-11-08T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Шотландское нагорье, Великобритания",
      "coordinates": {
        "latitude": 57.12,
        "longitude": -4.71
      },
      "recordedBy": "Алексей Волков",
      "contact": {
        "name": "Алексей Волков",
        "email": "sound-team-3@example.com",
        "phone": "+48 500 100 035"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#1D4ED8"
    },
    "createdAt": "2026-11-08T09:00:00.000Z",
    "updatedAt": "2026-11-08T10:30:00.000Z"
  },
  {
    "id": "sound-036",
    "title": "Звуки арфы",
    "description": "Ненавязчивый звук с плавной динамикой и без резких переходов.",
    "category": "Музыка",
    "categoryGroup": "Музыка",
    "icon": "musical-notes-outline",
    "durationMinutes": 90,
    "isFavorite": false,
    "isPremium": true,
    "priority": "high",
    "status": "processing",
    "statusLabel": "Обработка",
    "statusHistory": [
      {
        "status": "draft",
        "label": "Создано",
        "date": "2026-11-09T09:00:00.000Z"
      },
      {
        "status": "processing",
        "label": "Обработка",
        "date": "2026-11-09T10:30:00.000Z"
      }
    ],
    "recording": {
      "locationName": "Исландия",
      "coordinates": {
        "latitude": 64.963,
        "longitude": -19.02
      },
      "recordedBy": "Студия Soundscape",
      "contact": {
        "name": "Студия Soundscape",
        "email": "sound-team-4@example.com",
        "phone": "+48 500 100 036"
      }
    },
    "cover": {
      "type": "local-placeholder",
      "uri": null,
      "accent": "#334155"
    },
    "createdAt": "2026-11-09T09:00:00.000Z",
    "updatedAt": "2026-11-09T10:30:00.000Z"
  }
];

export default mockSounds;
