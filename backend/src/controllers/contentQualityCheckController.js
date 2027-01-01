
import {
    createQualityCheck,
    findQualityCheckById,
    getAllQualityChecks,
    getQualityChecksByContentId,
    getQualityChecksByStatus,
    updateQualityCheck,
    deleteQualityCheck
} from "../models/contentQualityCheckModel.js";

import { executeQuery } from "../utils/database.js";

const validStatuses = ["passed", "failed", "warning"];

export const addQualityCheck = async (req, res, next) => {
    try {
        const {
            content_id,
            check_type,
            check_status,
            check_message,
            checked_at
        } = req.body;

        if (!content_id || !check_type) {
            return res.status(400).json({
                message: "Content ID and check type are required."
            });
        }

        if (typeof check_type !== "string" || check_type.length > 100) {
            return res.status(400).json({
                message: "Check type must be a string of maximum 100 characters."
            });
        }

        if (
            check_status !== undefined &&
            !validStatuses.includes(check_status)
        ) {
            return res.status(400).json({
                message: "Invalid check status."
            });
        }

        const contents = await executeQuery(
            "SELECT content_id FROM contents WHERE content_id = ?",
            [content_id]
        );

        if (contents.length === 0) {
            return res.status(404).json({
                message: "Content not found."
            });
        }

        const checkId = await createQualityCheck({
            content_id,
            check_type,
            check_status,
            check_message,
            checked_at
        });

        return res.status(201).json({
            message: "Content quality check created successfully.",
            check_id: checkId
        });
    } catch (error) {
        next(error);
    }
};

export const getQualityCheck = async (req, res, next) => {
    try {
        const check = await findQualityCheckById(req.params.checkId);

        if (!check) {
            return res.status(404).json({
                message: "Content quality check not found."
            });
        }

        return res.status(200).json(check);
    } catch (error) {
        next(error);
    }
};

export const getQualityChecks = async (req, res, next) => {
    try {
        const checks = await getAllQualityChecks();

        return res.status(200).json(checks);
    } catch (error) {
        next(error);
    }
};

export const getChecksByContentId = async (req, res, next) => {
    try {
        const checks = await getQualityChecksByContentId(
            req.params.contentId
        );

        return res.status(200).json(checks);
    } catch (error) {
        next(error);
    }
};

export const getChecksByStatus = async (req, res, next) => {
    try {
        const { status } = req.params;

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid check status."
            });
        }

        const checks = await getQualityChecksByStatus(status);

        return res.status(200).json(checks);
    } catch (error) {
        next(error);
    }
};

export const editQualityCheck = async (req, res, next) => {
    try {
        const { check_status, check_message } = req.body;
        const { checkId } = req.params;

        if (!validStatuses.includes(check_status)) {
            return res.status(400).json({
                message: "Invalid check status."
            });
        }

        const check = await findQualityCheckById(checkId);

        if (!check) {
            return res.status(404).json({
                message: "Content quality check not found."
            });
        }

        await updateQualityCheck(
            checkId,
            check_status,
            check_message ?? null
        );

        return res.status(200).json({
            message: "Content quality check updated successfully."
        });
    } catch (error) {
        next(error);
    }
};

export const removeQualityCheck = async (req, res, next) => {
    try {
        const deleted = await deleteQualityCheck(req.params.checkId);

        if (!deleted) {
            return res.status(404).json({
                message: "Content quality check not found."
            });
        }

        return res.status(200).json({
            message: "Content quality check deleted successfully."
        });
    } catch (error) {
        next(error);
    }
};
