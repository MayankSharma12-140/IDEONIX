
import { executeQuery } from "../utils/database.js";

import {
    createComment,
    findCommentById,
    getCommentsByIdeaId,
    getCommentsByUserId,
    updateComment,
    deleteComment
} from "../models/commentModel.js";

export const addComment = async (req, res, next) => {
    try {
        const { user_id, idea_id, comment_text } = req.body;

        if (
            !user_id ||
            !idea_id ||
            typeof comment_text !== "string" ||
            !comment_text.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "User ID, Idea ID and comment text are required."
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

        const ideas = await executeQuery(
            `SELECT idea_id FROM ideas WHERE idea_id = ? LIMIT 1`,
            [idea_id]
        );

        if (ideas.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Idea not found."
            });
        }

        const commentId = await createComment({
            user_id,
            idea_id,
            comment_text: comment_text.trim()
        });

        const comment = await findCommentById(commentId);

        return res.status(201).json({
            success: true,
            message: "Comment added successfully.",
            data: comment
        });

    } catch (error) {
        next(error);
    }
};

export const getComment = async (req, res, next) => {
    try {
        const { commentId } = req.params;

        const comment = await findCommentById(commentId);

        if (!comment) {
            return res.status(404).json({
                success: false,
                message: "Comment not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: comment
        });

    } catch (error) {
        next(error);
    }
};

export const getIdeaComments = async (req, res, next) => {
    try {
        const { ideaId } = req.params;

        const ideas = await executeQuery(
            `SELECT idea_id FROM ideas WHERE idea_id = ? LIMIT 1`,
            [ideaId]
        );

        if (ideas.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Idea not found."
            });
        }

        const comments = await getCommentsByIdeaId(ideaId);

        return res.status(200).json({
            success: true,
            count: comments.length,
            data: comments
        });

    } catch (error) {
        next(error);
    }
};

export const getUserComments = async (req, res, next) => {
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

        const comments = await getCommentsByUserId(userId);

        return res.status(200).json({
            success: true,
            count: comments.length,
            data: comments
        });

    } catch (error) {
        next(error);
    }
};

export const editComment = async (req, res, next) => {
    try {
        const { userId, commentId } = req.params;
        const { comment_text } = req.body;

        if (
            typeof comment_text !== "string" ||
            !comment_text.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Comment text cannot be empty."
            });
        }

        const comment = await findCommentById(commentId);

        if (!comment || String(comment.user_id) !== String(userId)) {
            return res.status(404).json({
                success: false,
                message: "Comment not found."
            });
        }

        await updateComment(
            commentId,
            userId,
            comment_text.trim()
        );

        const updatedComment = await findCommentById(commentId);

        return res.status(200).json({
            success: true,
            message: "Comment updated successfully.",
            data: updatedComment
        });

    } catch (error) {
        next(error);
    }
};

export const removeComment = async (req, res, next) => {
    try {
        const { userId, commentId } = req.params;

        const comment = await findCommentById(commentId);

        if (!comment || String(comment.user_id) !== String(userId)) {
            return res.status(404).json({
                success: false,
                message: "Comment not found."
            });
        }

        await deleteComment(commentId, userId);

        return res.status(200).json({
            success: true,
            message: "Comment deleted successfully."
        });

    } catch (error) {
        next(error);
    }
};
