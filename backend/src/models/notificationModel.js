
import { executeQuery } from "../utils/database.js";

export const createNotification = async (notificationData) => {
    const {
        user_id,
        notification_type,
        title,
        message,
        reference_id
    } = notificationData;

    const result = await executeQuery(
        `INSERT INTO notifications
         (user_id, notification_type, title, message, reference_id)
         VALUES (?, ?, ?, ?, ?)`,
        [
            user_id,
            notification_type,
            title,
            message ?? null,
            reference_id ?? null
        ]
    );

    return result.insertId;
};

export const findNotificationById = async (notificationId, userId) => {
    const rows = await executeQuery(
        `SELECT * FROM notifications
         WHERE notification_id = ? AND user_id = ?
         LIMIT 1`,
        [notificationId, userId]
    );

    return rows[0] || null;
};

export const getUserNotifications = async (userId) => {
    return await executeQuery(
        `SELECT *
         FROM notifications
         WHERE user_id = ?
         ORDER BY created_at DESC`,
        [userId]
    );
};

export const getUnreadNotifications = async (userId) => {
    return await executeQuery(
        `SELECT *
         FROM notifications
         WHERE user_id = ? AND is_read = FALSE
         ORDER BY created_at DESC`,
        [userId]
    );
};

export const markNotificationAsRead = async (notificationId, userId) => {
    const result = await executeQuery(
        `UPDATE notifications
         SET is_read = TRUE
         WHERE notification_id = ? AND user_id = ?`,
        [notificationId, userId]
    );

    return result.affectedRows;
};

export const markAllNotificationsAsRead = async (userId) => {
    const result = await executeQuery(
        `UPDATE notifications
         SET is_read = TRUE
         WHERE user_id = ? AND is_read = FALSE`,
        [userId]
    );

    return result.affectedRows;
};

export const deleteNotification = async (notificationId, userId) => {
    const result = await executeQuery(
        `DELETE FROM notifications
         WHERE notification_id = ? AND user_id = ?`,
        [notificationId, userId]
    );

    return result.affectedRows;
};
