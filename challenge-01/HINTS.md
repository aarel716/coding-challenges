# Optional hints

Open one at a time, after attempting the investigation. Record the highest hint used.

<details><summary>Hint 1 — Observe the behavior</summary>

Compare the task titles and statuses before and after the reported interaction. What should remain on the screen? Which interactions do the existing tests actually perform?

</details>

<details><summary>Hint 2 — Capture the report in a test</summary>

Use userEvent.setup(), render the page, and click the checkbox using its accessible name. Assert that unfinished tasks remain and the finished task disappears. Run the test before editing the application.

</details>

<details><summary>Hint 3 — Follow the data</summary>

Trace the checkbox value into App and then follow the tasks passed to TaskList. Which expression decides whether a task is included?

</details>

<details><summary>Hint 4 — Evaluate the condition</summary>

Evaluate that expression with the checkbox off. Try one completed task and one unfinished task. Does each result match the expected behavior?

</details>

<details><summary>Hint 5 — Narrow the fix</summary>

The array filter keeps tasks when its callback returns true. When showing all tasks is off, unfinished tasks must still return true. Boolean negation can express “not completed.” Verify both checkbox states and confirm that the count remains unchanged.

</details>
