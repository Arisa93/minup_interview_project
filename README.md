# Accessible Weekly Calendar Component

A weekly calendar grid designed to demonstrate real-world frontend engineering practices including ARIA compliance, deterministic rendering logic, and modern testing strategy.

---

## Tech Stack

This project uses:

* ⚛️ React 19
* ⚡ Vite (fast dev server & build tool)
* 🟦 TypeScript
* 💅 Emotion (styling engine)
* 🔄 TanStack React Query
* 🍞 React Toastify
* 📅 date-fns + date-fns-tz
* 🧪 Vitest + Testing Library
* ♿ axe-core (accessibility testing)
* 🧹 ESLint + Prettier

---

## Key Features

### Calendar Grid Rendering
- Weekly view (Monday–Sunday)
- Hour-based vertical timeline
- Dynamic event placement across time slots

### Collapsible Time Blocks
- Empty hour ranges automatically grouped
- Expand/collapse interaction for dense schedules
- Optimized visual hierarchy for readability


##  Prerequisites

Make sure you have installed:

* Node.js (LTS recommended)
* npm or yarn

Check versions:

```bash
node -v
npm -v
```

---

## Installation

Clone the project and install dependencies:

```bash
npm install
```

---

## Running the App

Start development server:

```bash
npm run dev
```

Then open:

```
http://localhost:5173
```

---

## Testing

This project uses:

* Vitest
* React Testing Library
* axe-core (accessibility)

Run tests:

```bash
npm run test:ui
```

---

## Build & Deploy

```bash
npm run build
```

---

## ESLint + Prettier

This project enforces:

* React hooks rules
* React refresh compatibility
* Code formatting with Prettier

Run lint:

```bash
npm run lint
```


