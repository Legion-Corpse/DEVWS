# TaskTrackr (React Workshop Edition) — AI Context Guide

> **Note for Claude / AI Assistants:** If you are reading this file to gain context about the project, know that this is an **educational, beginner-friendly React codebase**. It was intentionally stripped of all complex frameworks (Tailwind, Axios, Redux, Framer Motion) to teach students "Pure React" fundamentals. Do not introduce these external dependencies when suggesting code modifications unless explicitly requested by the user.

## 🎯 Project Overview
TaskTrackr is a full-stack task management and productivity application containing a Kanban board and a Pomodoro timer. 
The current iteration of the frontend was purposefully refactored into a **React Crash Course / Workshop Environment**. 

### 📚 Pedagogical Goals
- Every core React feature is demonstrated in isolation.
- The codebase is annotated heavily with `// LEARN:` comments explaining *why* React patterns are used (e.g., explaining `useEffect` dependencies, prop-drilling, and conditional rendering).
- The CSS is entirely plain vanilla CSS utilizing custom properties (`var(--color-primary)`), emphasizing that you do not need utility classes to build beautiful UIs.

## 🛠️ Technology Stack & React Conventions

### 1. Frontend Architecture
- **React 18**: Features standard functional components and Hooks. No class components exist.
- **React Router v6 (`react-router-dom`)**: Handles client-side navigation. Shows `<ProtectedRoute>` wrapping logic in `App.jsx`.
- **CSS**: Pure vanilla CSS located in `src/index.css` controlling the entire design system.
- **API Fetching**: Native browser `fetch()` API wrapper configured in `src/api/api.js`. (No Axios).

### 2. Core React Patterns Used
- **`useState`**: Extensively used across pages for controlled forms (`LoginPage.jsx`, `TaskModal.jsx`) and local UI state (e.g., active timer seconds in `PomodoroTimer.jsx`).
- **`useEffect`**: Demonstrated heavily for:
  - Initial data fetching (in Contexts).
  - Managing `setInterval` for the Pomodoro timer countdown.
  - Setting timeout auto-dismiss features in `Toast.jsx` (demonstrating cleanup functions).
- **`useContext` (Global State)**: Solves prop-drilling by managing core data at the top of the tree:
  - `AuthContext.jsx`: Handles user sessions and localStorage token persistence.
  - `TaskContext.jsx`: Handles fetching, storing, and modifying the global `tasks` array.
- **Props & Component Composition**: The Kanban board (`TaskBoard.jsx` → `TaskColumn.jsx` → `TaskCard.jsx`) dynamically passes state and mutation callbacks downwards.

### 3. Backend Integration
The backend is located in the `/nodejs-backend` folder.
- **Stack**: Node.js, Express, SQLite.
- **Port**: Runs on `http://localhost:8080`.
- **Database Schema**: `tasks` table stores items with strict categories (`'upcoming'`, `'priority'`, `'in_progress'`, `'completed'`).
- The frontend proxy logic assumes `http://localhost:8080/api` is used for all XHR requests.

## 📂 Key File Structure to Understand
```text
frontend/src/
├── api/
│   └── api.js              # Native fetch wrapper replacing Axios.
├── components/
│   ├── focus/
│   │   └── PomodoroTimer.jsx # Complex useEffect timer logic.
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── DashboardFooter.jsx # Reads global stats from TaskContext.
│   └── tasks/
│       ├── TaskBoard.jsx   # Renders the 4 status columns.
│       ├── TaskColumn.jsx  # Receives filtered tasks as props.
│       ├── TaskCard.jsx    # Pure presentation component for a single task.
│       └── TaskModal.jsx   # Controlled form for Creating/Editing tasks.
├── context/
│   ├── AuthContext.jsx     # Provides 'user', 'login', 'logout'.
│   └── TaskContext.jsx     # Provides 'tasks', 'fetchTasks', CRUD operations.
├── pages/
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── TasksPage.jsx       # The main application view.
│   ├── FocusPage.jsx       # Displays Pomodoro and selected tasks.
│   └── HistoryPage.jsx     # Displays raw JSON-like history of tasks.
├── App.jsx                 # Routing logic and Context Providers.
└── index.css               # The complete Design System styles.
```

## 🚀 How to Run Locally

Start the backend (Terminal 1):
```bash
cd nodejs-backend
npm install
npm run dev
```

Start the frontend (Terminal 2):
```bash
cd frontend
npm install
npm start
```

## 🤖 AI Prompting Instructions
When modifying this repository:
1. **Explain the "Why"**: Continue the pattern of leaving `// LEARN:` comments on new React concepts introduced.
2. **Stick to Core APIs**: Do not install packages for things React/Browser natively supports (e.g., do not install `date-fns`, use `Intl.DateTimeFormat` or native `Date`).
3. **Keep CSS Centralized**: Any new styling should be appended to `src/index.css` leveraging the existing color variables. Avoid inline `style={{}}` attributes unless dynamic calculating is required.
