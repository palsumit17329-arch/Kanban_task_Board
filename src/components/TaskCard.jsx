import { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

const statusOrder = ["todo", "in-progress", "done"];

export default function TaskCard({
  task,
  onDelete,
  onUpdate,
  onMove,
  overlay = false,
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: task.id,
    data: { status: task.status },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  function saveEdit() {
    const nextTitle = draft.trim();
    if (nextTitle) {
      onUpdate(task.id, { title: nextTitle });
      setEditing(false);
    }
  }

  function cancelEdit() {
    setDraft(task.title);
    setEditing(false);
  }

  const statusIndex = statusOrder.indexOf(task.status);

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`task-card priority-${task.priority} ${
        isDragging || overlay ? "dragging" : ""
      }`}
      {...attributes}
    >
      <div className="task-card-top">
        <span className={`priority-badge ${task.priority}`}>
          {task.priority}
        </span>
        <button
          className="icon-button drag-handle"
          type="button"
          title="Drag task"
          aria-label="Drag task"
          {...listeners}
        >
          ⠿
        </button>
      </div>

      {editing ? (
        <div className="edit-area">
          <input
            autoFocus
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") saveEdit();
              if (event.key === "Escape") cancelEdit();
            }}
          />
          <div className="edit-actions">
            <button className="small-button save" type="button" onClick={saveEdit}>
              Save
            </button>
            <button className="small-button" type="button" onClick={cancelEdit}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <h3>{task.title}</h3>
      )}

      {!editing && (
        <div className="task-actions">
          <button
            className="small-button"
            type="button"
            onClick={() => {
              setDraft(task.title);
              setEditing(true);
            }}
          >
            Edit
          </button>

          {statusIndex > 0 && (
            <button
              className="small-button"
              type="button"
              onClick={() => onMove(task.id, -1)}
            >
              ←
            </button>
          )}

          {statusIndex < statusOrder.length - 1 && (
            <button
              className="small-button"
              type="button"
              onClick={() => onMove(task.id, 1)}
            >
              →
            </button>
          )}

          <button
            className="small-button danger"
            type="button"
            onClick={() => onDelete(task.id)}
          >
            Delete
          </button>
        </div>
      )}
    </article>
  );
}