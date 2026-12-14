# Code0 development log — complete with real evidence

Install `frigga.code0` from VS Code Marketplace and sign in. Follow https://www.frigga.cloud/docs/code0/install-and-connect. Add the repository and index it. Use the extension for the following suggested activities; do not claim a task was completed until you actually perform it. Save screenshots with secrets and private information hidden. Record any rejected or corrected suggestion, not only successful outcomes.

| Activity | Suggested prompt | What to verify yourself | Actual Code0 response/change | Actual result/evidence |
|---|---|---|---|---|
| Architecture | Trace registration and incident creation from React to MongoDB. Identify any unclear separation of concerns. | Follow the files and explain the route, middleware, controller and model. | Pending | Pending |
| Validation | Review incident validation and suggest one missing edge-case test. Make a small focused change if needed. | Run `npm test`; manually try the invalid payload. | Pending | Pending |
| Security | Review every incident query for owner isolation. Suggest an additional cross-user access test. | Use two accounts and verify GET/PATCH/DELETE are blocked. | Pending | Pending |
| Frontend | Review loading, empty and error states in the React dashboard; propose one accessible UX improvement. | Make the improvement, test keyboard navigation and mobile layout. | Pending | Pending |
| Debugging/tests | Analyze a real test failure or review the integration suite for missing coverage; propose a fix or test. | Reproduce the issue, verify the fix and rerun the suite. | Pending | Pending |

For each completed activity, record date, prompt, what Code0 suggested, what you accepted/rejected, changed file names, commands/tests performed, observed result, screenshot path and Git commit hash. Summarize 3–5 completed activities in the main README.
