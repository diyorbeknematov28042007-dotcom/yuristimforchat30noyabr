CREATE TABLE system_settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE feature_flags (key TEXT PRIMARY KEY, enabled INTEGER NOT NULL DEFAULT 0 CHECK(enabled IN (0,1)));
CREATE TABLE audit_events (id TEXT PRIMARY KEY, action TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE INDEX audit_events_created_at ON audit_events(created_at);
CREATE TABLE idempotency_keys (scope TEXT NOT NULL, key TEXT NOT NULL, request_hash TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY(scope,key));
INSERT INTO feature_flags(key) VALUES ('ai'),('research'),('payments'),('credit_purchase'),('pro_purchase'),('lawyer_registration'),('uploads'),('production_webhook');
