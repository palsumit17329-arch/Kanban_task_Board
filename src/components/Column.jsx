import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";

export default function Column({ column, tasks, onDelete, onUpdate, onMove }) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: { status: column.id },
  });

  return (
    <section
      ref={setNodeRef}
      className={`column ${isOver ? "column-over" : ""}`}
      aria-label={`${column.title} column`}
    >
      <div className="column-header">
        <div>
          <h2>{column.title}</h2>
          <p>{column.description}</p>
        </div>
        <span className="count">{tasks.length}</span>
      </div>

      <div className="task-list">
        {tasks.length === 0 ? (
          <div className="empty-state">Drop a task here</div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onUpdate={onUpdate}
              onMove={onMove}
            />
          ))
        )}
      </div>
    </section>
  );
}