# TaskFlow

A simple, no-framework task manager built with vanilla HTML, CSS, and JavaScript. Add, complete, filter, and delete tasks — all saved to the browser's local storage so your list persists between visits.

## Features

- Add tasks with a priority level (low / medium / high)
- Mark tasks as complete / incomplete
- Delete individual tasks
- Filter tasks by All / Active / Completed
- Clear all completed tasks at once
- Live task stats (total, active, completed)
- Data persists across page reloads using `localStorage`
- No build step, no dependencies — just open and run

## Tech Stack

- HTML5
- CSS3 (custom properties, flexbox, grid)
- Vanilla JavaScript (ES6+)

## Getting Started

No installation or build tools required.

1. Clone the repository:
   ```bash
   git clone https://github.com/Umaid-Amir/taskflow.git
   ```
2. Open `index.html` in your browser.

That's it — no server, no dependencies, no build step.

**Optional (for live-reload while editing):** open the folder in VS Code, install the "Live Server" extension, then right-click `index.html` → **Open with Live Server**.

## Project Structure

```
taskflow/
├── index.html   # App markup
├── style.css    # Styling
├── script.js    # App logic (state, rendering, localStorage)
└── README.md
```

## How It Works

- Tasks are stored as an array of objects (`{ id, text, priority, completed }`) in memory.
- Every change (add, toggle, delete) updates the array, saves it to `localStorage` as JSON, then re-renders the task list.
- Filtering is done by deriving a filtered view of the array — the underlying task list is never mutated by filtering.

## Possible Future Improvements

- Edit existing task text
- Due dates and sorting
- Drag-and-drop reordering
- Sync with a backend instead of `localStorage`
