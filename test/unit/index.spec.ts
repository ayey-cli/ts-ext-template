import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands } from '../../src';
import { HelloCommand } from '../../src/commands/hello';

describe('HelloCommand extension', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('exports its command for Ayey to load', () => {
		expect(commands).toEqual([HelloCommand]);
		expect(new HelloCommand().key).toBe('example:hello');
	});

	it('greets the provided name', async () => {
		const write = vi
			.spyOn(process.stdout, 'write')
			.mockImplementation(() => true);

		await new HelloCommand().handle({ name: 'Ada' });

		expect(write).toHaveBeenCalledWith('Hello, Ada!\n');
	});

	it('rejects a missing or blank name', async () => {
		await expect(new HelloCommand().handle({ name: '  ' })).rejects.toThrow(
			'A name is required.'
		);
	});
});
