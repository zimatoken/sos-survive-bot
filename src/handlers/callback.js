const logger = require('../utils/logger');

module.exports = (bot, i18n) => {
  // Обработка callback-кнопок
  bot.on('callback_query', async (ctx) => {
    const data = ctx.callbackQuery.data;
    const lang = ctx.session?.lang || 'ru';

    logger.info(`Callback: ${data} from ${ctx.from.id}`);

    await ctx.answerCbQuery();

    // Обработка inline-кнопок категорий
    const categoryMap = {
      'sos': 'sos_text',
      'water': 'water_text',
      'fire': 'fire_text',
      'shelter': 'shelter_text',
      'food': 'food_text',
      'med': 'med_text',
      'nav': 'nav_text',
      'kit': 'kit_text',
      'donate': 'donate_text'
    };

    if (categoryMap[data]) {
      await ctx.replyWithHTML(i18n[lang][categoryMap[data]]);
    }
  });
};
