
USE ideonix;

-- 1. Inspect activity_logs column definitions
SHOW CREATE TABLE activity_logs;

-- 2. Check existing indexes
SHOW INDEX FROM activity_logs;

-- 3. Check whether user_id is nullable
SELECT
    COLUMN_NAME,
    COLUMN_TYPE,
    IS_NULLABLE,
    COLUMN_DEFAULT,
    COLUMN_KEY
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = 'ideonix'
  AND TABLE_NAME = 'activity_logs'
ORDER BY ORDINAL_POSITION;

-- 4. Check existing foreign keys
SELECT
    CONSTRAINT_NAME,
    COLUMN_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'ideonix'
  AND TABLE_NAME = 'activity_logs'
  AND REFERENCED_TABLE_NAME IS NOT NULL;
