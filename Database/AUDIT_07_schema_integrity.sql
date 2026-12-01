
USE ideonix;

-- 1. Check tables and storage engines
SELECT
    TABLE_NAME,
    ENGINE,
    TABLE_ROWS,
    TABLE_COLLATION
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = 'ideonix'
  AND TABLE_TYPE = 'BASE TABLE'
ORDER BY TABLE_NAME;

-- 2. Check primary keys
SELECT
    TABLE_NAME,
    COLUMN_NAME,
    COLUMN_TYPE,
    EXTRA
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = 'ideonix'
  AND COLUMN_KEY = 'PRI'
ORDER BY TABLE_NAME, ORDINAL_POSITION;

-- 3. Check auto-increment columns
SELECT
    TABLE_NAME,
    COLUMN_NAME,
    COLUMN_TYPE,
    EXTRA
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = 'ideonix'
  AND EXTRA LIKE '%auto_increment%'
ORDER BY TABLE_NAME;

-- 4. Check indexes
SELECT
    TABLE_NAME,
    INDEX_NAME,
    NON_UNIQUE,
    COLUMN_NAME,
    SEQ_IN_INDEX
FROM information_schema.STATISTICS
WHERE TABLE_SCHEMA = 'ideonix'
ORDER BY TABLE_NAME, INDEX_NAME, SEQ_IN_INDEX;
