
USE ideonix;

-- 1. Content processing status
SELECT
    processing_status,
    COUNT(*) AS total_contents
FROM contents
GROUP BY processing_status;

-- 2. Processing job status
SELECT
    status,
    COUNT(*) AS total_jobs
FROM processing_jobs
GROUP BY status;

-- 3. Content distribution by type
SELECT
    content_type,
    COUNT(*) AS total_contents
FROM contents
GROUP BY content_type;

-- 4. Sources associated with each person
SELECT
    p.person_id,
    p.full_name,
    COUNT(s.source_id) AS total_sources
FROM persons p
LEFT JOIN sources s
    ON p.person_id = s.person_id
GROUP BY p.person_id, p.full_name
ORDER BY total_sources DESC;

-- 5. Ideas extracted from each content
SELECT
    c.content_id,
    c.content_title,
    COUNT(i.idea_id) AS total_ideas
FROM contents c
LEFT JOIN ideas i
    ON c.content_id = i.content_id
GROUP BY c.content_id, c.content_title
ORDER BY total_ideas DESC;
