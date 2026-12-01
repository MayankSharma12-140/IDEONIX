
USE ideonix;

-- 1. Review all indexes
SELECT
    TABLE_NAME,
    INDEX_NAME,
    COLUMN_NAME,
    NON_UNIQUE,
    SEQ_IN_INDEX,
    INDEX_TYPE
FROM information_schema.STATISTICS
WHERE TABLE_SCHEMA = 'ideonix'
ORDER BY TABLE_NAME, INDEX_NAME, SEQ_IN_INDEX;

-- 2. Count indexes per table
SELECT
    TABLE_NAME,
    COUNT(DISTINCT INDEX_NAME) AS total_indexes
FROM information_schema.STATISTICS
WHERE TABLE_SCHEMA = 'ideonix'
GROUP BY TABLE_NAME
ORDER BY total_indexes DESC, TABLE_NAME;

-- 3. Find tables without a primary key
SELECT
    t.TABLE_NAME
FROM information_schema.TABLES t
LEFT JOIN information_schema.TABLE_CONSTRAINTS c
    ON t.TABLE_SCHEMA = c.TABLE_SCHEMA
    AND t.TABLE_NAME = c.TABLE_NAME
    AND c.CONSTRAINT_TYPE = 'PRIMARY KEY'
WHERE t.TABLE_SCHEMA = 'ideonix'
  AND t.TABLE_TYPE = 'BASE TABLE'
  AND c.TABLE_NAME IS NULL
ORDER BY t.TABLE_NAME;
