
USE ideonix;

-- 1. Find sources that have no associated content
SELECT
    s.source_id,
    s.title,
    s.source_url
FROM sources s
LEFT JOIN contents c
    ON s.source_id = c.source_id
WHERE c.content_id IS NULL;

-- 2. Find content that has no extracted ideas
SELECT
    c.content_id,
    c.content_title,
    c.processing_status
FROM contents c
LEFT JOIN ideas i
    ON c.content_id = i.content_id
WHERE i.idea_id IS NULL;

-- 3. Review content processing status
SELECT
    processing_status,
    COUNT(*) AS total_contents
FROM contents
GROUP BY processing_status
ORDER BY total_contents DESC;

-- 4. Find failed content processing records
SELECT
    content_id,
    content_title,
    processing_status,
    created_at
FROM contents
WHERE processing_status = 'failed'
ORDER BY created_at DESC;

-- 5. Count sources, contents, and extracted ideas
SELECT
    (SELECT COUNT(*) FROM sources) AS total_sources,
    (SELECT COUNT(*) FROM contents) AS total_contents,
    (SELECT COUNT(*) FROM ideas) AS total_ideas;
