
import { executeQuery } from "../utils/database.js";

export const createActivityLog = async (logData) => {
    const {
        user_id,
        action_type,
        entity_type,
        entity_id,
        description,
        details
    } = logData;

    const result = await executeQuery(
        `INSERT INTO activity_logs
        (user_id, action_type, entity_type, entity_id, description, details)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            user_id,
            action_type,
            entity_type ?? null,
            entity_id ?? null,
            description ?? null,
            details ? JSON.stringify(details) : null
        ]
    );

    return result.insertId;
};

export const findActivityLogById = async (logId) => {
    const rows = await executeQuery(
        `SELECT * FROM activity_logs
        WHERE log_id = ?
        LIMIT 1`,
        [logId]
    );

    return rows[0] || null;
};

export const getAllActivityLogs = async () => {
    return await executeQuery(
        `SELECT * FROM activity_logs
        ORDER BY created_at DESC`
    );
};

export const getActivityLogsByUserId = async (userId) => {
    return await executeQuery(
        `SELECT * FROM activity_logs
        WHERE user_id = ?
        ORDER BY created_at DESC`,
        [userId]
    );
};

export const getActivityLogsByActionType = async (actionType) => {
    return await executeQuery(
        `SELECT * FROM activity_logs
        WHERE action_type = ?
        ORDER BY created_at DESC`,
        [actionType]
    );
};

export const deleteActivityLog = async (logId) => {
    const result = await executeQuery(
        `DELETE FROM activity_logs
        WHERE log_id = ?`,
        [logId]
    );

    return result.affectedRows;
};
