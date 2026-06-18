import { ApplyOptions } from '@sapphire/decorators';
import { Command } from '@sapphire/framework';
import type { Message, ChatInputCommandInteraction } from 'discord.js';

/**
 * HYBRID COMMAND - Works with both prefix and slash command
 *
 * Prefix usage:  !ping
 * Slash usage:   /ping
 */
@ApplyOptions<Command.Options>({
	name: 'ping',
	description: 'Check bot latency and API response time',
	aliases: ['pong'],
})
export class PingCommand extends Command {
	public async messageRun(message: Message) {
		const msg = await message.reply('Pinging...');
		const latency = msg.createdTimestamp - message.createdTimestamp;
		const content = `Pong!\nLatency: \`${latency}ms\`\nAPI: \`${Math.round(message.client.ws.ping)}ms\``;
		await msg.edit(content);
	}

	public async chatInputRun(interaction: ChatInputCommandInteraction) {
		const reply = await interaction.reply({ content: 'Pinging...', withResponse: true });
		const latency = reply.response!.createdTimestamp - interaction.createdTimestamp;
		const content = `Pong!\nLatency: \`${latency}ms\`\nAPI: \`${Math.round(interaction.client.ws.ping)}ms\``;
		await interaction.editReply(content);
	}
}
