const logger = require('../utils/logger');

module.exports = (bot) => {
  bot.catch((err, ctx) => {
    logger.error(`Error for ${ctx.updateType}`, {
      error: err.message,
      stack: err.stack,
      update: ctx.update
    });

    const lang = ctx.session?.lang || 'ru';
    const isRu = lang === 'ru';

    ctx.replyWithHTML(
      isRu ? '⚠️ Произошла ошибка. Попробуй /start' : '⚠️ An error occurred. Try /start'
    ).catch(() => {});
  });

  process.on('SIGTERM', () => {
    logger.info('SIGTERM received, shutting down');
    bot.stop('SIGTERM');
  });

  process.on('SIGINT', () => {
    logger.info('SIGINT received, shutting down');
    bot.stop('SIGINT');
  });
};
