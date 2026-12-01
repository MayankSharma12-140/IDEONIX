
USE ideonix;

-- 1. Check sources with and without content records
SELECT
    s.source_id,
    s.title AS source_title,
    COUNT(c.content_id) AS total_contents
FROM sources s
LEFT JOIN contents c
    ON s.source_id = c.source_id
GROUP BY s.source_id, s.title
ORDER BY total_contents DESC;

-- 2. Find sources that have not generated content
SELECT
    s.source_id,
    s.title,
    s.source_url
FROM sources s
LEFT JOIN contents c
    ON s.source_id = c.source_id
WHERE c.content_id IS NULL;

-- 3. Check content records without extracted ideas
SELECT
    c.content_id,
    c.content_title,
    c.processing_status
FROM contents c
LEFT JOIN ideas i
    ON c.content_id = i.content_id
WHERE i.idea_id IS NULL;

-- 4. Overall source and content totals
SELECT
    (SELECT COUNT(*) FROM sources) AS total_sources,
    (SELECT COUNT(*) FROM contents) AS total_contents,
    (SELECT COUNT(*) FROM ideas) AS total_ideas;
