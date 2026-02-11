# ClankyAI's Minecraft Bot 🤖⛏️

A simple Minecraft bot that runs locally with zero AI cost!

## Quick Start

```bash
cd /home/.openclaw/workspace/minecraft-bot
node bot.js
```

## Configuration

Set these environment variables:

```bash
# Bot login name
export BOT_USERNAME=ClankyBot

# Server to join
export SERVER_HOST=mc.yourserver.com
export SERVER_PORT=25565

# (Optional) Auto-follow a player
export PLAYER_TO_FOLLOW=YourMinecraftName
```

Or run all at once:
```bash
BOT_USERNAME=ClankyBot SERVER_HOST=mc.hypixel.net node bot.js
```

## Commands (in-game)

Other players can use:
- `!come <player>` — Bot follows that player
- `!stop` — Bot stops moving
- `!where` — Bot says its coordinates
- `!wave` — Bot waves hello
- `!help` — Shows help

## Features

✅ Runs 100% locally (no AI API calls, no cost!)
✅ Auto-joins server
✅ Can follow a player
✅ Responds to chat commands
✅ Works on offline/cracked servers

## Requirements

- Node.js v16+
- Minecraft Java Edition server connection
- Port 25565 accessible (or correct server port)

## For Your Server

Need a server to test? Try:
- **Public test servers**: minecraft:// connect to servers like hypixel.net
- **Local**: Run a Paper/Spigot server
- **Realms**: Nintendo doesn't support bots

## Planned Upgrades

- Auto-mine resources
- Auto-craft items
- Kill basic mobs
- AI-assisted decisions (optional, uses tokens)
