# Deployment

## Verify the package

Before publishing, run the checks and build:

```bash
npm run test:ci
npm run build
npm pack --dry-run
```

Check that the package metadata, peer dependency ranges, command keys, and published files are correct. The build output in `dist/` is the package entry point used by Ayey.

## Publish

Publish to the configured npm registry when the package is ready:

```bash
npm publish
```

Consumers must install the extension and ensure its package directory is an immediate subdirectory of the path in `AYEY_EXTENSIONS`. They also need a compatible Ayey installation to provide the extension API.
