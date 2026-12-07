# Challenge 02 — Filter the Task Tracker

**React and TypeScript · 20–30 minutes**

The task tracker has three filter buttons, but the same tasks appear regardless of which one you select. Complete the filtering logic in `src/App.tsx`.

- **All** shows every task and is selected on launch.
- **Open** shows only incomplete tasks.
- **Completed** shows only completed tasks.
- Completing a task in Open removes it from that view immediately. It then appears in Completed.

Use Node.js 22.12 or later. From this folder, run `npm ci` and `npm run dev`. Run `npm run test:run` to verify the behavior. The starter intentionally fails the filter tests. See [HINTS.md](HINTS.md) if you get stuck.
