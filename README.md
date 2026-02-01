# KEPLER Football App

A minimalist mobile app for exploring football data through an interactive 3D globe interface.

## Features

- **3D Globe Interface**: Interactive, rotatable Earth with stadium markers
- **Geographic Exploration**: Browse football data by location
- **Team Details**: View team information, upcoming matches, and add to favorites
- **Search**: Search teams and leagues with debounced input
- **Real-time Updates**: Live match score updates via Socket.IO
- **User Authentication**: Email/password and social login support

## Tech Stack

### Frontend
- React Native + TypeScript
- React Navigation (Stack + Bottom Tabs)
- Zustand (State Management)
- TanStack Query (Server State)
- React Native Paper (UI Components)
- WebView with Three.js Globe (3D Globe)

### Backend
- Node.js + Express + TypeScript
- PostgreSQL + Prisma ORM
- JWT Authentication
- Socket.IO (Real-time updates)
- API-Football Integration

## Setup

### Prerequisites
- Node.js >= 18
- PostgreSQL database
- API-Football API key (from RapidAPI)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your:
- `DATABASE_URL` (PostgreSQL connection string)
- `JWT_SECRET` (secret key for JWT tokens)
- `API_FOOTBALL_KEY` (your RapidAPI key)

4. Set up database:
```bash
npm run prisma:generate
npm run prisma:migrate
```

5. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to project root:
```bash
cd ..
```

2. Install dependencies:
```bash
npm install
```

3. For iOS (if on Mac):
```bash
cd ios && pod install && cd ..
```

4. Start Metro bundler:
```bash
npm start
```

5. Run on Android:
```bash
npm run android
```

Or run on iOS:
```bash
npm run ios
```

## Project Structure

```
KeplerApp/
├── src/
│   ├── components/      # Reusable components
│   ├── screens/         # Screen components
│   ├── navigation/      # Navigation setup
│   ├── store/          # Zustand stores
│   ├── api/            # API client functions
│   ├── services/       # Services (Socket.IO, etc.)
│   ├── hooks/          # Custom hooks
│   ├── types/          # TypeScript types
│   └── utils/          # Utility functions
└── backend/
    ├── src/
    │   ├── routes/     # Express routes
    │   ├── services/   # Business logic
    │   ├── middleware/ # Auth middleware
    │   └── utils/      # Utilities
    └── prisma/         # Database schema
```

## Environment Variables

### Backend (.env)
- `PORT`: Server port (default: 3000)
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: Secret for JWT tokens
- `API_FOOTBALL_KEY`: RapidAPI key for API-Football
- `CORS_ORIGIN`: Frontend URL for CORS

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Teams
- `GET /api/teams` - Get all teams
- `GET /api/teams/:id` - Get team by ID
- `GET /api/teams/:id/matches` - Get team matches

### Search
- `GET /api/search/teams?q=query` - Search teams
- `GET /api/search/leagues?q=query` - Search leagues

### Matches
- `GET /api/matches` - Get all matches
- `GET /api/matches/live` - Get live matches
- `PATCH /api/matches/:id` - Update match (for real-time)

## Development

- Backend runs on `http://localhost:3000`
- Frontend Metro bundler runs on `http://localhost:8081`
- Update `API_BASE_URL` in `src/api/backendApi.ts` for production

## License

ISC
