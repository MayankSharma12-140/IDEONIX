USE ideonix;

-- 1. Total number of tables
SELECT COUNT(*) AS total_tables
FROM information_schema.tables
WHERE table_schema = 'ideonix'
AND table_type = 'BASE TABLE';

-- 2. List all tables
SELECT
    table_name,
    table_rows,
    create_time
FROM information_schema.tables
WHERE table_schema = 'ideonix'
AND table_type = 'BASE TABLE'
ORDER BY table_name;

-- 3. Foreign key relationships
SELECT
    table_name,
    column_name,
    constraint_name,
    referenced_table_name,
    referenced_column_name
FROM information_schema.key_column_usage
WHERE table_schema = 'ideonix'
AND referenced_table_name IS NOT NULL
ORDER BY table_name, column_name;

-- 4. Tables and their column counts
SELECT
    table_name,
    COUNT(*) AS total_columns
FROM information_schema.columns
WHERE table_schema = 'ideonix'
GROUP BY table_name
ORDER BY table_name;