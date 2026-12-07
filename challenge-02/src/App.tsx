import { useState } from "react";
import { TaskList } from "./TaskList";
import type { Task } from "./types";

const initialTasks: Task[] = [
  { id: 1, title: "Inspect vehicle", completed: false },
  { id: 2, title: "Check radio", completed: true },
  { id: 3, title: "Refill medical bag", completed: false },
  { id: 4, title: "Update roster", completed: false },
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filter, setFilter] = useState<"All" | "Open" | "Completed">("All");

  // TODO: Derive the visible tasks from the selected filter.
  const visibleTasks = tasks;

  function handleComplete(id: number) {
    setTasks((current) =>
      current.map((task) => task.id === id ? { ...task, completed: true } : task)
    );
  }

  const incompleteCount = tasks.filter((task) => !task.completed).length;

  return (
    <main>
      <p className="eyebrow">CHALLENGE 02</p>
      <h1>Team Task Tracker</h1>
      <p>Incomplete tasks: {incompleteCount}</p>
      <div role="group" aria-label="Task status">
        {(["All", "Open", "Completed"] as const).map((option) => (
          <button key={option} type="button" aria-pressed={filter === option}
            onClick={() => setFilter(option)}>
            {option}
          </button>
        ))}
      </div>
      <TaskList tasks={visibleTasks} onComplete={handleComplete} />
    </main>
  );
}
