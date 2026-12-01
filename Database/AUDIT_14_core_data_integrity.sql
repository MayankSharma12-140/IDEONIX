
USE ideonix;

-- 1. Check persons with missing names or slugs
SELECT *
FROM persons
WHERE full_name IS NULL
   OR TRIM(full_name) = ''
   OR slug IS NULL
   OR TRIM(slug) = '';

-- 2. Check sources with missing titles or URLs
SELECT *
FROM sources
WHERE title IS NULL
   OR TRIM(title) = ''
   OR source_url IS NULL
   OR TRIM(source_url) = '';

-- 3. Check contents with missing titles
SELECT *
FROM contents
WHERE content_title IS NULL
   OR TRIM(content_title) = '';

-- 4. Check ideas with missing titles or text
SELECT *
FROM ideas
WHERE idea_title IS NULL
   OR TRIM(idea_title) = ''
   OR idea_text IS NULL
   OR TRIM(idea_text) = '';

-- 5. Check duplicate source URLs
SELECT
    source_url,
    COUNT(*) AS duplicate_count
FROM sources
GROUP BY source_url
HAVING COUNT(*) > 1;

-- 6. Check duplicate user emails
SELECT
    email,
    COUNT(*) AS duplicate_count
FROM users
GROUP BY email
HAVING COUNT(*) > 1;
