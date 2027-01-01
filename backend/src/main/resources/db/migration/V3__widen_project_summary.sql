-- V3__widen_project_summary.sql: allow longer project summaries.
-- Summaries now hold several sentences from the resume, so 300 characters
-- is too small. Existing rows are unaffected; only the limit changes.
ALTER TABLE projects ALTER COLUMN summary TYPE VARCHAR(2000);


