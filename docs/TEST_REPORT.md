# Test report — fill in observed outcomes

Starter verification: backend JavaScript syntax checks passed; 8 standalone validation tests passed using Node's test runner. Dependency installation, full API/integration tests, frontend build/browser testing and deployment were not verified in the starter environment. Run them locally and record the actual results below.

| ID | Workflow | Expected outcome | Actual outcome / pass-fail |
|---|---|---|---|
| T01 | Register valid account | 201; token returned | Pending |
| T02 | Register duplicate email | 409 | Pending |
| T03 | Login wrong password | 401 | Pending |
| T04 | Access incidents without token | 401 | Pending |
| T05 | Create valid incident | 201; persisted to MongoDB | Pending |
| T06 | Submit invalid priority/short description | 400 | Pending |
| T07 | Edit status to Resolved | 200; updated dashboard count | Pending |
| T08 | Filter priority, category, status and search | Correct matches only | Pending |
| T09 | Refresh dashboard | Persisted data remains | Pending |
| T10 | Delete incident | 204; removed from database | Pending |
| T11 | Second user reads/edits/deletes first user's incident | 404; no data leakage | Pending |
| T12 | Sign out / expired session | Protected data no longer shown | Pending |
| T13 | Stop API and retry | Clear error message; retry works after restart | Pending |
| T14 | Mobile viewport and keyboard navigation | Usable responsive interface | Pending |
| T15 | Production build and live URL | App loads; auth and CRUD work | Pending |

Record test date, environment, screenshots/logs, bugs identified, fix commit, and retest results. Do not mark unexecuted tests as passed.
