const logger = require('../utils/logger');

// Заглушка для отправки SOS спасателям
// TODO: Интеграция с МЧС, Telegram-группой волонтёров, SMS-шлюзом
const sendSOSAlert = async (userId, lat, lon, username = '') => {
  logger.info(`🚨 SOS ALERT from user ${userId}`, { lat, lon, username });

  // В будущем:
  // 1. Отправка в Telegram-группу волонтёров
  // 2. Email спасательным службам
  // 3. SMS через Twilio/SMSC
  // 4. Запись в БД

  return {
    success: true,
    message: 'SOS alert logged',
    timestamp: new Date().toISOString(),
    coords: { lat, lon }
  };
};

module.exports = { sendSOSAlert };
