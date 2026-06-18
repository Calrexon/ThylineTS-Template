import { ApplyOptions } from '@sapphire/decorators';
import { Listener } from '@sapphire/framework';
import { ActivityType, type Client } from 'discord.js';

@ApplyOptions<Listener.Options>({
	name: 'Ready',
	event: 'clientReady',
	once: true,
})
export class ReadyListener extends Listener {
	public async run(client: Client) {
		const user = client.user!;

		this.container.logger.info('═══════════════════════════════════════');
		this.container.logger.info(`  Bot Online: ${user.tag}`);
		this.container.logger.info(`  ID: ${user.id}`);
		this.container.logger.info(`  Servers: ${client.guilds.cache.size}`);
		this.container.logger.info(`  Users: ${client.users.cache.size}`);
		this.container.logger.info('═══════════════════════════════════════');

		// Set custom status/activity
		// ActivityType options:
		//   Playing, Streaming, Listening, Watching, Competing, Custom
		user.setActivity({
			name: 'with Sapphire Framework',
			type: ActivityType.Playing,
		});

		// Alternative status examples (uncomment one):
		//
		// user.setActivity({
		// 	name: 'your messages',
		// 	type: ActivityType.Watching,
		// });
		//
		// user.setActivity({
		// 	name: 'https://example.com',
		// 	type: ActivityType.Streaming,
		// });
		//
		// user.setActivity({
		// 	name: 'music',
		// 	type: ActivityType.Listening,
		// });
		//
		// user.setActivity({
		// 	name: 'a tournament',
		// 	type: ActivityType.Competing,
		// });
		//
		// Custom status (shows as "Custom Status: Hello!")
		// user.setPresence({
		// 	status: 'online', // online, idle, dnd, invisible
		// 	activities: [{
		// 		name: 'Custom Status',
		// 		type: ActivityType.Custom,
		// 		state: 'Hello everyone!',
		// 	}],
		// });
	}
}
