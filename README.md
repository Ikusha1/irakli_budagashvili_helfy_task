# Task Manager App

Simple task manager for the helfy home assignment. React frontend, Express backend, tasks live in an array in memory so they disappear when the server restarts.

## Backend Setup
1. cd backend
2. npm install
3. npm start (runs on port 4000)

## Frontend Setup
1. cd frontend
2. npm install
3. npm start (runs on port 3000)

Then open http://localhost:3000. Backend has to be running or the page will show an error.

## API Endpoints
- GET /api/tasks - all tasks
- POST /api/tasks - create a task. body: title (required), description, priority (`low` | `medium` | `high`)
- PUT /api/tasks/:id - update title, description, priority
- DELETE /api/tasks/:id - delete, returns 204
- PATCH /api/tasks/:id/toggle - flips completed

Errors:
- 400 if the body is bad (missing title, weird priority, bad id)
- 404 if that task id doesnt exist
- 500 for unexpected stuff

Example create:

```
POST http://localhost:4000/api/tasks
{
  "title": "walk the dog",
  "description": "after dinner",
  "priority": "low"
}
```

## How the carousel works
TaskList shows one task at a time and slides to the next one with a css transform. The list is rendered 3 times in a row. We start in the middle copy, and when the slide reaches the edge we jump back to the middle copy with the animation turned off, so it keeps looping. Arrows, dots, swipe, and it also auto-plays until you hover it. No carousel library.

If the filter/search has zero tasks, it just shows an empty message instead of a broken slider.

## Assumptions
- one user, no login
- data is only in memory on the server
- editing uses the same form at the top, not a modal
- search is extra, it checks title and description
- main app component is in `frontend/src/main-app-layout` (src/App.js just re-exports it)

## Time spent
- backend: about 1.5 hours
- frontend: about 2 hours
- styling and fixing the carousel jump: about 40 minutes
