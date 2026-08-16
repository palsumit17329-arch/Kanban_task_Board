# Kanban Task Board — Prodesk IT Sprint 05

A React.js Trello-style Kanban Task Board built with Vite.

## Requirements implemented

### Phase 1 — P0
- Three columns: To Do, In Progress, Done
- Add task to To Do
- Delete task from any column
- Move task between columns
- React `useState` based state management
- Component architecture and props

### Phase 2 — P1
- Inline task editing
- High / Medium / Low priority
- Conditional priority borders
- `localStorage` persistence

### Phase 3 — P2
- Drag-and-drop between columns using `dnd-kit`
- Global real-time search/filter

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

## Build

```bash
npm run build
```

## Deployment

Push the project to GitHub and import the repository into Vercel. Vercel will detect the Vite project and run the build automatically.

## Important

Do not commit `node_modules`. The `.gitignore` file already excludes it.
