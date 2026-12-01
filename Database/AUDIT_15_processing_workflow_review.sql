
USE ideonix;

-- 1. Review content processing statuses
SELECT
    processing_status,
    COUNT(*) AS total_contents
FROM contents
GROUP BY processing_status
ORDER BY processing_status;

-- 2. Review background processing job statuses
SELECT
    status,
    COUNT(*) AS total_jobs
FROM processing_jobs
GROUP BY status
ORDER BY status;

-- 3. Inspect failed processing jobs
SELECT
    job_id,
    user_id,
    content_id,
    job_type,
    status,
    error_message,
    started_at,
    completed_at
FROM processing_jobs
WHERE status = 'failed'
ORDER BY created_at DESC;

-- 4. Find jobs still marked as processing
SELECT
    job_id,
    content_id,
    job_type,
    started_at,
    created_at
FROM processing_jobs
WHERE status = 'processing'
ORDER BY started_at ASC;

-- 5. Count all processing jobs
SELECT
    COUNT(*) AS total_processing_jobs
FROM processing_jobs;
