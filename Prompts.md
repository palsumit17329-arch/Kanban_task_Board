# Prompts.md — Prodesk Sprint 05

## Project
Kanban Task Board using React.js and Vite.

## AI-assisted development log

### Prompt 1 — Architecture
Explain how to architect a React Kanban board using components, useState, props, and lifting state up. Do not use Redux.

### Prompt 2 — Task state
Explain how to represent Kanban tasks as objects containing id, title, status, and priority, and how to update the state immutably.

### Prompt 3 — Component communication
Explain parent-to-child props and child-to-parent communication by passing callback functions from App to TaskCard.

### Prompt 4 — Persistence
Explain how to synchronize React state with browser localStorage using useEffect and restore the saved state after a refresh.

### Prompt 5 — Inline editing
Explain how to toggle a task card between display mode and input/edit mode using component state.

### Prompt 6 — Drag and drop
Explain how to use dnd-kit to drag a task card and update its status when it is dropped over a Kanban column.

### Prompt 7 — Search
Explain how to filter a task array in real time based on a global search input without mutating the original state.

## Development note
AI-generated suggestions were reviewed and adapted to the project's requirements. The final implementation uses React state-driven rendering rather than direct DOM manipulation.
