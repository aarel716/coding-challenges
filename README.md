# Coding Challenges

Short, hands-on exercises for practicing how to read existing code, debug problems, add features, and test changes. The challenges cover frontend and backend work. Aim for 20–30 minutes per exercise, working on your own or with a partner.

## How the challenges work

1. Open a challenge folder and read its `README.md`. It explains the assignment, setup, expected behavior, and test commands.
2. Run the starter and its tests before editing. Some exercises start with passing tests and ask you to add one that catches a bug. Others give you a failing test to guide your work.
3. Make a small change, run the relevant tests, and repeat until the expected behavior works.
4. Run the full test suite and explain what you changed and how you verified it.

## Repository structure

| Path | What's inside |
| --- | --- |
| `README.md` | This guide and the challenge index |
| `challenge-01/`, `challenge-02/`, and so on | A standalone project for each exercise |
| `challenge-XX/README.md` | Assignment, setup, expected behavior, and verification steps |
| `challenge-XX/HINTS.md` | Five optional hints, with the solution under Hint 5 |
| `challenge-XX/src/` | Starter code and tests. Java projects put tests in `src/test/`. |
| `package.json` or `pom.xml` | Dependencies and build configuration for that challenge |

Run setup, build, and test commands from the challenge folder. You can start any challenge independently.

## How to use the hints

Try the exercise first. If you get stuck, open the challenge's `HINTS.md` and reveal one hint at a time.

- **Hints 1–2** help you observe the behavior and find where to start.
- **Hints 3–4** point to specific code and may include a snippet.
- **Hint 5** shows a working solution for the required behavior. Explain why it works and rerun the tests.

## Challenges

- [Challenge 01](challenge-01/)

## Clone the repo

```bash
git clone https://github.com/aarel716/coding-challenges.git
cd coding-challenges
```

## Pull new challenges

From the repo root, commit or stash your local work before switching branches. Then pull the latest version of `main`.

```bash
git switch main
git pull --ff-only origin main
```

Start new work on a branch from the updated `main`. Switch back to an earlier challenge branch to resume saved work.
