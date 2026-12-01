
USE ideonix;

-- 1. Check automation-related tables
SELECT
    TABLE_NAME,
    TABLE_ROWS,
    ENGINE
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = 'ideonix'
  AND TABLE_NAME IN (
      'source_discovery_queue',
      'source_fetch_logs',
      'monitoring_sources',
      'monitoring_run_logs',
      'person_monitoring'
  )
ORDER BY TABLE_NAME;

-- 2. Inspect their columns
SELECT
    TABLE_NAME,
    COLUMN_NAME,
    COLUMN_TYPE,
    IS_NULLABLE,
    COLUMN_KEY,
    COLUMN_DEFAULT
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = 'ideonix'
  AND TABLE_NAME IN (
      'source_discovery_queue',
      'source_fetch_logs',
      'monitoring_sources',
      'monitoring_run_logs',
      'person_monitoring'
  )
ORDER BY TABLE_NAME, ORDINAL_POSITION;

-- 3. Inspect their foreign key relationships
SELECT
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'ideonix'
  AND TABLE_NAME IN (
      'source_discovery_queue',
      'source_fetch_logs',
      'monitoring_sources',
      'monitoring_run_logs',
      'person_monitoring'
  )
  AND REFERENCED_TABLE_NAME IS NOT NULL
ORDER BY TABLE_NAME, COLUMN_NAME;
