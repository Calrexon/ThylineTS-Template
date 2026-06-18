import { ApplyOptions } from '@sapphire/decorators';
import { Command } from '@sapphire/framework';
import type { Message, ChatInputCommandInteraction } from 'discord.js';
import { EmbedBuilder } from 'discord.js';

/**
 * HYBRID COMMAND WITH ARGS
 *
 * Prefix usage:  !announce <channel> <title> <message>
 * Slash usage:   /announce channel:#channel title:Title message:Content
 *
 * Requires: Manage Messages permission
 * Uses preconditions: ['AdminOnly']
 */
@ApplyOptions<Command.Options>({
	name: 'announce',
	description: 'Send an announcement to a channel',
	aliases: ['ann'],
	preconditions: ['AdminOnly'],
})
export class AnnouncementCommand extends Command {
	public async messageRun(message: Message, args: Args) {
		const channel = await args.pick('channel');
		const title = await args.pick('string');
		const content = await args.rest('string');

		const embed = new EmbedBuilder()
			.setTitle(title)
			.setDescription(content)
			.setColor(0x5865f2)
			.setTimestamp();

		if ('send' in channel) {
			await (channel as any).send({ embeds: [embed] });
		}

		await message.reply('Announcement sent!');
	}

	public async chatInputRun(interaction: ChatInputCommandInteraction) {
		const channel = interaction.options.getChannel('channel', true);
		const title = interaction.options.getString('title', true);
		const content = interaction.options.getString('message', true);

		const embed = new EmbedBuilder()
			.setTitle(title)
			.setDescription(content)
			.setColor(0x5865f2)
			.setTimestamp();

		if ('send' in channel) {
			await (channel as any).send({ embeds: [embed] });
		}

		await interaction.reply({ content: 'Announcement sent!', ephemeral: true });
	}
}
