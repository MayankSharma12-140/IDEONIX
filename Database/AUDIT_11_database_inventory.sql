
USE ideonix;

-- 1. List all tables in the database
SELECT
    TABLE_NAME,
    ENGINE,
    TABLE_ROWS,
    CREATE_TIME
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = 'ideonix'
  AND TABLE_TYPE = 'BASE TABLE'
ORDER BY TABLE_NAME;

-- 2. Count total tables
SELECT
    COUNT(*) AS total_tables
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = 'ideonix'
  AND TABLE_TYPE = 'BASE TABLE';

-- 3. Check total database storage
SELECT
    ROUND(SUM(DATA_LENGTH + INDEX_LENGTH) / 1024 / 1024, 2)
        AS total_size_mb
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = 'ideonix';
