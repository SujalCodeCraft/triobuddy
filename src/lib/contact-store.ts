import { Pool } from "pg";

export type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  createdAt: string;
};

export type NewContactSubmission = Omit<ContactSubmission, "id" | "createdAt">;

function getPool(): Pool {
  const globalForPool = globalThis as unknown as { contactPool?: Pool };

  if (!globalForPool.contactPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error(
        "DATABASE_URL is not set. Add your Postgres connection string to .env.local (see .env.local.example).",
      );
    }

    globalForPool.contactPool = new Pool({
      connectionString,
      ssl: { rejectUnauthorized: false },
      max: 3,
    });
  }

  return globalForPool.contactPool;
}

// Runs once per warm server instance — cheap no-op after the table exists.
let schemaReady: Promise<void> | null = null;

function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = getPool()
      .query(
        `create table if not exists contact_submissions (
          id uuid primary key default gen_random_uuid(),
          name text not null,
          email text not null,
          phone text not null default '',
          company text not null default '',
          message text not null,
          created_at timestamptz not null default now()
        )`,
      )
      .then(() => undefined)
      .catch((error) => {
        schemaReady = null;
        throw error;
      });
  }
  return schemaReady;
}

export async function getSubmissions(): Promise<ContactSubmission[]> {
  await ensureSchema();
  const result = await getPool().query(
    `select id, name, email, phone, company, message, created_at
     from contact_submissions
     order by created_at desc`,
  );

  return result.rows.map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    company: row.company,
    message: row.message,
    createdAt: row.created_at.toISOString(),
  }));
}

export async function addSubmission(entry: NewContactSubmission): Promise<ContactSubmission> {
  await ensureSchema();
  const result = await getPool().query(
    `insert into contact_submissions (name, email, phone, company, message)
     values ($1, $2, $3, $4, $5)
     returning id, name, email, phone, company, message, created_at`,
    [entry.name, entry.email, entry.phone, entry.company, entry.message],
  );

  const row = result.rows[0];
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    company: row.company,
    message: row.message,
    createdAt: row.created_at.toISOString(),
  };
}
