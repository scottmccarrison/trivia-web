CREATE TABLE IF NOT EXISTS games (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_code TEXT NOT NULL,
  category_id TEXT,
  finished_at INTEGER NOT NULL,
  standings_json TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_games_room ON games(room_code);
