# Pasidu Dilshan Portfolio V2.0

Next.js App Router, React, TypeScript and Tailwind CSS. Use the root directory and a supported Node.js 22 or 24 release. On Windows, run npm through `npm.cmd`.

```powershell
npm.cmd ci
npm.cmd run dev -- --port 3000
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd start -- --port 3000
```

Open [localhost:3000](http://localhost:3000). Use another port if the previous CRA server is still running. Run the production server after the build, with the development server stopped or on another port.

## Source layout

- `src/app/` holds routes and the root layout.
- `src/components/` contains layout, UI, sections, motion and a documented location for future 3D.
- `src/data/` and `src/types/` hold portfolio content and models.
- `src/hooks/`, `src/lib/` and `src/styles/` hold shared behavior and styling.
- `src/server/` contains GitHub fetching, inquiry validation/delivery and server-only Supabase access.
- `public/` holds existing assets and `tests/` covers content parity and contact draft encoding.

Use Vercel's Next.js framework preset with the repository root as the root directory. The public site works without Supabase. For inquiry storage, review [.env.example](.env.example) and the [Sinhala backend setup guide](docs/BACKEND_SETUP.md). The versioned migrations live in `supabase/migrations/`.

## Recovery

[The baseline inventory](docs/MIGRATION_BASELINE.md) records the original paths and hashes. The local ignored `.migration-backup/` contains the complete pre-migration files, including the existing JSX comma fix that was absent from Git HEAD. The old CRA README is also in that snapshot and in Git history.

To recover without overwriting newer work, copy only the inventoried paths from the snapshot to a separate recovery directory, then run `npm.cmd ci` and `npm.cmd start` there. If this migration has been committed, revert the migration commit on its own and restore the inventoried working-tree files from the snapshot as needed. Keep the snapshot until the rollback has been verified.

## Owner dashboard

With the Phase 09 migrations applied and the owner Auth account approved, open [local admin login](http://localhost:3102/admin/login). Follow the [Sinhala admin setup](docs/ADMIN_SETUP.md) for owner approval, content initialization and recovery.

## GitHub and Vercel deployment

See the [Sinhala deployment guide](docs/DEPLOYMENT.md) for environment scopes, preview verification, the production approval gate, and rollback.

[Live portfolio](https://pasidu-dilshan.vercel.app/) · [Owner dashboard](https://pasidu-dilshan.vercel.app/admin/dashboard)
