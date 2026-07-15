const { replyKeyboard, inlineKeyboard } = require('../keyboards/main');

module.exports = (bot, i18n) => {
  bot.command('start', async (ctx) => {
    const lang = ctx.session?.lang || 'ru';

    await ctx.replyWithHTML(i18n[lang].welcome, {
      ...replyKeyboard
    });

    // Дополнительное сообщение с inline-кнопками
    await ctx.replyWithHTML(
      lang === 'ru' ? '👇 <b>Быстрый доступ:</b>' : '👇 <b>Quick access:</b>',
      inlineKeyboard
    );
  });

  bot.command('help', async (ctx) => {
    const lang = ctx.session?.lang || 'ru';
    const isRu = lang === 'ru';

    const helpText = isRu 
      ? `📋 <b>Команды бота:</b>

/start — Главное меню
/sos — Экстренная помощь
/water — Найти воду
/fire — Развести огонь
/shelter — Построить укрытие
/food — Добыча пищи
/med — Первая помощь
/nav — Навигация
/kit — Чемоданчик
/donate — Поддержать проект
/lang — Сменить язык`
      : `📋 <b>Bot commands:</b>

/start — Main menu
/sos — Emergency help
/water — Find water
/fire — Start fire
/shelter — Build shelter
/food — Find food
/med — First aid
/nav — Navigation
/kit — Survival kit
/donate — Support project
/lang — Change language`;

    await ctx.replyWithHTML(helpText);
  });
};
