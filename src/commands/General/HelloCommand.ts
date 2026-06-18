import { ApplyOptions } from '@sapphire/decorators';
import { Command } from '@sapphire/framework';
import type { Message, ChatInputCommandInteraction } from 'discord.js';

/**
 * HYBRID COMMAND - Works with both prefix and slash command
 *
 * Prefix usage:  !hello
 * Slash usage:   /hello
 */
@ApplyOptions<Command.Options>({
	name: 'hello',
	description: 'Say hello to the bot',
	aliases: ['hi', 'hey'],
})
export class HelloCommand extends Command {
	public async messageRun(message: Message) {
		await message.reply(`Hello ${message.author}! How are you today?`);
	}

	public async chatInputRun(interaction: ChatInputCommandInteraction) {
		await interaction.reply(`Hello ${interaction.user}! How are you today?`);
	}
}
