# Product Requirements Document: Bank Dashboard Demo Application

## Overview

A read-only banking dashboard demo application built with Node.js. The application uses flat JSON files as a mock database and is designed for demonstration purposes only — no write-back or authentication is required. The UI must be responsive across mobile and desktop viewports with a clean, professional financial aesthetic.

---

## Goals

- Provide a realistic-looking banking dashboard suitable for demos and presentations
- Support fluid, responsive layouts for mobile (320px+) and desktop (1440px+) screens
- Keep the stack simple: Node.js backend, vanilla or lightweight frontend, JSON file data
- Read-only — no mutations, no auth, no session management

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Runtime | Node.js (LTS) |
| Server | Express.js |
| Templating / Frontend | EJS templates with vanilla CSS and minimal JS (no heavy framework) |
| Data | Flat JSON files in a `/data` directory |
| Styling | Custom CSS with CSS variables for theming; no UI framework |
| Responsive | CSS Grid + Flexbox, mobile-first media queries |

---

## Pages

### 1. Dashboard (Home) — `/`

The primary landing page showing a high-level financial snapshot.

**Content:**
- Greeting banner with user's name and current date
- Summary cards row:
  - Total balance across all accounts
  - Monthly income (sum of recent credits)
  - Monthly expenses (sum of recent debits)
  - Savings goal progress (percentage bar)
- Recent transactions list (last 5 across all accounts)
- Quick-links to each account
- Spending breakdown chart (by category, rendered via lightweight inline SVG or CSS)

**Layout:**
- Desktop: 3–4 column grid for summary cards, two-column layout for transactions + chart
- Mobile: single-column stack, cards scroll horizontally if needed

---

### 2. Profile — `/profile`

Displays the account holder's personal and contact information.

**Content:**
- Avatar placeholder (initials-based)
- Full name, email, phone number
- Mailing address
- Account membership date
- Linked accounts summary (count and types)
- Notification preferences (display-only toggles, non-functional)

**Layout:**
- Desktop: centered card with two-column detail grid
- Mobile: full-width card, single-column details

---

### 3. Account Summary — `/accounts`

Lists all accounts belonging to the user with key metrics.

**Content:**
- Account cards, one per account, showing:
  - Account nickname (e.g., "Primary Checking")
  - Account type (Checking, Savings, Credit Card)
  - Account number (masked, last 4 digits visible)
  - Current balance
  - Status indicator (Active / Frozen)
- Each card links to the Account Details page

**Layout:**
- Desktop: 2–3 column grid of account cards
- Mobile: single-column stacked cards

---

### 4. Account Details — `/accounts/:id`

Deep-dive into a single account with recent activity.

**Content:**
- Account header:
  - Account nickname and type
  - Full masked account number
  - Current balance (large, prominent)
  - Available balance
  - Account status badge
- Recent activity table:
  - Date, description, category, amount (color-coded credit/debit), running balance
  - 20 most recent transactions
  - Category icons or colored dots
- Monthly summary bar:
  - Total credits vs. total debits for the current month

**Layout:**
- Desktop: header section above a full-width transaction table
- Mobile: header stacks vertically, transaction table becomes a card-per-row list

---

## Data Schema (JSON Files)

All files live in `/data`.

### `user.json`
```json
{
  "id": "usr_001",
  "firstName": "Alexandra",
  "lastName": "Morgan",
  "email": "alexandra.morgan@email.com",
  "phone": "+1 (555) 234-5678",
  "address": {
    "street": "742 Evergreen Lane",
    "city": "Westfield",
    "state": "CA",
    "zip": "90210"
  },
  "memberSince": "2019-03-15",
  "avatarColor": "#2563EB"
}
```

### `accounts.json`
```json
[
  {
    "id": "acct_checking_01",
    "userId": "usr_001",
    "type": "checking",
    "nickname": "Primary Checking",
    "accountNumber": "****4521",
    "routingNumber": "****0012",
    "balance": 12450.83,
    "availableBalance": 12200.00,
    "status": "active",
    "openedDate": "2019-03-15"
  }
]
```

### `transactions.json`
```json
[
  {
    "id": "txn_001",
    "accountId": "acct_checking_01",
    "date": "2026-06-28",
    "description": "Whole Foods Market",
    "category": "Groceries",
    "amount": -87.34,
    "runningBalance": 12450.83,
    "type": "debit"
  }
]
```

---

## API Endpoints

All endpoints return JSON. The EJS pages call these internally during server-side rendering.

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/user` | Returns user profile |
| GET | `/api/accounts` | Returns all accounts |
| GET | `/api/accounts/:id` | Returns single account |
| GET | `/api/accounts/:id/transactions` | Returns transactions for an account |
| GET | `/api/transactions/recent` | Returns last 5 transactions across all accounts |
| GET | `/api/summary` | Returns computed dashboard summary (totals, category breakdown) |

---

## Design Guidelines

### Color Palette
- **Primary:** `#1E3A5F` (dark navy) — headers, nav, primary buttons
- **Accent:** `#2563EB` (blue) — links, active states, highlights
- **Success / Credit:** `#16A34A` (green)
- **Danger / Debit:** `#DC2626` (red)
- **Background:** `#F8FAFC` (light gray)
- **Surface:** `#FFFFFF` (card backgrounds)
- **Text primary:** `#1E293B`
- **Text secondary:** `#64748B`
- **Border:** `#E2E8F0`

### Typography
- Font family: system font stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`)
- Headings: semibold, navy
- Body: regular weight, dark slate
- Monospaced for account numbers and amounts: `"SF Mono", "Cascadia Code", "Consolas", monospace`

### Components
- **Navigation:** Fixed left sidebar on desktop (collapsible), bottom tab bar on mobile
- **Cards:** White background, subtle `box-shadow`, 8px border-radius
- **Tables:** Alternating row shading on desktop, card-per-row on mobile
- **Badges:** Rounded pills for status (green = active, yellow = pending, red = frozen)
- **Amounts:** Right-aligned, green for credits with `+` prefix, red for debits with `−` prefix

### Spacing
- Base unit: 4px
- Card padding: 24px
- Grid gap: 16px (mobile), 24px (desktop)
- Page max-width: 1200px, centered

### Breakpoints
| Name | Width |
|------|-------|
| Mobile | < 640px |
| Tablet | 640px – 1024px |
| Desktop | > 1024px |

---

## Navigation Structure

```
├── Dashboard (/)
├── Profile (/profile)
├── Accounts (/accounts)
│   └── Account Details (/accounts/:id)
```

Sidebar/tab bar items: Dashboard, Accounts, Profile.
Account Details is reached by clicking an account card — it is not a top-level nav item.

---

## File Structure

```
bank-dashboard/
├── package.json
├── server.js                  # Express app entry point
├── data/
│   ├── user.json
│   ├── accounts.json
│   └── transactions.json
├── routes/
│   ├── pages.js               # EJS page routes
│   └── api.js                 # JSON API routes
├── services/
│   └── dataService.js         # Reads and parses JSON files
├── views/
│   ├── layout.ejs             # Shared HTML shell (head, nav, footer)
│   ├── dashboard.ejs
│   ├── profile.ejs
│   ├── accounts.ejs
│   └── accountDetails.ejs
├── public/
│   ├── css/
│   │   └── styles.css         # All styles, mobile-first
│   ├── js/
│   │   └── main.js            # Minimal client-side JS (nav toggle, formatting)
│   └── images/
│       └── logo.svg
└── PRD.md
```

---

## Non-Goals

- No authentication or login screen
- No write operations (no forms that submit data)
- No real database or ORM
- No build step (no Webpack, Vite, or bundler)
- No third-party CSS frameworks (Bootstrap, Tailwind)
- No client-side routing (SPA) — traditional server-rendered pages

---

## Success Criteria

1. All four pages render correctly on Chrome, Firefox, and Safari
2. Layout is usable and visually clean at 375px (mobile) and 1440px (desktop)
3. Page load time under 500ms (local, no external dependencies)
4. Data flows correctly from JSON files through API to rendered pages
5. No JavaScript errors in console during normal navigation
