import { ApplyOptions } from '@sapphire/decorators';
import { Command } from '@sapphire/framework';
import type { Message, ChatInputCommandInteraction } from 'discord.js';

/**
 * SLASH-ONLY COMMAND
 *
 * Slash usage:   /userinfo [@user]
 *
 * This command only works as a slash command.
 * To make a slash-only command, only implement chatInputRun.
 * Sapphire will automatically register the slash command but not create a prefix version.
 *
 * Note: Sapphire's auto-generated slash commands are based on the chatInputRun method.
 * If you only define messageRun, it becomes prefix-only.
 * If you define both, it becomes hybrid.
 * If you only define chatInputRun, it becomes slash-only.
 */
@ApplyOptions<Command.Options>({
	name: 'userinfo',
	description: 'Get user information (slash only)',
})
export class UserInfoCommand extends Command {
	public async chatInputRun(interaction: ChatInputCommandInteraction) {
		const target = interaction.options.getUser('user') || interaction.user;

		const embed = {
			color: 0x5865f2,
			title: `User Info: ${target.username}`,
			thumbnail: { url: target.displayAvatarURL({ size: 256 }) },
			fields: [
				{ name: 'ID', value: target.id, inline: true },
				{ name: 'Username', value: target.username, inline: true },
				{ name: 'Bot?', value: target.bot ? 'Yes' : 'No', inline: true },
				{ name: 'Created', value: `<t:${Math.floor(target.createdTimestamp / 1000)}:R>`, inline: true },
			],
		};

		await interaction.reply({ embeds: [embed] });
	}
}
