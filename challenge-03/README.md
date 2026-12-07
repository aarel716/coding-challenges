# Challenge 03 — Load Tasks from Spring Boot

**Java and Spring Boot · 20–30 minutes**

A client calls `GET /api/tasks` and receives an empty JSON array, even though the task service has sample data. Trace the request and fix the controller so the endpoint returns the service's tasks.

## Expected behavior

- The endpoint responds with HTTP 200 and a JSON array containing all three sample tasks.
- Each task has a numeric `id`, a string `title`, and a boolean `completed`.
- The controller reads the tasks from `TaskService`.

## Start here

Use JDK 21 and Maven 3.9 or later. From this folder, run `mvn test`. The starter intentionally fails the response assertion. Start with `TaskController.java`, then follow its dependency into `TaskService.java`. See [HINTS.md](HINTS.md) if you get stuck.

After the test passes, run `mvn spring-boot:run`. In another terminal, run `curl -i http://localhost:8080/api/tasks` and check the status and response body. Explain which method handles the request, where the tasks come from, and which part of the app sends JSON.
