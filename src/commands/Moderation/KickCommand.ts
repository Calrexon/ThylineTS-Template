import { ApplyOptions } from '@sapphire/decorators';
import { Command } from '@sapphire/framework';
import type { Message, ChatInputCommandInteraction } from 'discord.js';
import { PermissionsBitField } from 'discord.js';

/**
 * HYBRID COMMAND WITH PERMISSIONS
 *
 * Prefix usage:  !kick @user [reason]
 * Slash usage:   /kick user:@user reason:reason
 *
 * Requires: Kick Members permission
 */
@ApplyOptions<Command.Options>({
	name: 'kick',
	description: 'Kick a member from the server',
	preconditions: ['AdminOnly'],
	requiredClientPermissions: [PermissionsBitField.Flags.KickMembers],
})
export class KickCommand extends Command {
	public async messageRun(message: Message) {
		const target = message.mentions.users.first();
		if (!target) {
			await message.reply('Please mention a user to kick.');
			return;
		}

		const member = message.guild?.members.cache.get(target.id);
		if (!member) {
			await message.reply('User not found in this server.');
			return;
		}

		await member.kick();
		await message.reply(`Kicked **${target.username}**`);
	}

	public async chatInputRun(interaction: ChatInputCommandInteraction) {
		const target = interaction.options.getUser('user', true);
		const reason = interaction.options.getString('reason') || 'No reason provided';

		const member = interaction.guild?.members.cache.get(target.id);
		if (!member) {
			await interaction.reply({ content: 'User not found.', ephemeral: true });
			return;
		}

		await member.kick(reason);
		await interaction.reply(`Kicked **${target.username}**\nReason: ${reason}`);
	}
}
