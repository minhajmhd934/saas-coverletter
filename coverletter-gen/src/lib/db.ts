import { drizzle } from 'drizzle-orm/node-postgres';
import output from 'pg';
const { Pool } = output;
import * as schema from '@/db/schema';

// Prevent creating multiple pools in dev
const globalForDb = globalThis as unknown as { conn: output.Pool | undefined };

const conn = globalForDb.conn ?? new Pool({
    connectionString: process.env.DATABASE_URL!,
});

if (process.env.NODE_ENV !== 'production') globalForDb.conn = conn;

export const db = drizzle(conn, { schema });
