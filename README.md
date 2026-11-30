# Project Node URL Shortener

Built with [React Router](https://reactrouter.com) (framework mode, the successor to Remix) and Firebase.

## Requirements

- Node.js 26 (LTS) — run `nvm use` to pick up the version from `.nvmrc`
- A `.env` file with the Firebase config (`API_KEY`, `AUTH_DOMAIN`, `PROJECT_ID`, `STORAGE_BUCKET`, `MESSAGING_SENDER_ID`, `APP_ID`, `MEASUREMENT_ID`)

This repository contains the following NPM scripts to help you manage and develop your project.

## Available Scripts

In the project directory, you can run:

### `npm run build`

This script runs the React Router (Vite) build to compile and bundle your application for production deployment. It generates `build/client` and `build/server`.

```bash
npm run build
```

### `npm run dev`

Use this script to start the React Router (Vite) development server. It allows you to work on your project with hot module reloading and other development features.

```bash
npm run dev
```

### `npm start`

This script serves the built application using `react-router-serve`. It's useful for testing your production-ready application locally.

```bash
npm start
```

### `npm run typecheck`

This script generates React Router route types and runs TypeScript's type checking on your project's codebase. It helps catch type-related errors early in your development process.

```bash
npm run typecheck
```

### `npm run lint`

Runs ESLint (flat config in `eslint.config.js`).

```bash
npm run lint
```

## Usage

To use these scripts, open your terminal and navigate to the project directory. Then, run the desired script using the `npm run` command followed by the script name. For example, to build your project, you would run:

```bash
npm run build
```

## License

This project is licensed under the MIT License (Open source).
