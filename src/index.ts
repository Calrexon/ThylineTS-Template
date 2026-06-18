import '@sapphire/plugin-logger/register';

import { LogLevel, SapphireClient } from '@sapphire/framework';
import { GatewayIntentBits, ActivityType } from 'discord.js';
import { config } from 'dotenv';

config();

const client = new SapphireClient({
	intents: [
		GatewayIntentBits.Guilds,
		GatewayIntentBits.GuildMessages,
		GatewayIntentBits.MessageContent,
		GatewayIntentBits.GuildMembers,
	],
	logger: {
		level: LogLevel.Debug,
	},
	defaultPrefix: '!',
	loadMessageCommandListeners: true,
	baseUserDirectory: import.meta.dir,
});

async function main() {
	try {
		client.logger.info('Starting bot...');

		// Validate env
		if (!process.env.BOT_TOKEN) {
			client.logger.fatal('BOT_TOKEN is missing! Add it to .env file.');
			process.exit(1);
		}

		// Login
		await client.login(process.env.BOT_TOKEN);
	} catch (error) {
		client.logger.fatal(error);
		await client.destroy();
		process.exit(1);
	}
}

// Graceful shutdown
process.on('SIGINT', async () => {
	client.logger.info('Shutting down...');
	await client.destroy();
	process.exit(0);
});

process.on('SIGTERM', async () => {
	client.logger.info('Shutting down...');
	await client.destroy();
	process.exit(0);
});

// Handle unhandled errors
process.on('unhandledRejection', (error) => {
	client.logger.error('Unhandled rejection:', error);
});

process.on('uncaughtException', (error) => {
	client.logger.error('Uncaught exception:', error);
});

main();
