# Development workflow

1. Use GitHub Issues as the active backlog. Refer to [tasks.md](tasks.md) for the original plan and dependencies.
2. Before starting each issue, ensure the working tree is clean and `main` is up to date with its remote. Stop and report unexpected changes or conflicts. Work directly on `main`, one issue at a time in dependency order.
3. The [Product Manager Agent](team/pm.md) grooms the issue using [task-template.md](task-template.md). Define verifiable acceptance criteria, consider edge cases and link deferred requirements to follow-up issues. Obtain human approval of the acceptance criteria before implementation.
4. Implement only the agreed scope. Update relevant documentation when behavior or setup changes.
5. Run relevant tests and the configured build, lint and type checks. Record any checks that cannot run and why.
6. Review the changes against the acceptance criteria and resolve or document remaining gaps.
7. Obtain explicit human approval before committing, pushing or closing an issue. One approval may cover all three actions when explicitly granted.

Use standard GitHub authentication for GitHub operations. Do not extract or expose credentials.
