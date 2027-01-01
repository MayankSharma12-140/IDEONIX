
import { executeQuery } from "../utils/database.js";

export const createQualityCheck = async (checkData) => {
    const {
        content_id,
        check_type,
        check_status,
        check_message,
        checked_at
    } = checkData;

    const result = await executeQuery(
        `INSERT INTO content_quality_checks
        (content_id, check_type, check_status, check_message, checked_at)
        VALUES (?, ?, ?, ?, ?)`,
        [
            content_id,
            check_type,
            check_status ?? "warning",
            check_message ?? null,
            checked_at ?? null
        ]
    );

    return result.insertId;
};

export const findQualityCheckById = async (checkId) => {
    const rows = await executeQuery(
        `SELECT * FROM content_quality_checks
        WHERE check_id = ?
        LIMIT 1`,
        [checkId]
    );

    return rows[0] || null;
};

export const getAllQualityChecks = async () => {
    return await executeQuery(
        `SELECT * FROM content_quality_checks
        ORDER BY created_at DESC`
    );
};

export const getQualityChecksByContentId = async (contentId) => {
    return await executeQuery(
        `SELECT * FROM content_quality_checks
        WHERE content_id = ?
        ORDER BY created_at DESC`,
        [contentId]
    );
};

export const getQualityChecksByStatus = async (status) => {
    return await executeQuery(
        `SELECT * FROM content_quality_checks
        WHERE check_status = ?
        ORDER BY created_at DESC`,
        [status]
    );
};

export const updateQualityCheck = async (
    checkId,
    checkStatus,
    checkMessage
) => {
    return await executeQuery(
        `UPDATE content_quality_checks
        SET check_status = ?,
            check_message = ?,
            checked_at = NOW()
        WHERE check_id = ?`,
        [checkStatus, checkMessage ?? null, checkId]
    );
};

export const deleteQualityCheck = async (checkId) => {
    const result = await executeQuery(
        `DELETE FROM content_quality_checks
        WHERE check_id = ?`,
        [checkId]
    );

    return result.affectedRows;
};
