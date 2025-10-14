# Private Auth Schema Migration Plan

## Objectives
- Guarantee all Better Auth tables live inside the dedicated `auth_private` PostgreSQL schema.
- Align Supabase/connection settings with the new schema search path.
- Record the change through Drizzle migrations so environments stay consistent.

## Prerequisites
- `DATABASE_URL` should point at your Supabase/Postgres instance. Append `?search_path=auth_private,public` (or `options=-c search_path=auth_private,public`) so ad-hoc connections default to the private schema.
- Local environment installed with `pnpm`, `drizzle-kit`, and access to the database.

## Migration Steps
1. **Prepare the database**
	- Ensure the target database user can create schemas.
	- (Optional) run `CREATE SCHEMA IF NOT EXISTS auth_private;` manually if you want the schema available before migrations.
2. **Regenerate Drizzle SQL**
	- Run `pnpm --filter @my-better-t-app/db db:generate -- --name auth-private-schema`.
	- Confirm the generated SQL contains:
		```sql
		CREATE SCHEMA IF NOT EXISTS "auth_private";
		CREATE TABLE IF NOT EXISTS "auth_private"."user" (...);
		```
		Adjust the file manually if `CREATE SCHEMA` is missing.
3. **Apply the migration**
	- Execute `pnpm --filter @my-better-t-app/db db:push` (or `db:migrate` if you prefer the migrator workflow).
	- Verify the migration status table (`auth_private.__drizzle_migrations`) records the new migration.
4. **Verify data & access**
	- Connect with `psql` or Supabase UI and run `SET search_path TO auth_private, public;`.
	- Check `SELECT * FROM auth_private."user" LIMIT 1;` returns the expected rows.
	- Update any Supabase Row Level Security policies or grants to reference `auth_private` if needed.

## Rollback Strategy
- If the migration has not been applied, delete the pending SQL file.
- If already applied, create a new migration that drops the tables in `auth_private` and the schema itself:
	```sql
	DROP TABLE IF EXISTS auth_private."verification" CASCADE;
	...
	DROP SCHEMA IF EXISTS auth_private;
	```
  Be mindful this removes all Better Auth data.
