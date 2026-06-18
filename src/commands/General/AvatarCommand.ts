import { ApplyOptions } from '@sapphire/decorators';
import { Command } from '@sapphire/framework';
import type { Message, ChatInputCommandInteraction } from 'discord.js';

/**
 * PREFIX-ONLY COMMAND
 *
 * Prefix usage:  !avatar [@user]
 *
 * This command only works with prefix. No slash command version.
 * To make a prefix-only command, only implement messageRun and do NOT
 * register slash commands (no chatInputRun method).
 */
@ApplyOptions<Command.Options>({
	name: 'avatar',
	description: 'Get user avatar (prefix only)',
	aliases: ['av', 'pfp'],
})
export class AvatarCommand extends Command {
	public async messageRun(message: Message) {
		const target = message.mentions.users.first() || message.author;
		const avatar = target.displayAvatarURL({ size: 2048, extension: 'png' });

		await message.reply({
			content: `Avatar for **${target.username}**`,
			files: [{ attachment: avatar, name: 'avatar.png' }],
		});
	}
}
