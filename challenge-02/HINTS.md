# Optional hints

Try the challenge first, then open one hint at a time.

<details>
<summary>Hint 1 — Observe the behavior</summary>

Click each filter. What changes on screen, and what stays the same?

</details>

<details>
<summary>Hint 2 — Find where it happens</summary>

Trace the value passed to `TaskList` through its `tasks` prop.

</details>

<details>
<summary>Hint 3 — Trace the data</summary>

Which property on a task tells you whether it belongs in Open or Completed?

</details>

<details>
<summary>Hint 4 — Try this code</summary>

Derive the visible list from the current `tasks` and `filter` values on each render. The predicate for the Open view can start with `(task) => !task.completed`.

</details>

<details>
<summary>Hint 5 — Show the solution</summary>

Replace the starter `visibleTasks` assignment in `src/App.tsx` with this code.

```tsx
const visibleTasks = tasks.filter((task) => {
  if (filter === "Open") return !task.completed;
  if (filter === "Completed") return task.completed;
  return true;
});
```

Run `npm run test:run` to check that completing a task still updates both views.

</details>
