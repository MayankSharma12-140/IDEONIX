import { executeQuery } from "../utils/database.js";

export const createProcessingJob = async (jobData) => {
    const { user_id, content_id, job_type } = jobData;

    const result = await executeQuery(
        `INSERT INTO processing_jobs
        (user_id, content_id, job_type)
        VALUES (?, ?, ?)`,
        [user_id, content_id ?? null, job_type]
    );

    return result.insertId;
};

export const findProcessingJobById = async (jobId) => {
    const rows = await executeQuery(
        `SELECT * FROM processing_jobs
        WHERE job_id = ?
        LIMIT 1`,
        [jobId]
    );

    return rows[0] || null;
};

export const getAllProcessingJobs = async () => {
    return await executeQuery(
        `SELECT * FROM processing_jobs
        ORDER BY created_at DESC`
    );
};

export const getProcessingJobsByUserId = async (userId) => {
    return await executeQuery(
        `SELECT * FROM processing_jobs
        WHERE user_id = ?
        ORDER BY created_at DESC`,
        [userId]
    );
};

export const getProcessingJobsByStatus = async (status) => {
    return await executeQuery(
        `SELECT * FROM processing_jobs
        WHERE status = ?
        ORDER BY created_at DESC`,
        [status]
    );
};

export const updateProcessingJobStatus = async (jobId, status, errorMessage = null) => {
    const result = await executeQuery(
        `UPDATE processing_jobs
        SET status = ?,
            error_message = ?,
            started_at = CASE
                WHEN ? = 'processing' AND started_at IS NULL
                THEN CURRENT_TIMESTAMP
                ELSE started_at
            END,
            completed_at = CASE
                WHEN ? IN ('completed', 'failed')
                THEN CURRENT_TIMESTAMP
                ELSE completed_at
            END
        WHERE job_id = ?`,
        [status, errorMessage, status, status, jobId]
    );

    return result.affectedRows;
};

export const deleteProcessingJob = async (jobId) => {
    const result = await executeQuery(
        `DELETE FROM processing_jobs
        WHERE job_id = ?`,
        [jobId]
    );

    return result.affectedRows;
};