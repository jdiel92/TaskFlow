# TaskFlow

A responsive task-management app to organize work, track priorities, and see daily progress.

[Versão em português](README.md) · [GitHub repository](https://github.com/jdiel92/TaskFlow) · [Live application](https://task-flow-xi-ecru.vercel.app)

## Features

- Create, edit, and delete tasks.
- Change task status and priority.
- Search by title or ID, ignoring letter case and accents.
- Combine filters and sort by creation date, priority, or title.
- Live task indicators derived from the task list.
- Local persistence across page reloads.
- Clear notices for corrupted data or unavailable LocalStorage.

## Tech stack

- React 19.3.1 and JavaScript.
- Vite 8.4.0.
- Responsive CSS.
- Browser LocalStorage for persistence.
- Node.js Test Runner for automated tests, with no additional dependencies.

## Requirements

- Node.js 20.19+ or 22.12+.
- npm.

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local application URL in the terminal.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm test` | Run automated tests. |
| `npm run build` | Create the production app in `dist`. |
| `npm run preview` | Preview the production build locally. |

## Project structure

```text
src/
  components/   UI components
  data/         Initial tasks
  hooks/        Task state and filtering
  storage/      LocalStorage reads and writes
  utils/        Testable domain utilities
  App.jsx       Application composition
  main.jsx      React entry point
  styles.css    Responsive styles
tests/          Utility and persistence tests
```

## Persistence and privacy

Tasks are stored in the browser's LocalStorage and are not sent to a server. Storage is specific to the browser and application origin. If stored data is invalid, TaskFlow keeps the existing value untouched, displays a notice, and uses the initial tasks for the current session only.

## Deploy to Vercel

Import the GitHub repository through Vercel's GitHub integration and use the standard Vite settings:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

No environment variables are required.
