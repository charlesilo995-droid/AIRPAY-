-- AIRPAY migration 0002: authentication rate limits
CREATE TABLE auth_rate_limits (
  rate_key TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL DEFAULT 0,
  window_started_at TEXT NOT NULL
);
