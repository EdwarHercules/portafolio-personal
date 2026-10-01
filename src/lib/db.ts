import mysql, { type ExecuteValues, type Pool } from 'mysql2/promise';

// El pool se crea en la primera consulta, no al importar el módulo: `next build`
// importa las rutas para recolectar datos de página y en el build no hay
// variables de la base (ni deben estar: el .env no entra a la imagen).
let pool: Pool | null = null;

function getPool(): Pool {
  if (pool) return pool;
  if (!process.env.DB_HOST) throw new Error('DB_HOST is not defined in environment variables');
  if (!process.env.DB_USER) throw new Error('DB_USER is not defined in environment variables');
  if (!process.env.DB_PASSWORD) throw new Error('DB_PASSWORD is not defined in environment variables');
  if (!process.env.DB_NAME) throw new Error('DB_NAME is not defined in environment variables');

  pool = mysql.createPool({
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
  return pool;
}

export async function query<T = unknown>(sql: string, params?: unknown[]): Promise<T> {
  const [results] = await getPool().execute(sql, (params ?? []) as ExecuteValues);
  return results as T;
}
