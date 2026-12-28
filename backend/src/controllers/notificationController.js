
import { executeQuery } from "../utils/database.js";

import {
    createNotification,
    findNotificationById,
    getUserNotifications,
    getUnreadNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification
} from "../models/notificationModel.js";

export const addNotification = async (req, res, next) => {
    try {
        const {
            user_id,
            notification_type,
            title,
            message,
            reference_id
        } = req.body;

        if (
            !user_id ||
            typeof notification_type !== "string" ||
            !notification_type.trim() ||
            typeof title !== "string" ||
            !title.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "User ID, notification type and title are required."
            });
        }

        if (notification_type.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: "Notification type cannot exceed 100 characters."
            });
        }

        if (title.trim().length > 255) {
            return res.status(400).json({
                success: false,
                message: "Title cannot exceed 255 characters."
            });
        }

        if (
            message !== undefined &&
            message !== null &&
            typeof message !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Message must be a string."
            });
        }

        if (
            reference_id !== undefined &&
            reference_id !== null &&
            (!Number.isInteger(Number(reference_id)) ||
                Number(reference_id) <= 0)
        ) {
            return res.status(400).json({
                success: false,
                message: "Reference ID must be a positive integer."
            });
        }

        const users = await executeQuery(
            `SELECT user_id FROM users WHERE user_id = ? LIMIT 1`,
            [user_id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const notificationId = await createNotification({
            user_id,
            notification_type: notification_type.trim(),
            title: title.trim(),
            message,
            reference_id
        });

        const notification = await findNotificationById(
            notificationId,
            user_id
        );

        return res.status(201).json({
            success: true,
            message: "Notification created successfully.",
            data: notification
        });

    } catch (error) {
        next(error);
    }
};

export const getNotification = async (req, res, next) => {
    try {
        const { userId, notificationId } = req.params;

        const notification = await findNotificationById(
            notificationId,
            userId
        );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: notification
        });

    } catch (error) {
        next(error);
    }
};

export const getNotifications = async (req, res, next) => {
    try {
        const { userId } = req.params;

        const users = await executeQuery(
            `SELECT user_id FROM users WHERE user_id = ? LIMIT 1`,
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const notifications = await getUserNotifications(userId);

        return res.status(200).json({
            success: true,
            count: notifications.length,
            data: notifications
        });

    } catch (error) {
        next(error);
    }
};

export const getUnread = async (req, res, next) => {
    try {
        const { userId } = req.params;

        const users = await executeQuery(
            `SELECT user_id FROM users WHERE user_id = ? LIMIT 1`,
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const notifications = await getUnreadNotifications(userId);

        return res.status(200).json({
            success: true,
            count: notifications.length,
            data: notifications
        });

    } catch (error) {
        next(error);
    }
};

export const markAsRead = async (req, res, next) => {
    try {
        const { userId, notificationId } = req.params;

        const notification = await findNotificationById(
            notificationId,
            userId
        );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found."
            });
        }

        await markNotificationAsRead(notificationId, userId);

        const updatedNotification = await findNotificationById(
            notificationId,
            userId
        );

        return res.status(200).json({
            success: true,
            message: "Notification marked as read.",
            data: updatedNotification
        });

    } catch (error) {
        next(error);
    }
};

export const markAllAsRead = async (req, res, next) => {
    try {
        const { userId } = req.params;

        const users = await executeQuery(
            `SELECT user_id FROM users WHERE user_id = ? LIMIT 1`,
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const updatedCount = await markAllNotificationsAsRead(userId);

        return res.status(200).json({
            success: true,
            message: "All notifications marked as read.",
            updated_count: updatedCount
        });

    } catch (error) {
        next(error);
    }
};

export const removeNotification = async (req, res, next) => {
    try {
        const { userId, notificationId } = req.params;

        const notification = await findNotificationById(
            notificationId,
            userId
        );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found."
            });
        }

        await deleteNotification(notificationId, userId);

        return res.status(200).json({
            success: true,
            message: "Notification deleted successfully."
        });

    } catch (error) {
        next(error);
    }
};
