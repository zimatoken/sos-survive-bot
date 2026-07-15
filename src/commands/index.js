const fs = require('fs');
const path = require('path');

module.exports = {
  register(bot, i18n) {
    const files = fs.readdirSync(__dirname);

    files.forEach((file) => {
      if (file === 'index.js') return;

      const command = require(path.join(__dirname, file));
      if (typeof command === 'function') {
        command(bot, i18n);
        console.log(`✅ Command loaded: ${file}`);
      }
    });
  }
};
