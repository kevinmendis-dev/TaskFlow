# React + TypeScript + Vite

# TaskFlow(Personal-Task-Manager)

Personal task manager built with React and TypeScript.

Live: https://kevinmendis-dev.github.io/TaskFlow/

## Setup
```bash
npm install
npm run dev
npm test
```

## Features
Simulated login and protected routes, task CRUD with delete confirmation, validation, search and status filter, task details, calendar list, dashboard.

## Data
`public/data/tasks.json` is an array of tasks: `id`, `title`, `description`, `status`, `priority`, `dueDate`, `createdAt`.

## Limitations
Login is simulated. The token is kept in sessionStorage, which any script on the page can read (XSS risk). Task changes are lost on refresh.

## Screenshots
TODO

## Reflection
TODO (250–400 words, your own)

## AI tools used
TODO (declare honestly)