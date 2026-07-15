const fs = require('fs');
const path = require('path');

const logDir = path.join(__dirname, '../../logs');
const logFile = path.join(logDir, 'bot.log');

// Создаём папку логов
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

function log(level, message, data = null) {
  const timestamp = new Date().toISOString();
  const dataStr = data ? ' | ' + JSON.stringify(data) : '';
  const logMessage = `[${timestamp}] [${level}] ${message}${dataStr}`;

  // Консоль
  console.log(logMessage);

  // Файл
  try {
    fs.appendFileSync(logFile, logMessage + '\n');
  } catch (err) {
    // Игнорируем ошибки записи
  }
}

module.exports = {
  info: (msg, data) => log('INFO', msg, data),
  error: (msg, data) => log('ERROR', msg, data),
  warn: (msg, data) => log('WARN', msg, data),
  debug: (msg, data) => log('DEBUG', msg, data)
};
