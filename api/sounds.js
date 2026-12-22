
import mockSounds from '../data/mockSounds';

export default function handler(req, res) {
  // Разрешаем GET-запросы
  if (req.method !== 'GET') {
    return res.status(405).json({
      success: false,
      message: 'Метод не поддерживается',
    });
  }

  const { id } = req.query;

  // Если передан ID — возвращаем один звук
  if (id) {
    const sound = mockSounds.find(
      (item) => item.id === id
    );

    if (!sound) {
      return res.status(404).json({
        success: false,
        message: 'Звук не найден',
      });
    }

    return res.status(200).json({
      success: true,
      data: sound,
    });
  }

  // Если ID нет — возвращаем все звуки
  return res.status(200).json({
    success: true,
    count: mockSounds.length,
    data: mockSounds,
  });
}
