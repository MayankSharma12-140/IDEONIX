
import {
    createActivityLog,
    findActivityLogById,
    getAllActivityLogs,
    getActivityLogsByUserId,
    getActivityLogsByActionType,
    deleteActivityLog
} from "../models/activityLogModel.js";

import { executeQuery } from "../utils/database.js";

export const addActivityLog = async (req, res, next) => {
    try {
        const {
            user_id,
            action_type,
            entity_type,
            entity_id,
            description,
            details
        } = req.body;

        if (!user_id || !action_type || typeof action_type !== "string" || !action_type.trim()) {
            return res.status(400).json({
                success: false,
                message: "User ID and action type are required."
            });
        }

        if (action_type.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: "Action type cannot exceed 100 characters."
            });
        }

        if (entity_type !== undefined && entity_type !== null &&
            (typeof entity_type !== "string" || entity_type.length > 100)) {
            return res.status(400).json({
                success: false,
                message: "Entity type must be a string of maximum 100 characters."
            });
        }

        if (description !== undefined && description !== null && typeof description !== "string") {
            return res.status(400).json({
                success: false,
                message: "Description must be a string or null."
            });
        }

        if (details !== undefined && details !== null &&
            (typeof details !== "object" || Array.isArray(details))) {
            return res.status(400).json({
                success: false,
                message: "Details must be a JSON object or null."
            });
        }

        const users = await executeQuery(
            "SELECT user_id FROM users WHERE user_id = ? LIMIT 1",
            [user_id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const logId = await createActivityLog({
            user_id,
            action_type: action_type.trim(),
            entity_type,
            entity_id,
            description,
            details
        });

        return res.status(201).json({
            success: true,
            message: "Activity log created successfully.",
            log_id: logId
        });
    } catch (error) {
        next(error);
    }
};

export const getActivityLog = async (req, res, next) => {
    try {
        const log = await findActivityLogById(req.params.logId);

        if (!log) {
            return res.status(404).json({
                success: false,
                message: "Activity log not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: log
        });
    } catch (error) {
        next(error);
    }
};

export const getActivityLogs = async (req, res, next) => {
    try {
        const logs = await getAllActivityLogs();

        return res.status(200).json({
            success: true,
            count: logs.length,
            data: logs
        });
    } catch (error) {
        next(error);
    }
};

export const getUserActivityLogs = async (req, res, next) => {
    try {
        const logs = await getActivityLogsByUserId(req.params.userId);

        return res.status(200).json({
            success: true,
            count: logs.length,
            data: logs
        });
    } catch (error) {
        next(error);
    }
};

export const getLogsByActionType = async (req, res, next) => {
    try {
        const logs = await getActivityLogsByActionType(req.params.actionType);

        return res.status(200).json({
            success: true,
            count: logs.length,
            data: logs
        });
    } catch (error) {
        next(error);
    }
};

export const removeActivityLog = async (req, res, next) => {
    try {
        const log = await findActivityLogById(req.params.logId);

        if (!log) {
            return res.status(404).json({
                success: false,
                message: "Activity log not found."
            });
        }

        await deleteActivityLog(req.params.logId);

        return res.status(200).json({
            success: true,
            message: "Activity log deleted successfully."
        });
    } catch (error) {
        next(error);
    }
};
