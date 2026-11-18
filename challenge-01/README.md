# Challenge 01

**Level: Beginner+**  
**Focus: React behavior, debugging, and test-first regression testing**

**React + TypeScript | 20–30 minutes | Individual or pairs**

Prerequisites: basic TypeScript, React components, props, and state; some familiarity with reading a React Testing Library test. This is a guided debugging and test-first exercise, not an introduction to React. Allow extra time if the testing tools are new to you.

## Objectives

- Understand an unfamiliar application by tracing user interactions and data flow.
- Reproduce a reported problem and identify what existing tests cover.
- Practice test-first development: red → green → refactor.
- Make a focused change and explain how your test protects the expected behavior.

## Context

You are maintaining a small task tracker. The application runs and its existing tests pass. A user has submitted the feedback below. Investigate the behavior rather than assuming a passing test suite covers every interaction.

## User feedback

> “When I turn off ‘Show completed,’ my unfinished tasks disappear and I can still see a task that’s already finished. I’m trying to see only the work I have left. I’m not sure what’s going on.”

## Start here

Use Node.js 22.12 or later and npm. From this directory:

```bash
npm ci
npm run dev
```

Open the local URL printed in the terminal. In another terminal:

```bash
npm test
```

All three provided tests should pass before you change anything. Installation or configuration errors are not part of the challenge.

## Your assignment

1. Run the application and existing tests. Reproduce the user's report.
2. Describe the expected behavior and explain why the existing tests did not catch the problem.
3. Add a test that exercises the reported interaction. Run it before changing the application and confirm that it fails because of the incorrect behavior.
4. Make the smallest application change that makes your new test pass. Keep the provided tests intact.
5. Review the code for a useful refactor, keeping every test green. A refactor is optional if it would not improve the code.

Test what the user sees and does. Check that the right tasks remain visible as well as which tasks disappear. Avoid assertions tied to internal variable names or implementation details.

The required work is the reported interaction above. Other behavior can wait for the stretch goal.

## Expected behavior

- On initial load, all four tasks are visible and the incomplete count is three.
- With “Show completed” off, only unfinished tasks are visible.
- Turning “Show completed” back on shows all tasks again.
- Changing this display preference does not change task completion or the incomplete count.

## Optional stretch: another user report

> “I clicked ‘Complete’ next to ‘Inspect vehicle,’ but nothing changed. I expected that task to be marked complete and the number of unfinished tasks to go down.”

Follow the same test-first cycle. Complete only the selected task, leave other tasks unchanged, and keep completed tasks completed. If completed tasks are hidden, a newly completed task should leave the visible list. Add tests before implementing the behavior. Stop after the core challenge if you reach the time limit.

## Project guide

- `src/App.tsx`: application state and page composition.
- `src/TaskList.tsx`: task-list presentation and user interactions.
- `src/types.ts`: task data type.
- `src/App.test.tsx`: existing tests; add your regression tests here.
- `src/test/setup.ts`: test setup and cleanup.

Data is local to the page; it resets on reload. There is no save action, API, or database in this exercise.

## Verify and discuss

```bash
npm run build
npm run test:run
```

Be ready to explain:

- What did the passing tests establish, and what did they miss?
- What made your new test fail before your fix?
- Why does your change produce the expected behavior?
- What could your updated tests still miss?

Suggested timing: 5 minutes exploring, 5–10 minutes writing and running the failing test, 5–10 minutes fixing and reviewing, and 5 minutes discussing. References and documentation are allowed. Optional hints are in `HINTS.md`; record the highest hint used.

