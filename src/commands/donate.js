const { replyKeyboard } = require('../keyboards/main');

module.exports = (bot, i18n) => {
  bot.command('donate', async (ctx) => {
    const lang = ctx.session?.lang || 'ru';
    await ctx.replyWithHTML(i18n[lang].donate_text, replyKeyboard);
  });
};
