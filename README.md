# ABCD Finance Tracker

A production-ready Personal Finance Tracker mobile app for **ABCD Ltd**, built with React Native and Expo.

## Features

- **Authentication** — Email/password login via MockAPI, AsyncStorage session persistence
- **Dashboard** — Summary cards, budget progress, spending pie chart, recent expenses, quick actions
- **Expense Management** — Add, list, view details, delete with confirmation and optimistic updates
- **Profile & Settings** — User profile, dark/light theme, budget notifications
- **Offline caching** — Expenses cached locally when network fails

## Tech Stack

- React Native + Expo SDK 56
- Axios (API layer)
- React Navigation (Stack + Bottom Tabs)
- Context API (Auth, Expenses, Theme)
- AsyncStorage
- React Native Paper
- react-native-chart-kit
- expo-notifications

## Getting Started

```bash
cd abcd-finance
npm install
npx expo start
```

Press `i` for iOS simulator, `a` for Android emulator, or scan the QR code with Expo Go.

## API Endpoints

| Resource  | URL |
|-----------|-----|
| Users     | `https://67ac71475853dfff53dab929.mockapi.io/api/v1/users` |
| Expenses  | `https://67ac71475853dfff53dab929.mockapi.io/api/v1/expenses` |

### Login

Query users by username (email):

```
GET /users?username=user@email.com
```

Compare password locally, then persist user in AsyncStorage.

## Architecture (for presentations)

See **[ARCHITECTURE.md](./ARCHITECTURE.md)** for layer diagrams, data flow, and demo talking points.

**Data flow:** `Screen` → `Hook` → `Context` → `Service` → `API`

## Project Structure

```
src/
├── api/              # HTTP layer (Axios only)
├── services/         # Business logic
├── context/          # Global state (Auth, Expenses, Theme)
├── hooks/            # Reusable screen logic
├── components/       # UI only (no API calls)
│   ├── common/       # Layout, cards, modals
│   ├── auth/         # Login UI
│   ├── expense/      # Expense UI
│   └── dashboard/    # Dashboard sections
├── screens/          # Thin composers (one per route)
├── navigation/       # Routes & tab config
├── providers/        # AppProviders
├── utils/            # Pure helpers
├── constants/        # Config & categories
└── styles/           # Theme & spacing
```

## Screens

| Screen | Description |
|--------|-------------|
| Splash | Branded loading screen |
| Login | Email validation, error handling, loading state |
| Dashboard | Welcome, totals, chart, budget bar, recent expenses |
| Expenses | Search, category filter, sort, pull-to-refresh, delete |
| Add Expense | Validated form with categories |
| Expense Details | Full expense info + delete |
| Profile | User info, stats, logout |
| Settings | Dark mode, notifications info |

## License

MIT
