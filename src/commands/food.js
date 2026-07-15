const { replyKeyboard } = require('../keyboards/main');

module.exports = (bot, i18n) => {
  bot.command('food', async (ctx) => {
    const lang = ctx.session?.lang || 'ru';
    await ctx.replyWithHTML(i18n[lang].food_text, replyKeyboard);
  });
};
