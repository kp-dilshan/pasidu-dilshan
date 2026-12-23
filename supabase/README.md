# Database migrations

In the Supabase Dashboard, open your development project and go to **SQL Editor → New query**. Copy the full contents of each file below into a separate query and select **Run**. Wait for success before running the next file. Each file is a transaction and should be run only once. If a file fails, stop at that file and check the error before continuing. See [setup and validation](../docs/BACKEND_SETUP.md).

1. [Portfolio foundation](migrations/20261223000100_portfolio_foundation.sql) creates the content tables and published-only RLS policies.
2. [Private inquiries](migrations/20261223000200_private_inquiries.sql) adds durable limits. The service-role-only RPC performs deduplication, rate counting and insertion in a single transaction.
3. [Media storage](migrations/20261223000300_media_storage.sql) creates the public and private buckets and their object policies.

Keep the Data API enabled. The migrations specify grants and enable RLS explicitly, so they work with automatic API grants disabled and automatic RLS enabled. The SQL Editor does not record these runs in the Supabase CLI migration history. If you adopt the CLI for this database later, reconcile its history before pushing migrations.

The optional seed is emitted from the current typed repository records. Review it before applying. The website does not switch its content reads to Supabase in this phase.

## Phase 09

On a database that already has Phase 08, apply [owner authorization](migrations/20261223000400_portfolio_owner.sql) followed by [published content](migrations/20261223000500_public_content.sql). The [owner setup guide](../docs/ADMIN_SETUP.md) explains the separate owner approval and reviewed content seed.
