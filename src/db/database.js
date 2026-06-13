import * as SQLite from 'expo-sqlite';

let database = null;
export const DATABASE_NAME = 'tareas.db';
export const TASKS_TABLE = 'tareas';

// Abre la base de datos local SQLite.
export async function getDatabase() {
  if (!database) {
    database = await SQLite.openDatabaseAsync(DATABASE_NAME);
  }
  return database;
}

// Inicializa la tabla principal.
export async function initDatabase() {
  const db = await getDatabase();

  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS ${TASKS_TABLE} (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      descripcion TEXT,
      fecha TEXT,
      completada INTEGER DEFAULT 0,
      creado_en TEXT NOT NULL
    );
  `);
}

// CREATE
export async function createTask({ titulo, descripcion, fecha }) {
  const db = await getDatabase();

  const result = await db.runAsync(
    `INSERT INTO ${TASKS_TABLE} (titulo, descripcion, fecha, completada, creado_en)
     VALUES (?, ?, ?, ?, ?)`,
    [
      titulo.trim(),
      descripcion.trim(),
      fecha.trim(),
      0,
      new Date().toISOString(),
    ]
  );

  return result.lastInsertRowId;
}

// READ
export async function getTasks() {
  const db = await getDatabase();

  return await db.getAllAsync(
    `SELECT * FROM ${TASKS_TABLE} ORDER BY id DESC`
  );
}

// UPDATE
export async function updateTask(id, { titulo, descripcion, fecha, completada }) {
  const db = await getDatabase();

  await db.runAsync(
    `UPDATE ${TASKS_TABLE}
     SET titulo = ?, descripcion = ?, fecha = ?, completada = ?
     WHERE id = ?`,
    [
      titulo.trim(),
      descripcion.trim(),
      fecha.trim(),
      completada ? 1 : 0,
      id,
    ]
  );
}

// DELETE
export async function deleteTask(id) {
  const db = await getDatabase();

  await db.runAsync(
    `DELETE FROM ${TASKS_TABLE} WHERE id = ?`,
    [id]
  );
}

// Snapshot simple para demostrar que los datos vienen de SQLite.
export async function getDatabaseSnapshot() {
  const db = await getDatabase();
  const rows = await db.getAllAsync(
    `SELECT * FROM ${TASKS_TABLE} ORDER BY id DESC`
  );
  const [summary = { total: 0, completadas: 0 }] = await db.getAllAsync(
    `SELECT
      COUNT(*) AS total,
      COALESCE(SUM(CASE WHEN completada = 1 THEN 1 ELSE 0 END), 0) AS completadas
     FROM ${TASKS_TABLE}`
  );

  return {
    databaseName: DATABASE_NAME,
    tableName: TASKS_TABLE,
    total: summary.total ?? 0,
    completed: summary.completadas ?? 0,
    pending: (summary.total ?? 0) - (summary.completadas ?? 0),
    rows,
  };
}
