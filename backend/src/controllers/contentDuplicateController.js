
import {
    createContentDuplicate,
    findContentDuplicateById,
    getAllContentDuplicates,
    getContentDuplicatesByStatus,
    updateContentDuplicateStatus,
    deleteContentDuplicate
} from "../models/contentDuplicateModel.js";

import { executeQuery } from "../utils/database.js";

export const addContentDuplicate = async (req, res, next) => {
    try {
        const {
            content_id_1,
            content_id_2,
            similarity_score,
            detection_method,
            review_status,
            reviewed_by
        } = req.body;

        if (!content_id_1 || !content_id_2) {
            return res.status(400).json({
                message: "Both content IDs are required."
            });
        }

        if (Number(content_id_1) === Number(content_id_2)) {
            return res.status(400).json({
                message: "Content IDs must be different."
            });
        }

        if (
            similarity_score !== undefined &&
            similarity_score !== null &&
            (Number.isNaN(Number(similarity_score)) ||
                Number(similarity_score) < 0 ||
                Number(similarity_score) > 1)
        ) {
            return res.status(400).json({
                message: "Similarity score must be between 0 and 1."
            });
        }

        const validStatuses = ["pending", "confirmed", "rejected"];

        if (
            review_status !== undefined &&
            !validStatuses.includes(review_status)
        ) {
            return res.status(400).json({
                message: "Invalid review status."
            });
        }

        const contentIds = [content_id_1, content_id_2];

        for (const contentId of contentIds) {
            const rows = await executeQuery(
                "SELECT content_id FROM contents WHERE content_id = ?",
                [contentId]
            );

            if (rows.length === 0) {
                return res.status(404).json({
                    message: `Content ${contentId} not found.`
                });
            }
        }

        if (reviewed_by !== undefined && reviewed_by !== null) {
            const users = await executeQuery(
                "SELECT user_id FROM users WHERE user_id = ?",
                [reviewed_by]
            );

            if (users.length === 0) {
                return res.status(404).json({
                    message: "Reviewer not found."
                });
            }
        }

        const duplicateId = await createContentDuplicate({
            content_id_1,
            content_id_2,
            similarity_score,
            detection_method,
            review_status,
            reviewed_by
        });

        return res.status(201).json({
            message: "Content duplicate created successfully.",
            duplicate_id: duplicateId
        });
    } catch (error) {
        next(error);
    }
};

export const getContentDuplicate = async (req, res, next) => {
    try {
        const duplicate = await findContentDuplicateById(req.params.duplicateId);

        if (!duplicate) {
            return res.status(404).json({
                message: "Content duplicate not found."
            });
        }

        return res.status(200).json(duplicate);
    } catch (error) {
        next(error);
    }
};

export const getContentDuplicates = async (req, res, next) => {
    try {
        const duplicates = await getAllContentDuplicates();

        return res.status(200).json(duplicates);
    } catch (error) {
        next(error);
    }
};

export const getDuplicatesByStatus = async (req, res, next) => {
    try {
        const { status } = req.params;
        const validStatuses = ["pending", "confirmed", "rejected"];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid review status."
            });
        }

        const duplicates = await getContentDuplicatesByStatus(status);

        return res.status(200).json(duplicates);
    } catch (error) {
        next(error);
    }
};

export const editContentDuplicateStatus = async (req, res, next) => {
    try {
        const { review_status, reviewed_by } = req.body;
        const { duplicateId } = req.params;

        const validStatuses = ["pending", "confirmed", "rejected"];

        if (!validStatuses.includes(review_status)) {
            return res.status(400).json({
                message: "Invalid review status."
            });
        }

        const duplicate = await findContentDuplicateById(duplicateId);

        if (!duplicate) {
            return res.status(404).json({
                message: "Content duplicate not found."
            });
        }

        if (reviewed_by !== undefined && reviewed_by !== null) {
            const users = await executeQuery(
                "SELECT user_id FROM users WHERE user_id = ?",
                [reviewed_by]
            );

            if (users.length === 0) {
                return res.status(404).json({
                    message: "Reviewer not found."
                });
            }
        }

        await updateContentDuplicateStatus(
            duplicateId,
            review_status,
            reviewed_by
        );

        return res.status(200).json({
            message: "Content duplicate status updated successfully."
        });
    } catch (error) {
        next(error);
    }
};

export const removeContentDuplicate = async (req, res, next) => {
    try {
        const deleted = await deleteContentDuplicate(req.params.duplicateId);

        if (!deleted) {
            return res.status(404).json({
                message: "Content duplicate not found."
            });
        }

        return res.status(200).json({
            message: "Content duplicate deleted successfully."
        });
    } catch (error) {
        next(error);
    }
};
