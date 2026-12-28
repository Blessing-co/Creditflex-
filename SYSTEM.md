# SYSTEM — Creditflex Agents

Read this repository's root `AGENTS.md`, `ARCHITECTURE.md`, `UI_UX.md`, `SECURITY.md` and this `SYSTEM.md` before editing. Apply the following project-specific constraints.

- Purpose: mobile-first field-agent system for installment payments, customer records, statements, product catalogue, staff and admin tasks.
- Stack: vanilla HTML/CSS/JavaScript PWA; editable source in `build/src/`; generated root assets; Supabase Auth/Postgres/RLS/storage; Vercel; service worker and IndexedDB offline queue.
- Preserve MVC: controllers orchestrate views and call models; models own Supabase access. Preserve `build/build.js` source order and build pipeline.
- Financial invariants are critical: no overpayment, no deleting payments, cancellation with reason/audit trail, duplicate protection, accurate running balance and ledger.
- Offline payment/customer writes must survive reload and sync safely without duplicate records. Test conflicts and retry behavior.
- Never weaken RLS, grants, SQL functions, role boundaries or audit trail to make UI code work.
- Do not change live Supabase schema/data, production deployment or payment logic without explicit approval.
- Tests: build, fake-database tests, payment invariants, role permissions, offline queue, duplicate sync and CSV totals.
