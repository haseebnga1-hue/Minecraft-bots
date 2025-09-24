const mineflayer = require('mineflayer');

// List of all bots

const botsInfo = [

  // Zebra bots

  { username: 'ZebraOpZz11', password: 'baumi123' },

  { username: 'ZebraOpZz12', password: 'baumi123' },

  { username: 'ZebraOpZz13', password: 'baumi123' },

  { username: 'ZebraOpZz14', password: 'baumi123' },

  { username: 'ZebraOpZz15', password: 'baumi123' },

  { username: 'ZebraOpZz16', password: 'baumi123' },

  { username: 'ZebraOpZz17', password: 'baumi123' },

  { username: 'ZebraOpZz18', password: 'baumi123' },

  { username: 'ZebraOpZz19', password: 'baumi123' },

  { username: 'ZebraOpZz20', password: 'baumi123' },

  { username: 'ZebraOpZz21', password: 'baumi123' },

  { username: 'ZebraOpZz22', password: 'baumi123' },

  { username: 'ZebraOpZz23', password: 'baumi123' },

  { username: 'ZebraOpZz24', password: 'baumi123' },

  { username: 'ZebraOpZz25', password: 'baumi123' },

  { username: 'ZebraOpZz26', password: 'baumi123' },

  { username: 'ZebraOpZz27', password: 'baumi123' },

  { username: 'ZebraOpZz28', password: 'baumi123' },

  { username: 'ZebraOpZz29', password: 'baumi123' },

  { username: 'ZebraOpZz30', password: 'baumi123' },

  // Shaveer bots

  { username: 'Shaveer1', password: 'baumi123' },

  { username: 'Shaveer2', password: 'baumi123' },

  { username: 'Shaveer3', password: 'baumi123' },

  { username: 'Shaveer4', password: 'baumi123' },

  { username: 'Shaveer5', password: 'baumi123' },

  { username: 'Shaveer6', password: 'baumi123' },

  { username: 'Shaveer7', password: 'baumi123' },

  { username: 'Shaveer8', password: 'baumi123' },

  { username: 'Shaveer9', password: 'baumi123' },

  { username: 'Shaveer10', password: 'baumi123' },

  { username: 'Shaveer11', password: 'baumi123' },

  { username: 'Shaveer13', password: 'baumi123' }, // skip 12

  { username: 'Shaveer14', password: 'baumi123' },

  { username: 'Shaveer16', password: 'baumi123' }, // skip 15

  { username: 'Shaveer17', password: 'baumi123' },

  { username: 'Shaveer18', password: 'baumi123' },

  { username: 'Shaveer19', password: 'baumi123' },

  { username: 'Shaveer20', password: 'baumi123' },

];

function createBot(botInfo) {

  const bot = mineflayer.createBot({

    host: 'stealfun.net',

    username: botInfo.username,

    version: '1.20.1',

  });

  bot.once('spawn', () => {

    try {

      bot.chat(`/login ${botInfo.password}`);

      setTimeout(() => bot.chat(`/queue survival`), 2000);

      setTimeout(() => bot.chat(`/warp afk`), 4000);

    } catch (err) {

      console.error(`${botInfo.username} spawn error:`, err);

    }

  });

  bot.on('kicked', (reason) => {

    console.log(`${bot.username} was kicked: ${reason?.reason || JSON.stringify(reason)}`);

  });

  bot.on('end', () => {

    console.log(`${bot.username} disconnected`);

  });

  bot.on('error', (err) => console.error(`${bot.username} error:`, err));

}

// Spawn all bots at once

botsInfo.forEach(createBot);