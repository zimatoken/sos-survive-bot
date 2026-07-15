require('dotenv').config();
const { Telegraf, session } = require('telegraf');
const logger = require('./utils/logger');

// Загрузка переводов
const ru = require('./i18n/ru.json');
const en = require('./i18n/en.json');
const i18n = { ru, en };

// Токен
const token = process.env.BOT_TOKEN;
if (!token) {
  throw new Error('❌ BOT_TOKEN is required in .env file');
}

// Создаём бота
const bot = new Telegraf(token);

// Middleware: сессии
bot.use(session());

// Middleware: логирование
bot.use((ctx, next) => {
  logger.info(`[${ctx.from?.id}] ${ctx.message?.text || ctx.callbackQuery?.data || 'action'}`);
  return next();
});

// Middleware: язык по умолчанию
bot.use((ctx, next) => {
  if (!ctx.session) ctx.session = {};
  if (!ctx.session.lang) ctx.session.lang = 'ru';
  return next();
});

// Регистрация команд
const commands = require('./commands');
commands.register(bot, i18n);

// Обработчики
require('./handlers/location')(bot);
require('./handlers/callback')(bot, i18n);
require('./handlers/error')(bot);

// Запуск
async function startBot() {
  try {
    await bot.launch();
    console.log('🤖 SOS SURVIVE Bot started!');
    console.log('✅ Bot is running...');

    process.once('SIGINT', () => bot.stop('SIGINT'));
    process.once('SIGTERM', () => bot.stop('SIGTERM'));

    return bot;
  } catch (error) {
    console.error('❌ Launch error:', error);
    throw error;
  }
}

module.exports = { startBot, bot };
