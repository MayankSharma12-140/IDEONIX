
import { executeQuery } from "../utils/database.js";

export const createReport = async (reportData) => {
    const {
        reporter_id,
        reported_type,
        reported_id,
        reason,
        description
    } = reportData;

    const result = await executeQuery(
        `INSERT INTO reports
         (reporter_id, reported_type, reported_id, reason, description)
         VALUES (?, ?, ?, ?, ?)`,
        [
            reporter_id,
            reported_type,
            reported_id,
            reason,
            description ?? null
        ]
    );

    return result.insertId;
};

export const findReportById = async (reportId) => {
    const rows = await executeQuery(
        `SELECT * FROM reports
         WHERE report_id = ?
         LIMIT 1`,
        [reportId]
    );

    return rows[0] || null;
};

export const getReportsByReporterId = async (reporterId) => {
    return await executeQuery(
        `SELECT *
         FROM reports
         WHERE reporter_id = ?
         ORDER BY created_at DESC`,
        [reporterId]
    );
};

export const getAllReports = async () => {
    return await executeQuery(
        `SELECT *
         FROM reports
         ORDER BY created_at DESC`
    );
};

export const getReportsByStatus = async (status) => {
    return await executeQuery(
        `SELECT *
         FROM reports
         WHERE status = ?
         ORDER BY created_at DESC`,
        [status]
    );
};

export const updateReportStatus = async (reportId, status) => {
    const result = await executeQuery(
        `UPDATE reports
         SET status = ?,
             reviewed_at = CURRENT_TIMESTAMP
         WHERE report_id = ?`,
        [status, reportId]
    );

    return result.affectedRows;
};

export const deleteReport = async (reportId) => {
    const result = await executeQuery(
        `DELETE FROM reports
         WHERE report_id = ?`,
        [reportId]
    );

    return result.affectedRows;
};
