
USE ideonix;

-- 1. Check record counts in core tables
SELECT 'persons' AS table_name, COUNT(*) AS total_records FROM persons
UNION ALL
SELECT 'sources', COUNT(*) FROM sources
UNION ALL
SELECT 'contents', COUNT(*) FROM contents
UNION ALL
SELECT 'ideas', COUNT(*) FROM ideas
UNION ALL
SELECT 'users', COUNT(*) FROM users;

-- 2. Check persons with missing names or slugs
SELECT *
FROM persons
WHERE full_name IS NULL
   OR TRIM(full_name) = ''
   OR slug IS NULL
   OR TRIM(slug) = '';

-- 3. Check sources with missing URLs or titles
SELECT *
FROM sources
WHERE source_url IS NULL
   OR TRIM(source_url) = ''
   OR title IS NULL
   OR TRIM(title) = '';

-- 4. Check contents with missing titles or transcripts
SELECT *
FROM contents
WHERE content_title IS NULL
   OR TRIM(content_title) = '';

-- 5. Check ideas with missing titles or descriptions
SELECT *
FROM ideas
WHERE idea_title IS NULL
   OR TRIM(idea_title) = ''
   OR idea_text IS NULL
   OR TRIM(idea_text) = '';
