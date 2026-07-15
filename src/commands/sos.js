const { replyKeyboard } = require('../keyboards/main');
const { getAddressFromCoords } = require('../services/geocode');
const logger = require('../utils/logger');

module.exports = (bot, i18n) => {
  bot.command('sos', async (ctx) => {
    const lang = ctx.session?.lang || 'ru';

    await ctx.replyWithHTML(i18n[lang].sos_title);
    await ctx.replyWithHTML(i18n[lang].sos_text, replyKeyboard);
  });

  // Обработка геолокации в контексте SOS
  bot.on('location', async (ctx) => {
    const { latitude, longitude } = ctx.message.location;
    const userId = ctx.from.id;
    const lang = ctx.session?.lang || 'ru';

    logger.info(`SOS Location from ${userId}`, { lat: latitude, lon: longitude });

    // Геокодинг
    const address = await getAddressFromCoords(latitude, longitude);

    let response = `
📍 <b>Координаты получены</b>

Широта: <code>${latitude.toFixed(6)}</code>
Долгота: <code>${longitude.toFixed(6)}</code>
    `;

    if (address) {
      response += `
📍 Адрес: ${address}`;
    }

    response += `

🔄 <b>Передаю данные спасателям...</b>

⏳ ${lang === 'ru' ? 'Оставайтесь на месте. Сохраняйте тепло и спокойствие.' : 'Stay put. Keep warm and calm.'}`;

    await ctx.replyWithHTML(response, replyKeyboard);

    // TODO: Отправка в группу волонтёров / МЧС
    // await sendSOSAlert(userId, latitude, longitude);
  });
};
