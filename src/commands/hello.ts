import { Command, OptionType, type ParsedArguments } from 'ayey/extension-api';

export class HelloCommand extends Command {
	override key = 'example:hello';
	override description = 'Greet someone by name';

	override positional = [
		{
			key: 'name',
			type: OptionType.string,
			description: 'Name of the person to greet',
		},
	];

	override async handle(args: ParsedArguments): Promise<void> {
		const name = args['name'];
		if (typeof name !== 'string' || name.trim().length === 0) {
			throw new Error('A name is required.');
		}

		process.stdout.write(`Hello, ${name.trim()}!\n`);
	}
}
