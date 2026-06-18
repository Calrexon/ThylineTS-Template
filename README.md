# Thyline Bot Template

A Discord bot template built with [Sapphire Framework](https://sapphirejs.dev/) and [Bun](https://bun.sh/).

## Features

- **Prefix Commands** - Traditional `!command` style
- **Slash Commands** - Discord's `/command` interface
- **Hybrid Commands** - Both prefix and slash support
- **Preconditions** - Admin/Owner permission checks
- **TypeScript** - Full type safety
- **Bun Runtime** - Fast and modern

## Command Types

### Understanding Command Types

| Type | Prefix | Slash | How to Create |
|------|--------|-------|---------------|
| **Prefix Only** | ✅ | ❌ | Only implement `messageRun` |
| **Slash Only** | ❌ | ✅ | Only implement `chatInputRun` |
| **Hybrid** | ✅ | ✅ | Implement both `messageRun` AND `chatInputRun` |

### Prefix Only

```typescript
import { ApplyOptions } from '@sapphire/decorators';
import { Command } from '@sapphire/framework';
import type { Message } from 'discord.js';

@ApplyOptions<Command.Options>({
	name: 'avatar',
	description: 'Get user avatar',
})
export class AvatarCommand extends Command {
	// Only messageRun = PREFIX ONLY
	public async messageRun(message: Message) {
		// ...
	}
}
```

**Usage:** `!avatar @user`

### Slash Only

```typescript
import { ApplyOptions } from '@sapphire/decorators';
import { Command } from '@sapphire/framework';
import type { ChatInputCommandInteraction } from 'discord.js';

@ApplyOptions<Command.Options>({
	name: 'userinfo',
	description: 'Get user information',
})
export class UserInfoCommand extends Command {
	// Only chatInputRun = SLASH ONLY
	public async chatInputRun(interaction: ChatInputCommandInteraction) {
		// ...
	}
}
```

**Usage:** `/userinfo user:@user`

### Hybrid Command

```typescript
import { ApplyOptions } from '@sapphire/decorators';
import { Command } from '@sapphire/framework';
import type { Message, ChatInputCommandInteraction } from 'discord.js';

@ApplyOptions<Command.Options>({
	name: 'ping',
	description: 'Check bot latency',
})
export class PingCommand extends Command {
	// Both methods = HYBRID
	public async messageRun(message: Message) {
		// Prefix logic
	}

	public async chatInputRun(interaction: ChatInputCommandInteraction) {
		// Slash logic
	}
}
```

**Usage:** `!ping` OR `/ping`

## Examples

### PingCommand (Hybrid)

```typescript
// Prefix: !ping
// Slash: /ping
export class PingCommand extends Command {
	public async messageRun(message: Message) {
		const msg = await message.reply('Pinging...');
		const latency = msg.createdTimestamp - message.createdTimestamp;
		await msg.edit(`Pong! Latency: ${latency}ms`);
	}

	public async chatInputRun(interaction: ChatInputCommandInteraction) {
		const reply = await interaction.reply({ content: 'Pinging...', fetchReply: true });
		const latency = reply.createdTimestamp - interaction.createdTimestamp;
		await interaction.editReply(`Pong! Latency: ${latency}ms`);
	}
}
```

### HelloCommand (Hybrid with Aliases)

```typescript
// Prefix: !hello, !hi, !hey
// Slash: /hello
@ApplyOptions<Command.Options>({
	name: 'hello',
	description: 'Say hello',
	aliases: ['hi', 'hey'],  // Prefix aliases only
})
export class HelloCommand extends Command {
	// ...
}
```

### AvatarCommand (Prefix Only)

```typescript
// Prefix: !avatar, !av, !pfp
// Slash: N/A
@ApplyOptions<Command.Options>({
	name: 'avatar',
	description: 'Get user avatar',
	aliases: ['av', 'pfp'],
})
export class AvatarCommand extends Command {
	// Only messageRun - no slash command
	public async messageRun(message: Message) {
		const target = message.mentions.users.first() || message.author;
		const avatar = target.displayAvatarURL({ size: 2048 });
		await message.reply({ files: [{ attachment: avatar, name: 'avatar.png' }] });
	}
}
```

### UserInfoCommand (Slash Only)

```typescript
// Prefix: N/A
// Slash: /userinfo user:@user
@ApplyOptions<Command.Options>({
	name: 'userinfo',
	description: 'Get user information',
})
export class UserInfoCommand extends Command {
	// Only chatInputRun - no prefix command
	public async chatInputRun(interaction: ChatInputCommandInteraction) {
		const target = interaction.options.getUser('user') || interaction.user;
		// ...
	}
}
```

## Preconditions

### AdminOnly

```typescript
@ApplyOptions<Command.Options>({
	name: 'kick',
	description: 'Kick a member',
	preconditions: ['AdminOnly'],  // Requires Administrator permission
})
```

### OwnerOnly

```typescript
@ApplyOptions<Command.Options>({
	name: 'shutdown',
	description: 'Shutdown the bot',
	preconditions: ['OwnerOnly'],  // Requires bot owner
})
```

## Setup

1. Clone the repo
2. Copy `.env.example` to `.env`
3. Fill in your bot token and IDs
4. Run `bun install`
5. Run `bun run dev`

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `BOT_TOKEN` | Yes | Your Discord bot token |
| `CLIENT_ID` | Yes | Your bot's application ID |
| `OWNER_ID` | Yes | Your Discord user ID (for OwnerOnly commands) |

## Bot Status / Activity

Edit `src/listeners/ReadyListener.ts` to customize bot status:

```typescript
// Playing status
user.setActivity({
    name: 'with Sapphire Framework',
    type: ActivityType.Playing,
});

// Watching status
user.setActivity({
    name: 'your messages',
    type: ActivityType.Watching,
});

// Listening status
user.setActivity({
    name: 'music',
    type: ActivityType.Listening,
});

// Streaming status (requires Twitch/YouTube URL)
user.setActivity({
    name: 'https://twitch.tv/yourchannel',
    type: ActivityType.Streaming,
});

// Custom status with presence
user.setPresence({
    status: 'online', // online, idle, dnd, invisible
    activities: [{
        name: 'Custom Status',
        type: ActivityType.Custom,
        state: 'Hello everyone!',
    }],
});
```

## Project Structure

```
src/
├── commands/
│   ├── General/          # Basic commands (ping, hello, avatar, userinfo)
│   ├── Moderation/       # Moderation commands (kick, ban)
│   └── Admin/            # Admin-only commands (announce)
├── listeners/
│   └── ReadyListener.ts  # Bot ready event + custom status
├── preconditions/        # Permission checks (AdminOnly, OwnerOnly)
└── index.ts              # Bot entry point
```

## Useful Links

- [Sapphire Documentation](https://sapphirejs.dev/)
- [Discord.js Documentation](https://discord.js.org/)
- [Bun Documentation](https://bun.sh/docs)

## License

MIT License - see [LICENSE](LICENSE) for details.
