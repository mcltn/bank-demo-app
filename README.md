# Apex Bank Dashboard

A demo banking dashboard built with Node.js and Express. Designed for presentations and testing environments, this application provides a realistic banking UI powered by flat JSON files — no database, no authentication, and no write operations.

## Pages

- **Dashboard** (`/`) — Financial overview with total balance, monthly income/expenses, savings goal progress, recent transactions, and a spending breakdown by category.
- **Accounts** (`/accounts`) — Lists all accounts (checking, savings, credit) with balances, status badges, and quick access to details.
- **Account Details** (`/accounts/:id`) — Single account view with current/available balance, monthly credit vs. debit summary, and a full transaction history table.
- **Profile** (`/profile`) — Account holder information including contact details, linked accounts, and notification preferences.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js |
| Server | Express 5 |
| Templating | EJS |
| Styling | Vanilla CSS (mobile-first, responsive) |
| Data | Flat JSON files (read-only) |

No build step, no CSS frameworks, no client-side routing.

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later

## Getting Started

### Install dependencies

```bash
npm install
```

### Start the server

```bash
npm start
```

The application will be available at **http://localhost:3000**.

### Start in development mode (auto-restart on file changes)

```bash
npm run dev
```

### Stop the server

From a separate terminal:

```bash
npm run stop
```

Or press `Ctrl+C` in the terminal where the server is running.

## Dev Container (Optional)

The repo includes a `.devcontainer/` config with Node 22 (the same version as the Dockerfile), with dependencies installed automatically.

1. Install [Docker](https://www.docker.com/) and the VS Code **Dev Containers** extension.
2. Open the folder in VS Code and run **Dev Containers: Reopen in Container**.
3. Once it opens, the server starts automatically with `npm run dev` (auto-restarts on file changes) and opens **http://localhost:3000** in your browser.

## Running with Docker (Optional)

### Build the image

```bash
docker build -t bank-dashboard .
```

### Run the container

```bash
docker run -d -p 3000:3000 --name bank-dashboard bank-dashboard
```

The application will be available at **http://localhost:3000**.

To map to a different host port (e.g. 8080):

```bash
docker run -d -p 8080:3000 --name bank-dashboard bank-dashboard
```

### Stop the container

```bash
docker stop bank-dashboard
```

### Remove the container

```bash
docker rm bank-dashboard
```

## Project Structure

```
bank-dashboard/
├── server.js              # Express application entry point
├── stop.js                # CLI script to stop the running server
├── data/
│   ├── user.json          # Account holder profile
│   ├── accounts.json      # Bank accounts (checking, savings, credit)
│   └── transactions.json  # Transaction history across all accounts
├── routes/
│   ├── api.js             # JSON API endpoints
│   └── pages.js           # Server-rendered page routes
├── services/
│   └── dataService.js     # Reads and computes data from JSON files
├── views/
│   ├── partials/
│   │   ├── head.ejs       # Shared HTML head, sidebar, and mobile header
│   │   └── foot.ejs       # Bottom nav and closing tags
│   ├── dashboard.ejs
│   ├── profile.ejs
│   ├── accounts.ejs
│   ├── accountDetails.ejs
│   └── 404.ejs
└── public/
    ├── css/styles.css     # All styles, mobile-first with responsive breakpoints
    ├── js/main.js         # Sidebar toggle (minimal client-side JS)
    └── images/logo.svg
```

## API Endpoints

All endpoints return JSON and are prefixed with `/api`.

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/user` | User profile |
| GET | `/api/accounts` | All accounts |
| GET | `/api/accounts/:id` | Single account by ID |
| GET | `/api/accounts/:id/transactions` | Transactions for an account |
| GET | `/api/transactions/recent` | Last 5 transactions across all accounts |
| GET | `/api/summary` | Dashboard summary (totals, category breakdown) |

## Responsive Design

The layout adapts across three breakpoints:

- **Desktop** (>1024px) — Fixed sidebar navigation, multi-column grids
- **Tablet** (640–1024px) — Collapsible sidebar, two-column grids
- **Mobile** (<640px) — Hamburger menu, bottom tab bar, single-column layout
