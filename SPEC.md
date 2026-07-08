# ExceptionStuff Product Specification

## Paid Product Being Replaced

ServiceNow GRC, Archer, LogicGate Risk Cloud, Hyperproof, and AuditBoard.

## User Pain And Pricing / Lock-In Problem

Security, compliance, and operations teams pay high platform and seat fees to track policy exceptions, risk acceptances, compensating controls, renewals, approvals, and evidence packages. The approval history that proves governance discipline often lives behind rigid workflows and proprietary exports.

## Anti-Lock-In Headline

Keep policy exceptions, risk decisions, compensating controls, and renewal evidence in open local data.

## Exact User Workflows

- Open the dashboard and review active exceptions, critical risks, expiring acceptances, approval bottlenecks, compensating control coverage, and recent audit activity.
- Create or edit an exception with policy area, requester, owner, status, risk rating, expiry date, business justification, and tags.
- Track risks tied to exceptions with impact, likelihood, inherent score, residual score, treatment, and narrative.
- Record compensating controls with owner, verification status, evidence location, next test date, and notes.
- Manage approval steps by exception with approver, stage, decision, due date, and comments.
- Track renewal reviews and attestations before exceptions expire.
- Archive or restore closed and superseded records while preserving audit history.
- Import a workspace JSON snapshot and export all exception governance data as JSON / CSV.

## Data Model

- Workspace: organization name, exception policy, renewal cadence, policy areas, owners, local session.
- Exceptions: title, policy area, requester, owner, status, risk rating, expiry date, justification, tags, timestamps, archive state.
- Risks: exception relation, title, impact, likelihood, inherent score, residual score, treatment, notes.
- Controls: exception relation, title, owner, verification status, evidence location, next test date, notes.
- Approvals: exception relation, approver, stage, decision, due date, comments.
- Renewals: exception relation, title, status, due date, reviewer, attestation, notes.
- Policies: title, area, owner, version, effective date, review status, source location.
- Activity: actor, action, entity type, entity id, metadata, created timestamp.

## Must-Have Screens

- Dashboard with computed exception metrics, status breakdown, priority queue, recent audit activity, and data exits.
- Exceptions workbench with search, filters, sorting, create, edit, archive, restore, export, and detail inspection.
- Risks workbench with impact, likelihood, treatment, and residual score tracking.
- Controls workbench with evidence location, verification status, and next test date tracking.
- Approvals workbench with stage, decision, approver, and due-date tracking.
- Renewals workbench for expiring acceptances and reviewer attestations.
- Policies workbench for source policy inventory and review status.
- Workspace settings for local exception policy, cadence, policy areas, owners, and deployment context.
- Import workspace JSON flow and per-entity JSON / CSV exports.

## Local / Self-Hosted Behavior

- Runs with Node 24 using local JSON persistence and no paid SaaS credentials.
- Uses `EXCEPTIONSTUFF_DATA` to relocate the durable store for mounted volumes or backups.
- Keeps all exception governance workflow history in a local audit activity feed.
- Supports unlimited exceptions, risks, controls, approvals, renewals, policies, and exports by default.
- Exports every collection as JSON and CSV plus one full workspace JSON snapshot.

## Acceptance Criteria

- Users can create, inspect, edit, archive, and restore every core entity.
- Users can search, filter, and sort collection tables.
- Dashboard metrics are computed from local persisted records.
- Workflow actions mutate real persisted state and append audit activity.
- Settings updates persist and are included in exports.
- Importing a workspace JSON snapshot replaces local operational data and logs the import.
- Empty, loading, error, and validation states are present for core flows.
- No core workflow requires a third-party paid credential.
- Secret scan, lint scan, tests, typecheck, and build pass before publishing.

## Validation Commands

```bash
npm install
npm run typecheck
npm run lint
npm test
npm run build
npm run secret-scan
```

Rendered validation should load `http://127.0.0.1:4192`, verify dashboard content, select an exception, run the renew-review workflow action, and confirm console health.

## GitHub Publishing Expectations

- Confirm `gh api user --jq .login` returns `JoshuaStorm1017` before any GitHub write.
- Set local git config to `user.name=JoshuaStorm1017` and `user.email=JoshuaStorm1017@gmail.com`.
- Run validation and no-secret scan immediately before committing.
- Create or update public repo `JoshuaStorm1017/exceptionstuff`.
- Push only this Codex-owned directory after validation succeeds.
