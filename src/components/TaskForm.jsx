import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;

    onAdd(title, priority);
    setTitle("");
    setPriority("medium");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="field grow">
        <label htmlFor="task-title">New task</label>
        <input
          id="task-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. Build React dashboard"
          maxLength={100}
        />
      </div>

      <div className="field priority-field">
        <label htmlFor="priority">Priority</label>
        <select
          id="priority"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <button className="primary-button" type="submit">
        + Add Task
      </button>
    </form>
  );
}