
import { executeQuery } from "../utils/database.js";

export const createProcessingHistory = async (historyData) => {
    const {
        content_id,
        processing_job_id,
        processing_type,
        model_name,
        processing_status,
        input_tokens,
        output_tokens,
        processing_duration_ms,
        error_message,
        started_at,
        completed_at
    } = historyData;

    const result = await executeQuery(
        `INSERT INTO content_processing_history
        (
            content_id,
            processing_job_id,
            processing_type,
            model_name,
            processing_status,
            input_tokens,
            output_tokens,
            processing_duration_ms,
            error_message,
            started_at,
            completed_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            content_id,
            processing_job_id ?? null,
            processing_type,
            model_name ?? null,
            processing_status ?? "pending",
            input_tokens ?? null,
            output_tokens ?? null,
            processing_duration_ms ?? null,
            error_message ?? null,
            started_at ?? null,
            completed_at ?? null
        ]
    );

    return result.insertId;
};

export const findProcessingHistoryById = async (historyId) => {
    const rows = await executeQuery(
        `SELECT * FROM content_processing_history
        WHERE history_id = ?
        LIMIT 1`,
        [historyId]
    );

    return rows[0] || null;
};

export const getAllProcessingHistory = async () => {
    return await executeQuery(
        `SELECT * FROM content_processing_history
        ORDER BY created_at DESC`
    );
};

export const getProcessingHistoryByContentId = async (contentId) => {
    return await executeQuery(
        `SELECT * FROM content_processing_history
        WHERE content_id = ?
        ORDER BY created_at DESC`,
        [contentId]
    );
};

export const getProcessingHistoryByStatus = async (status) => {
    return await executeQuery(
        `SELECT * FROM content_processing_history
        WHERE processing_status = ?
        ORDER BY created_at DESC`,
        [status]
    );
};

export const updateProcessingHistoryStatus = async (
    historyId,
    status,
    errorMessage = null
) => {
    return await executeQuery(
        `UPDATE content_processing_history
        SET processing_status = ?,
            error_message = ?,
            completed_at = CASE
                WHEN ? IN ('completed', 'failed') THEN NOW()
                ELSE completed_at
            END
        WHERE history_id = ?`,
        [status, errorMessage, status, historyId]
    );
};

export const deleteProcessingHistory = async (historyId) => {
    const result = await executeQuery(
        `DELETE FROM content_processing_history
        WHERE history_id = ?`,
        [historyId]
    );

    return result.affectedRows;
};
