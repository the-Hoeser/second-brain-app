import type { SQLiteDatabase } from "expo-sqlite";
import { DEFAULT_HABITS } from "./defaults";

export async function initializeDatabase(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS habits (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL,
      start_minute INTEGER NOT NULL, end_minute INTEGER NOT NULL,
      days TEXT NOT NULL DEFAULT '0,1,2,3,4,5,6',
      active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS completions (
      id TEXT PRIMARY KEY, habit_id TEXT NOT NULL, day_key TEXT NOT NULL,
      completed_at TEXT NOT NULL, UNIQUE(habit_id, day_key),
      FOREIGN KEY(habit_id) REFERENCES habits(id) ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS idx_completions_day ON completions(day_key);
  `);
  const row = await db.getFirstAsync<{count:number}>("SELECT COUNT(*) as count FROM habits");
  if (!row?.count) {
    for (const h of DEFAULT_HABITS) {
      await db.runAsync(
        "INSERT OR IGNORE INTO habits (id,name,category,start_minute,end_minute,days,active,created_at) VALUES (?,?,?,?,?,?,1,?)",
        h.id,h.name,h.category,h.startMinute,h.endMinute,"0,1,2,3,4,5,6",new Date().toISOString()
      );
    }
  }
}
