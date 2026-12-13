-- Only the live KV version is reachable. Never store the token or blob here.
CREATE TABLE IF NOT EXISTS pair_sessions (
    code TEXT PRIMARY KEY,
    token_hash TEXT NOT NULL,
    version TEXT NOT NULL,
    sealed INTEGER NOT NULL DEFAULT 0,
    exp INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS pair_expiry ON pair_sessions(exp);

CREATE TABLE IF NOT EXISTS pair_limits (
    bucket TEXT PRIMARY KEY,
    hits INTEGER NOT NULL,
    until INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS pair_limit_expiry ON pair_limits(until);
