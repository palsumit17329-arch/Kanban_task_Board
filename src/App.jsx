import { useEffect, useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import TaskForm from "./components/TaskForm";
import Board from "./components/Board";
import TaskCard from "./components/TaskCard";

const STORAGE_KEY = "prodesk-kanban-tasks";

const initialTasks = [
  {
    id: crypto.randomUUID(),
    title: "Learn React components",
    status: "todo",
    priority: "high",
  },
  {
    id: crypto.randomUUID(),
    title: "Build Kanban layout",
    status: "in-progress",
    priority: "medium",
  },
  {
    id: crypto.randomUUID(),
    title: "Create project repository",
    status: "done",
    priority: "low",
  },
];

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialTasks;
  } catch {
    return initialTasks;
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [search, setSearch] = useState("");
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    })
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const activeTask = tasks.find((task) => task.id === activeId);

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return tasks;
    return tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(query) ||
        task.priority.toLowerCase().includes(query)
    );
  }, [tasks, search]);

  function addTask(title, priority) {
    const task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      status: "todo",
      priority,
    };
    setTasks((current) => [task, ...current]);
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function updateTask(id, updates) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  }

  function moveTask(id, direction) {
    const order = ["todo", "in-progress", "done"];
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== id) return task;
        const index = order.indexOf(task.status);
        const nextIndex = Math.max(0, Math.min(order.length - 1, index + direction));
        return { ...task, status: order[nextIndex] };
      })
    );
  }

  function handleDragStart(event) {
    setActiveId(event.active.id);
  }

  function handleDragCancel() {
    setActiveId(null);
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const destination = over.data.current?.status || over.id;
    const validStatuses = ["todo", "in-progress", "done"];

    if (!validStatuses.includes(destination)) return;

    setTasks((current) =>
      current.map((task) =>
        task.id === active.id ? { ...task, status: destination } : task
      )
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">PRODESK IT · SPRINT 05</p>
          <h1>Kanban Task Board</h1>
          <p className="subtitle">
            A state-driven React task management board.
          </p>
        </div>

        <div className="search-box">
          <span aria-hidden="true">⌕</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tasks..."
            aria-label="Search tasks"
          />
        </div>
      </header>

      <main>
        <TaskForm onAdd={addTask} />
        <Board
          tasks={filteredTasks}
          onDelete={deleteTask}
          onUpdate={updateTask}
          onMove={moveTask}
        />
      </main>

      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragCancel={handleDragCancel}
        onDragEnd={handleDragEnd}
      >
        {/* Drag context is provided by Board below through its own context wrapper. */}
      </DndContext>

      <footer className="footer">
        <span>{tasks.length} total task{tasks.length !== 1 ? "s" : ""}</span>
        <span>Saved automatically to localStorage</span>
      </footer>

      {activeTask && (
        <DragOverlay>
          <TaskCard
            task={activeTask}
            onDelete={() => {}}
            onUpdate={() => {}}
            onMove={() => {}}
            overlay
          />
        </DragOverlay>
      )}
    </div>
  );
}