import { Precondition } from '@sapphire/framework';
import type { Message, CommandInteraction } from 'discord.js';

export class AdminOnly extends Precondition {
	public async messageRun(message: Message) {
		if (!message.guild) return this.error({ message: 'This command can only be used in a server.' });
		if (message.member?.permissions.has('Administrator')) return this.ok();
		return this.error({ message: 'You need Administrator permission to use this command.' });
	}

	public async chatInputRun(interaction: CommandInteraction) {
		if (!interaction.guild) return this.error({ message: 'This command can only be used in a server.' });
		if (interaction.memberPermissions?.has('Administrator')) return this.ok();
		return this.error({ message: 'You need Administrator permission to use this command.' });
	}
}

declare module '@sapphire/framework' {
	interface Preconditions {
		AdminOnly: never;
	}
}
