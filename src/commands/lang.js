const { replyKeyboard } = require('../keyboards/main');
const logger = require('../utils/logger');

module.exports = (bot, i18n) => {
  bot.command('lang', async (ctx) => {
    const lang = ctx.session?.lang || 'ru';
    const isRu = lang === 'ru';
    
    const text = isRu 
      ? '🌍 <b>Выбери язык:</b>\n\n🇷🇺 Русский — /ru\n🇬🇧 English — /en'
      : '🌍 <b>Choose language:</b>\n\n🇷🇺 Русский — /ru\n🇬🇧 English — /en';
    
    await ctx.replyWithHTML(text);
  });
  
  bot.command('ru', async (ctx) => {
    ctx.session.lang = 'ru';
    logger.info(`User ${ctx.from.id} switched to RU`);
    await ctx.replyWithHTML(
      i18n.ru.lang_changed.replace('{lang}', '🇷🇺 Русский'),
      replyKeyboard
    );
  });
  
  bot.command('en', async (ctx) => {
    ctx.session.lang = 'en';
    logger.info(`User ${ctx.from.id} switched to EN`);
    await ctx.replyWithHTML(
      i18n.en.lang_changed.replace('{lang}', '🇬🇧 English'),
      replyKeyboard
    );
  });
};
