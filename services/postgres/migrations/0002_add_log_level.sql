ALTER TABLE audit_logs
ADD COLUMN level VARCHAR(20) NOT NULL DEFAULT 'INFO';

ALTER TABLE audit_logs
ADD CONSTRAINT audit_logs_level_check
CHECK (level IN ('DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL'));