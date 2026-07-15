const logger = require('../utils/logger');

module.exports = (bot) => {
  bot.on('location', async (ctx) => {
    const { latitude, longitude } = ctx.message.location;
    const userId = ctx.from.id;

    logger.info(`Location from ${userId}`, { lat: latitude, lon: longitude });

    await ctx.replyWithHTML(`
📍 <b>Координаты получены</b>

Широта: <code>${latitude.toFixed(6)}</code>
Долгота: <code>${longitude.toFixed(6)}</code>

🔄 Передаю данные спасателям...

⏳ Оставайтесь на месте. Сохраняйте тепло и спокойствие.
    `);
  });
};
