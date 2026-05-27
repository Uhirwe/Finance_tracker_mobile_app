# Architecture Guide (for presentation)

This app follows **Clean Architecture** with clear layers. Data flows in one direction:

```
Screens  →  Hooks  →  Context  →  Services  →  API
   ↓
Components (UI only, no API calls)
```

## Layer responsibilities

| Layer | Folder | Role | Example |
|-------|--------|------|---------|
| **Presentation** | `screens/`, `components/` | What the user sees | `LoginScreen`, `ExpenseCard` |
| **State** | `context/`, `hooks/` | App state & screen logic | `AuthContext`, `useLogin` |
| **Business** | `services/` | Rules & orchestration | `authService.login()` |
| **Data** | `api/` | HTTP only | `usersApi.getByUsername()` |
| **Shared** | `utils/`, `constants/`, `types/` | Helpers & config | `validateEmail`, `API_BASE_URL` |

## Key modules to explain

### 1. Authentication flow
1. `LoginScreen` uses `useLogin` hook
2. `useLogin` calls `AuthContext.login()`
3. `AuthContext` delegates to `authService.login()`
4. `authService` calls `usersApi` → compares password → `storageService.saveUser()`
5. `RootNavigator` reads `isAuthenticated` and shows Dashboard tabs

### 2. Expense flow
1. Screens use `useExpenses()` from `ExpenseContext`
2. Context calls `expenseService` (never calls API directly)
3. `expenseService` uses `expensesApi` + offline cache via `storageService`
4. UI updates optimistically on delete (rollback on error)

### 3. Theming
- `ThemeContext` stores light/dark mode
- `useThemeColors()` gives screens consistent colors
- `AppProviders` wraps Paper + Navigation themes

## Folder map

```
src/
├── api/              # Axios + endpoint functions
├── services/         # Business logic (auth, expenses, storage)
├── context/          # Global React state (Auth, Expenses, Theme)
├── hooks/            # Reusable screen logic
├── components/       # Dumb UI building blocks
│   ├── common/       # Buttons, cards, modals, layout
│   ├── auth/         # Login-specific UI
│   ├── expense/      # Expense list/form/detail UI
│   └── dashboard/    # Dashboard widgets
├── screens/          # One screen = compose hooks + components
├── navigation/       # Routes only
├── utils/            # Pure functions (validation, formatting)
├── constants/        # Config & categories
└── types/            # TypeScript interfaces
```

## Design principles used

1. **Single responsibility** — Each file does one job
2. **Separation of concerns** — Screens don't call Axios directly
3. **Composition** — Large screens split into section components
4. **Barrel exports** — `import { useAuth } from '../context'` via `index.ts`
5. **Custom hooks** — Form logic & side effects live in `hooks/`, not screens
