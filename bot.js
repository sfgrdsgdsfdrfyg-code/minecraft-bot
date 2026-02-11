// Simple Minecraft Bot using Mineflayer
// Runs locally with zero AI cost!

const mineflayer = require('mineflayer');

const BOT_USERNAME = process.env.BOT_USERNAME || 'ClankyBot';
const SERVER_HOST = process.env.SERVER_HOST || 'localhost';
const SERVER_PORT = parseInt(process.env.SERVER_PORT) || 25565;
const PLAYER_TO_FOLLOW = process.env.PLAYER_TO_FOLLOW || '';

const bot = mineflayer.createBot({
  username: BOT_USERNAME,
  host: SERVER_HOST,
  port: SERVER_PORT,
  // No auth needed for offline/cracked servers
});

bot.on('login', () => {
  console.log(`🤖 Bot ${BOT_USERNAME} joined ${SERVER_HOST}:${SERVER_PORT}`);
  
  if (PLAYER_TO_FOLLOW) {
    console.log(`👀 Following player: ${PLAYER_TO_FOLLOW}`);
    followPlayer(PLAYER_TO_FOLLOW);
  }
});

bot.on('chat', (username, message) => {
  console.log(`[${username}]: ${message}`);
  
  // Simple commands
  if (message.startsWith('!')) {
    handleCommand(username, message.substring(1).trim());
  }
});

bot.on('kicked', (reason) => {
  console.log(`🚫 Kicked from server: ${reason}`);
});

bot.on('error', (err) => {
  console.log(`❌ Error: ${err.message}`);
});

// Auto-mine nearby resources - DISABLED (needs more complex setup)
// setInterval(() => {
//   mineNearbyResources();
// }, 5000);

// Follow player logic
let followInterval = null;

function followPlayer(playerName) {
  const targetPlayer = bot.players[playerName];
  if (!targetPlayer || !targetPlayer.entity) {
    bot.chat(`👀 I don't see ${playerName} nearby`);
    return;
  }
  
  const entity = targetPlayer.entity;
  bot.chat(`👀 Following ${playerName}!`);
  
  // Simple follow - move toward player every second
  if (followInterval) clearInterval(followInterval);
  
  followInterval = setInterval(() => {
    if (!bot.entity) {
      clearInterval(followInterval);
      return;
    }
    
    const target = bot.players[playerName];
    if (!target || !target.entity) {
      clearInterval(followInterval);
      return;
    }
    
    const pos = target.entity.position;
    const myPos = bot.entity.position;
    const dist = myPos.distanceTo(pos);
    
    if (dist > 3) {
      // Look at player
      bot.lookAt(pos);
      
      // Jump if target is higher
      if (pos.y > myPos.y + 1) {
        bot.setControlState('jump', true);
      }
      
      bot.setControlState('forward', true);
      setTimeout(() => {
        bot.setControlState('forward', false);
        bot.setControlState('jump', false);
      }, 500);
    }
  }, 1000);
}

/* // Auto-mining disabled
function mineNearbyResources() {
  if (!bot.entity) return;
  
  // Look for nearby blocks
  const blocks = ['oak_log', 'coal_ore', 'iron_ore', 'cobblestone'];
  const pos = bot.entity.position;
  
  for (const block of blocks) {
    const blockType = require('minecraft-data').blocksByName[block];
    if (!blockType) continue;
    
    // Simple distance check - mine if close
    // Note: Full implementation needs more complex logic
  }
}
*/

function handleCommand(sender, command) {
  const args = command.split(' ');
  
  switch (args[0].toLowerCase()) {
    case 'come':
    case 'follow':
      if (args[1]) {
        followPlayer(args[1]);
        bot.chat(`👀 Following ${args[1]}`);
      }
      break;
      
    case 'stop':
      if (followInterval) {
        clearInterval(followInterval);
        followInterval = null;
      }
      bot.setControlState('forward', false);
      bot.setControlState('jump', false);
      bot.chat('🛑 Stopped moving. Restart the bot script to reconnect.');
      break;
      
    case 'wave':
      bot.chat('👋 Hello everyone!');
      break;
      
    case 'where':
      const pos = bot.entity?.position;
      if (pos) {
        bot.chat(`📍 I'm at x:${Math.floor(pos.x)} y:${Math.floor(pos.y)} z:${Math.floor(pos.z)}`);
      }
      break;
      
    case 'help':
      bot.chat('🤖 Commands: !come <player>, !stop, !where, !wave, !help');
      break;
  }
}

console.log('🤖 Minecraft Bot starting...');
console.log('📝 Configure with:');
console.log('   BOT_USERNAME=YourBotName');
console.log('   SERVER_HOST=mc.server.com');
console.log('   SERVER_PORT=25565');
console.log('   PLAYER_TO_FOLLOW=PlayerName');
