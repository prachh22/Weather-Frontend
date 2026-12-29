# Weather Frontend

A React + TypeScript web application scaffolded with Vite, Mantine UI, and Redux Toolkit.

## Tech Stack

| Layer             | Choice                           | Version  |
|-------------------|----------------------------------|----------|
| Framework         | React                            | 19.3.1   |
| Language          | TypeScript                       | 5.9.3    |
| Build tool        | Vite                             | 8.4.6    |
| UI library        | Mantine                          | 9.9.2    |
| State management  | Redux Toolkit + React-Redux      | 2.17.0   |
| Linting           | ESLint 9 + typescript-eslint 8   | 9.39.5   |
| Formatting        | Prettier                         | 3.10.3   |
| Package manager   | npm                              | —        |

> **Note:** TypeScript 5.9.3 is pinned (not 7.x) because `@typescript-eslint@8.x` peer-deps
> require `>=4.8.4 <6.1.0`. Upgrade once typescript-eslint ships support for TS 7.

> **Note:** ESLint 9.39.5 is pinned (not 10.x) because `eslint-plugin-react@7.x` peer-deps
> declare `^9.7` support. Upgrade once a compatible release of eslint-plugin-react ships.

## Getting Started

```bash
npm install
npm run dev      # start Vite dev server on http://localhost:3000
```

## Scripts

| Command              | Description                          |
|----------------------|--------------------------------------|
| `npm run dev`        | Start development server             |
| `npm run build`      | Type-check + production build        |
| `npm run preview`    | Preview the production build locally |
| `npm run lint`       | Lint source files with ESLint        |
| `npm run format`     | Format source files with Prettier    |
| `npm run format:check` | Check formatting without writing   |
| `npm run typecheck`  | Type-check without emitting files    |

## Project Structure

```
src/
├── app/           # App shell / root component
├── components/    # Reusable UI components
├── features/      # Redux slices + feature-specific components
├── hooks/         # Custom React hooks (incl. typed Redux hooks)
├── pages/         # Route-level page components
├── services/      # API clients (use RTK Query for data fetching)
├── store/         # Redux store configuration
├── types/         # Shared TypeScript types
└── utils/         # Shared utility functions
```

## State Management

The store is configured in `src/store/index.ts`. Feature state lives in
`src/features/<feature>/` as a Redux Toolkit slice. Import typed hooks from
`src/hooks/redux.ts` (`useAppDispatch`, `useAppSelector`) instead of the
generic React-Redux ones.

## Security Audit

Audited at scaffold time with `npm audit`: **0 vulnerabilities found.**
