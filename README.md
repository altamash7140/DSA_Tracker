# DSA Tracker 🧠

A full-featured Data Structures & Algorithms progress tracker with spaced repetition, built with React.

## Features

- **Problem Tracking** — Add problems with title, platform, difficulty, topic, link, and notes
- **Spaced Repetition** — Auto-schedules revisions on Day 1 → 3 → 7 → 15 → 30 after solving
- **Dashboard** — Stats, weekly activity, topic progress, and today's revisions
- **Revision Page** — Categorized by Today / Overdue / Soon / Upcoming
- **Stats Page** — Charts for difficulty distribution and topic breakdown
- **Dark Mode** — Full dark theme, persisted across sessions
- **localStorage** — All data saved locally, no backend needed
- **Filters & Search** — Filter by topic, difficulty, status; search by name

## Quick Start

### Prerequisites
- Node.js 16+ installed ([download](https://nodejs.org))

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start
```

The app opens at **http://localhost:3000** automatically.

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `build/` folder.

---

## Project Structure

```
src/
├── components/
│   ├── shared/
│   │   ├── Badge.jsx          # Reusable colored badge
│   │   └── StatCard.jsx       # Stat metric card
│   ├── TopBar.jsx             # Navigation bar
│   ├── Dashboard.jsx          # Home dashboard
│   ├── Problems.jsx           # Problem list with filters
│   ├── Revision.jsx           # Spaced repetition view
│   ├── Stats.jsx              # Charts and statistics
│   └── AddModal.jsx           # Add/Edit problem modal
├── hooks/
│   ├── useStorage.js          # localStorage hook
│   └── useProblems.js         # Problem CRUD + revision logic
├── utils/
│   ├── constants.js           # Topics, platforms, difficulties
│   ├── dateUtils.js           # Date helper functions
│   └── sampleData.js          # Pre-loaded sample problems
├── styles/
│   └── global.css             # All styles + CSS variables + dark mode
├── App.jsx                    # Root component, routing
└── index.js                   # Entry point
```

---

## Spaced Repetition System

When you mark a problem as **Solved**, revisions are automatically scheduled:

| Round | Due After |
|-------|-----------|
| 1     | Day +1    |
| 2     | Day +3    |
| 3     | Day +7    |
| 4     | Day +15   |
| 5     | Day +30   |

On the **Revision** page, problems are grouped into:
- **Today** — Due today
- **Overdue** — Missed revision date
- **Soon** — Due within 3 days
- **Upcoming** — Due later

Click **Mark Revised** to advance to the next round.

---

## Customization

### Add More Topics
Edit `src/utils/constants.js` → `TOPICS` array.

### Add More Platforms
Edit `src/utils/constants.js` → `PLATFORMS` array.

### Change Revision Intervals
Edit `src/utils/constants.js` → `REVISION_INTERVALS` array (values are days).

### Clear All Data
Open browser DevTools → Application → Local Storage → delete `dsa_problems`.

---

## Tech Stack

- **React 18** with hooks
- **Chart.js 4** + react-chartjs-2 for charts
- **CSS Variables** for theming (no Tailwind dependency)
- **localStorage** for persistence (no backend required)
