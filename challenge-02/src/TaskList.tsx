import type { Task } from "./types";

interface TaskListProps {
  tasks: Task[];
  onComplete: (id: number) => void;
}

export function TaskList({ tasks, onComplete }: TaskListProps) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <span>{task.title} — {task.completed ? "Complete" : "Pending"}</span>
          <button
            type="button"
            aria-label={`Complete ${task.title}`}
            disabled={task.completed}
            onClick={() => onComplete(task.id)}
          >
            Complete
          </button>
        </li>
      ))}
    </ul>
  );
}
