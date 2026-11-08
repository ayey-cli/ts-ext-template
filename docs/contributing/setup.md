# Setup Guide

## Requirements

- Node.js 22 or newer
- npm 10.8.2 or newer

## Install dependencies

```bash
npm install
```

The extension uses Ayey and `ts-commands` as peer dependencies. npm installs them for local development so the extension can be type-checked and tested.

## Build and test

```bash
npm run build
npm test
```

To try the built package, set `AYEY_EXTENSIONS` to the directory containing the extension's project directory and run one of its command keys with Ayey.
