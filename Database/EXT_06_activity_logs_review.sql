USE ideonix;

-- 1. Inspect existing activity_logs structure
DESCRIBE activity_logs;

-- 2. Check existing indexes
SHOW INDEX FROM activity_logs;

-- 3. Inspect existing activity records
SELECT *
FROM activity_logs
LIMIT 10;

-- 4. Check total activity records
SELECT COUNT(*) AS total_activity_records
FROM activity_logs;