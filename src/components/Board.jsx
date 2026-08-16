import { DndContext, DragOverlay, PointerSensor, useDroppable, useSensor, useSensors } from "@dnd-kit/core";
import Column from "./Column";

const columns = [
  { id: "todo", title: "To Do", description: "Tasks waiting to start" },
  { id: "in-progress", title: "In Progress", description: "Currently being worked on" },
  { id: "done", title: "Done", description: "Completed tasks" },
];

export default function Board({ tasks, onDelete, onUpdate, onMove }) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over) return;

    const destination = over.data.current?.status || over.id;
    if (!columns.some((column) => column.id === destination)) return;

    const task = tasks.find((item) => item.id === active.id);
    if (task && task.status !== destination) {
      const direction =
        columns.findIndex((column) => column.id === destination) -
        columns.findIndex((column) => column.id === task.status);

      if (direction !== 0) {
        onUpdate(active.id, { status: destination });
      }
    }
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <section className="board" aria-label="Kanban board">
        {columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            tasks={tasks.filter((task) => task.status === column.id)}
            onDelete={onDelete}
            onUpdate={onUpdate}
            onMove={onMove}
          />
        ))}
      </section>
    </DndContext>
  );
}