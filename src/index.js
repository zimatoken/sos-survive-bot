const { startBot } = require('./bot');

startBot().then(() => {
  console.log('🚀 Bot is alive!');
}).catch((err) => {
  console.error('💥 Fatal error:', err);
  process.exit(1);
});
