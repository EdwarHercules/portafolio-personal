import mysql from 'mysql2/promise';

if (!process.env.DB_HOST) throw new Error('DB_HOST is not defined in environment variables');
if (!process.env.DB_USER) throw new Error('DB_USER is not defined in environment variables');
if (!process.env.DB_PASSWORD) throw new Error('DB_PASSWORD is not defined in environment variables');
if (!process.env.DB_NAME) throw new Error('DB_NAME is not defined in environment variables');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT ?? '3306', 10),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 10000,
  ssl: { rejectUnauthorized: false }, // requerido por DigitalOcean Managed DB
});

export async function query<T = unknown>(sql: string, params?: unknown[]): Promise<T> {
  const [results] = await pool.execute(sql, params ?? []);
  return results as T;
}

export default pool;
