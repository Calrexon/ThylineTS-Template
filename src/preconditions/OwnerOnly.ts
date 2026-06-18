import { Precondition } from '@sapphire/framework';
import type { Message, CommandInteraction } from 'discord.js';

export class OwnerOnly extends Precondition {
	public async messageRun(message: Message) {
		return message.author.id === process.env.OWNER_ID
			? this.ok()
			: this.error({ message: 'Only the bot owner can use this command.' });
	}

	public async chatInputRun(interaction: CommandInteraction) {
		return interaction.user.id === process.env.OWNER_ID
			? this.ok()
			: this.error({ message: 'Only the bot owner can use this command.' });
	}
}

declare module '@sapphire/framework' {
	interface Preconditions {
		OwnerOnly: never;
	}
}
