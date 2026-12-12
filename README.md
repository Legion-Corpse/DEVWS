# TaskTrackr

TaskTrackr is a Kanban task board with a built-in Pomodoro timer, using a React 18 frontend and an Express and SQLite backend.

## Why I built it

I wanted a small full-stack project where I owned every layer, from the database schema to the timer logic in the browser. The codebase began as material for a React workshop, so the frontend is written with plain React, plain CSS and the browser `fetch` API, and it is annotated with `// LEARN:` comments (56 of them under `frontend/src`) that explain why each pattern is used.

## Screenshots

![Kanban board](Kanban.png)

![Pomodoro timer](Pomodoro_timer.png)

![Mobile layout](Mobile_UI.png)

## Features

- Register and log in with a name, email and password (passwords are hashed with bcryptjs).
- A board with four columns: Priority, Upcoming, In Progress and Completed. Tasks can be created, edited and deleted through a modal form.
- A Pomodoro timer with 25 minute work sessions, 5 minute short breaks and 15 minute long breaks. Finished sessions are saved through the API.
- A focus page that shows the timer alongside your tasks, and a history page.
- A footer that reads task statistics from the shared task state.
- Toast messages, protected routes in `App.jsx`, and a layout that adapts to phone screens.

## How it works

The frontend uses React Router for pages and two contexts, `AuthContext` and `TaskContext`, for the logged-in user and the task list. `frontend/src/api/api.js` wraps `fetch` and sends requests to `http://localhost:8080/api`. The backend is split into routes, controllers and a small promise-based SQLite wrapper in `config/database.js`, which creates the tables (`users`, `tasks`, `pomodoro_sessions`, `user_preferences`) when the server starts.

## Getting started

You need Node.js and npm. Start the backend first, in one terminal:

```bash
cd nodejs-backend
npm install
npm run dev        # serves the API on http://localhost:8080
```

Then start the frontend in a second terminal:

```bash
cd frontend
npm install
npm start          # opens http://localhost:3000
```

The SQLite database file is created automatically the first time the backend runs.

## Project structure

```text
frontend/src/     api, components (focus, layout, tasks), context, pages
nodejs-backend/   server.js, routes, controllers, config/database.js
API_REFERENCE.md  description of the API endpoints
```

## Limitations and status

- There is no real authentication. Login returns the user record and the frontend stores it in `localStorage`. Task requests carry a `user_id` chosen by the client, and the server does not check it, so any client could read or change another user's tasks. For that reason I treat the app as something to run locally, and it should not be exposed on a network as it is.
- `DATABASE_SETUP.md`, `sync_backend.bat` and the files in `database/` describe an earlier PHP and MySQL version of the backend. The running backend creates its own SQLite schema and does not use them.
- The backend has some `.php`-style route aliases (for example `/api/tasks/get_tasks.php`) left from that earlier version.
- There are no automated tests.

Author: Abhyuday Gupta
