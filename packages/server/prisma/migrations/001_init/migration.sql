-- CreateTable: users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(64) UNIQUE NOT NULL,
  display_name VARCHAR(128) NOT NULL,
  password_hash VARCHAR(256) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- CreateTable: runs
CREATE TABLE runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  mode VARCHAR(16) NOT NULL CHECK (mode IN ('daily','endless')),
  seed VARCHAR(128) NOT NULL,
  content_version VARCHAR(32) NOT NULL,
  action_log JSONB NOT NULL,
  score INT NOT NULL DEFAULT 0,
  floor INT NOT NULL DEFAULT 0,
  verified BOOLEAN NOT NULL DEFAULT false,
  ranked BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- CreateIndex: unique daily attempt per user per seed/version
CREATE UNIQUE INDEX uq_daily_attempt ON runs(user_id, mode, seed, content_version) WHERE mode = 'daily' AND user_id IS NOT NULL;

-- CreateIndex: leaderboard lookup
CREATE INDEX idx_runs_leaderboard ON runs(mode, seed, score DESC, created_at ASC);

-- CreateIndex: user runs lookup
CREATE INDEX idx_runs_user ON runs(user_id);

-- CreateTable: user_stats
CREATE TABLE user_stats (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  runs INT NOT NULL DEFAULT 0,
  wins INT NOT NULL DEFAULT 0,
  best_score INT NOT NULL DEFAULT 0,
  best_floor INT NOT NULL DEFAULT 0,
  streak INT NOT NULL DEFAULT 0,
  longest_streak INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- CreateTable: daily_seeds
CREATE TABLE daily_seeds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date VARCHAR(10) UNIQUE NOT NULL,
  seed VARCHAR(128) NOT NULL,
  content_version VARCHAR(32) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- CreateTable: content
CREATE TABLE content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  version VARCHAR(32) UNIQUE NOT NULL,
  data JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
