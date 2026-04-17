# Walletix

Walletix is a React + TypeScript + Vite personal finance dashboard. It includes auth, transactions, insights, and settings pages with Firebase backend support.

## Features

- Firebase authentication
- Transaction management
- Dashboard overview
- Spending and category insights
- User settings and preferences

## Tech stack

- React 19
- TypeScript
- Vite
- Firebase
- Recharts
- React Router DOM

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a root `.env` file with your Firebase configuration.

3. Start the development server:

```bash
npm run dev
```

## Environment variables

Create a `.env` file in the project root with the following values:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

> These values are currently taken from the existing Firebase config in the project. If you want to use your own Firebase project, replace them with your own settings.

## Available scripts

- `npm run dev` — start development server
- `npm run build` — build production files
- `npm run preview` — preview production build locally
- `npm run lint` — run ESLint

## Notes

- The Firebase configuration is loaded from environment variables in `src/firebase/firebaseConfig.js`.
- `.env` is excluded from version control via `.gitignore`.
