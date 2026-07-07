# Farm Expense Tracker

A farm management app to track expenses across production cycles for pig fatteners and breeders.

<p align="center">
  <img src="./public/farm-expense-tracker.jpeg" alt="Farm Expense Tracker" width="640" />
</p>

## About

Farm Expense Tracker is purpose-built for small to mid-scale pig farms. Instead of spreadsheets or generic accounting tools, it organizes your farm around **production cycles** — each batch of pigs you raise from purchase to harvest.

A **Cycle** represents a group of pigs (fatteners or breeders) started on a given date. You track every expense tied to that cycle: **feeds**, **medicines**, and **other costs**. When the cycle finishes, you record a **Harvest** — this closes the cycle and makes it read-only. The dashboard aggregates statistics across all cycles so you always know your active capital, total heads, and expense breakdowns at a glance.

## Features

- **Cycle Management** — Create, edit, and delete production cycles. Each cycle tracks number of heads, initial capital, purchase date, and status (ongoing / completed).
- **Expense Tracking** — Log expenses by type (feeds, medicine, other) with name, quantity, amount, description, remarks, and purchase date.
- **Harvest Recording** — Record a harvest to mark a cycle complete. Deleting a harvest reopens the cycle for further expenses.
- **Data Tables** — Sortable, filterable tables for cycles and expenses with per-column sorting and row actions.
- **Statistics Dashboard** — Aggregate views showing total cycles, active capital, total number of heads, and expense summaries.
- **Role-Based Access** — Admin and user roles managed through Supabase authentication.

## Tech Stack

| Technology | Description |
|---|---|
| [React 19](https://react.dev) | UI library with server components and modern React patterns |
| [TypeScript](https://www.typescriptlang.org) | Type-safe JavaScript |
| [Vite 7](https://vite.dev) | Fast dev server and build tool |
| [Tailwind CSS 4](https://tailwindcss.com) | Utility-first CSS framework |
| [shadcn/ui](https://ui.shadcn.com) | Accessible component library built on Radix UI primitives |
| [Supabase](https://supabase.com) | Open-source Firebase alternative — PostgreSQL database, auth, and API |
| [TanStack React Query 5](https://tanstack.com/query/latest) | Server state management and data fetching |
| [TanStack React Table 8](https://tanstack.com/table/latest) | Headless UI for building sortable data tables |
| [Zustand 5](https://zustand.docs.pmnd.rs) | Lightweight client state management |
| [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) | Performant form validation with schema-based typing |
| [React Router 7](https://reactrouter.com) | Client-side routing |
| [date-fns](https://date-fns.org) | Date utility library |
| [sonner](https://sonner.emilkowal.ski) | Toast notifications |
| [lucide-react](https://lucide.dev) | Open-source icon library |

## Getting Started

```bash
pnpm install
pnpm supabase-start
pnpm dev
```

Runs on `http://localhost:3000`.

## Scripts

| Script | Purpose |
|---|---|
| `pnpm dev` | Start dev server |
| `pnpm build` | Type-check and build |
| `pnpm lint` | Run ESLint |
| `pnpm supabase-start` | Start local Supabase services |
| `pnpm supabase-stop` | Stop local Supabase |
| `pnpm supabase-push` | Push database migrations |
| `pnpm supabase-reset` | Reset local database |
| `pnpm supabase-types` | Generate TypeScript types from database schema |
| `pnpm supabase-dump` | Dump local database data to seed file |
