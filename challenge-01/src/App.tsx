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
  const [showCompleted, setShowCompleted] = useState(true);

  const visibleTasks = tasks.filter(
    (task) => showCompleted || task.completed
  );

  function handleComplete(id: number) {
    void id;
  }

  const incompleteCount = tasks.filter((task) => !task.completed).length;

  return (
    <main>
      <p className="eyebrow">CHALLENGE 01</p>
      <h1>Team Task Tracker</h1>
      <p>Incomplete tasks: {incompleteCount}</p>
      <label>
        <input
          type="checkbox"
          checked={showCompleted}
          onChange={(event) => setShowCompleted(event.target.checked)}
        />
        Show completed
      </label>
      <TaskList tasks={visibleTasks} onComplete={handleComplete} />
    </main>
  );
}
