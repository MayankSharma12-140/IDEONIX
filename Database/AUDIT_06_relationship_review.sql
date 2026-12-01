
USE ideonix;

-- 1. Check foreign-key relationships in the database
SELECT
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'ideonix'
  AND REFERENCED_TABLE_NAME IS NOT NULL
ORDER BY TABLE_NAME, COLUMN_NAME;


-- 2. Inspect potentially polymorphic reference columns
SELECT
    TABLE_NAME,
    COLUMN_NAME,
    COLUMN_TYPE,
    IS_NULLABLE
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = 'ideonix'
  AND (
      (TABLE_NAME = 'activity_logs' AND COLUMN_NAME = 'entity_id')
      OR (TABLE_NAME = 'notifications' AND COLUMN_NAME = 'reference_id')
      OR (TABLE_NAME = 'reports' AND COLUMN_NAME = 'reported_id')
      OR (TABLE_NAME = 'person_certifications' AND COLUMN_NAME = 'credential_id')
  )
ORDER BY TABLE_NAME;


-- 3. Verify bookmarks user and idea relationships
SELECT
    CONSTRAINT_NAME,
    COLUMN_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'ideonix'
  AND TABLE_NAME = 'bookmarks'
  AND REFERENCED_TABLE_NAME IS NOT NULL;


-- 4. Check foreign-key constraints referencing users
SELECT
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'ideonix'
  AND REFERENCED_TABLE_NAME = 'users'
ORDER BY TABLE_NAME, COLUMN_NAME;
