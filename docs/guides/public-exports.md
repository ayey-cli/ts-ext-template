# Extension Entry Point and Commands

Ayey extensions use `exports` or `main` entry point; alternatively, it must provide `index.mjs`, `index.js`, or `index.cjs` at its root.

The loaded module must export a `commands` array. Every item must be a command class extending `Command` from `ayey/extension-api` or `ts-commands`.

## Define a command

The starter command in [`src/commands/hello.ts`](../../src/commands/hello.ts) shows the required class properties, a positional string argument, input validation, and output:

```ts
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
```

## Export commands

Export the command constructors in a named `commands` array:

```ts
export const commands = [HelloCommand];
```

## Package dependencies

Declare both `ayey` and `ts-commands` as peer dependencies. This makes the extension's required host APIs explicit and avoids bundling another copy of those APIs into the extension. Keep them in development dependencies as well when you need their types and APIs to build and test locally.
