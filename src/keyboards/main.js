const { Markup } = require('telegraf');

// Reply keyboard (постоянная панель внизу)
const replyKeyboard = Markup.keyboard([
  ['🆘 SOS', '💧 Вода', '🔥 Огонь'],
  ['🏠 Укрытие', '🍖 Еда', '🩹 Медицина'],
  ['🧭 Навигация', '📻 Связь', '🎒 Чемоданчик'],
  ['🌍 Язык', '💳 Поддержать']
]).resize();

// Inline keyboard (для сообщений)
const inlineKeyboard = Markup.inlineKeyboard([
  [Markup.button.url('📱 Скачать приложение', 'https://zimatoken.github.io/sos-survive/')],
  [Markup.button.callback('🆘 SOS', 'sos')],
  [
    Markup.button.callback('💧 Вода', 'water'),
    Markup.button.callback('🔥 Огонь', 'fire')
  ],
  [
    Markup.button.callback('🏠 Укрытие', 'shelter'),
    Markup.button.callback('🍖 Еда', 'food')
  ],
  [
    Markup.button.callback('🩹 Медицина', 'med'),
    Markup.button.callback('🧭 Навигация', 'nav')
  ],
  [
    Markup.button.callback('🎒 Чемоданчик', 'kit'),
    Markup.button.callback('💳 Поддержать', 'donate')
  ]
]);

module.exports = { replyKeyboard, inlineKeyboard };
