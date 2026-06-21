# React Resume Builder (with Auth)

A React single-page application for building, previewing, saving, and printing resumes, with Firebase-backed authentication and per-user resume storage.

## Features

- **Authentication** — sign up, login, logout, and password reset, via Firebase Auth
- **Protected routes** — resume editing and profile pages require a logged-in user
- **Resume editor** — section-based editor (Basic Info, Work Experience, Projects, Education, Achievements, Summary, Other), with live preview
- **Save & view resumes** — resumes are saved to Firestore per user and can be revisited from the Profile page
- **Print/export** — resumes can be printed directly from the browser via `react-to-print`
- **Color customization** — resume accent color can be changed per resume

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 17, React Router 5 |
| Auth | Firebase Authentication |
| Database | Firebase Firestore |
| File storage | Firebase Storage |
| Analytics/monitoring | Firebase Analytics, Firebase Performance (production only) |
| Icons | react-feather |
| Print | react-to-print |

## Project structure

```
src/
├── components/
│   ├── Authentication/   # Login, Signup, ForgotPassword
│   ├── Body/               # Main layout body + Navbar
│   ├── context/            # AuthContext (Firebase auth state)
│   ├── Editor/              # Section-based resume editor
│   ├── Header/              # Page header
│   ├── InputControl/        # Reusable form input
│   ├── Profile/              # Profile page + ViewResume
│   ├── ProtectedRoute/       # Route guard for authenticated pages
│   └── Resume/                # Resume preview/render component
├── firebase.js                 # Firebase initialization
└── App.js                       # Routes and layout
```

## Getting started

### Prerequisites
- Node.js
- A Firebase project (Authentication, Firestore, and Storage enabled)

### Setup

```bash
npm install
cp .env.example .env
# fill in .env with your Firebase project's config values
npm start
```

The app runs at `http://localhost:3000`.

### Environment variables

See `.env.example`. All values come from your Firebase project settings (Project Settings → General → Your apps → SDK setup and configuration):

- `REACT_APP_FIREBASE_API_KEY`
- `REACT_APP_FIREBASE_AUTH_DOMAIN`
- `REACT_APP_FIREBASE_PROJECT_ID`
- `REACT_APP_FIREBASE_STORAGE_BUCKET`
- `REACT_APP_FIREBASE_MESSAGING_SENDER_ID`
- `REACT_APP_FIREBASE_APP_ID`
- `REACT_APP_FIREBASE_MEASUREMENT_ID`

> Note: Firebase's client-side config values are not secret in the traditional sense — they're expected to be visible in the browser bundle, and Firebase's actual security boundary is enforced through Firestore and Storage security rules, not by hiding these values. They're still kept out of version control here as good practice, and so anyone forking this repo configures their own Firebase project rather than pointing at the original one.

## Available scripts

- `npm start` — runs the app in development mode
- `npm run build` — builds the app for production
- `npm test` — runs tests
