# Development

Start with the [Setup Guide](./setup.md). The sample command is defined in [`src/commands/hello.ts`](../../src/commands/hello.ts), and its `commands` export is in [`src/index.ts`](../../src/index.ts).

## Validation

Run the complete local validation suite:

```bash
npm test
```

Build the ESM, CommonJS, and declaration outputs:

```bash
npm run build
```

For CI, `npm run test:ci` runs formatting and lint checks without modifying files, followed by type-checking and unit tests.

## Try the extension

After building, set `AYEY_EXTENSIONS` to the parent directory containing this project and invoke a command, for example:

```bash
AYEY_EXTENSIONS=/path/to/extensions ayey example:hello Ada
```

See the [extension entry point guide](../guides/public-exports.md) before adding commands or changing the package entry point.
