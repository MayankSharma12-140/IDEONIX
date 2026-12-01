
USE ideonix;

-- 1. Review sources by type
SELECT
    source_type,
    COUNT(*) AS total_sources
FROM sources
GROUP BY source_type
ORDER BY total_sources DESC;

-- 2. Review contents by type
SELECT
    content_type,
    COUNT(*) AS total_contents
FROM contents
GROUP BY content_type
ORDER BY total_contents DESC;

-- 3. Find contents with missing transcripts
SELECT
    content_id,
    content_title,
    content_type,
    processing_status
FROM contents
WHERE transcript IS NULL
   OR TRIM(transcript) = '';

-- 4. Find contents with missing publication dates
SELECT
    content_id,
    content_title,
    content_type
FROM contents
WHERE published_at IS NULL;

-- 5. Review content language distribution
SELECT
    language,
    COUNT(*) AS total_contents
FROM contents
GROUP BY language
ORDER BY total_contents DESC;

-- 6. Review total transcript availability
SELECT
    COUNT(*) AS total_contents,
    SUM(
        CASE
            WHEN transcript IS NOT NULL
             AND TRIM(transcript) <> ''
            THEN 1 ELSE 0
        END
    ) AS contents_with_transcripts,
    SUM(
        CASE
            WHEN transcript IS NULL
              OR TRIM(transcript) = ''
            THEN 1 ELSE 0
        END
    ) AS contents_without_transcripts
FROM contents;
