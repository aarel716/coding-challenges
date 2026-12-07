# Optional hints

Try the challenge first, then open one hint at a time.

<details>
<summary>Hint 1 — Observe the behavior</summary>

Read the failing assertion. Did the request fail, or did the response contain the wrong data?

</details>

<details>
<summary>Hint 2 — Find where it happens</summary>

Find the annotation that connects `/api/tasks` to a Java method.

</details>

<details>
<summary>Hint 3 — Trace the data</summary>

Compare what that method returns with the data in `TaskService`.

</details>

<details>
<summary>Hint 4 — Try this code</summary>

Look at what Spring gives the controller through its constructor. Which method on that object returns a list of tasks? Try assigning `List<Task> tasks = taskService.findAll();` inside `getTasks()` and inspect the value.

</details>

<details>
<summary>Hint 5 — Show the solution</summary>

Update the endpoint in `TaskController.java`.

```java
@GetMapping("/api/tasks")
public List<Task> getTasks() {
    return taskService.findAll();
}
```

Run `mvn test` to verify the endpoint returns the seeded tasks as JSON.

</details>
