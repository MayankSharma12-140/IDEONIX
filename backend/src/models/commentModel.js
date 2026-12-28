
import { executeQuery } from "../utils/database.js";

export const createComment = async (commentData) => {
    const { user_id, idea_id, comment_text } = commentData;

    const result = await executeQuery(
        `INSERT INTO comments
         (user_id, idea_id, comment_text)
         VALUES (?, ?, ?)`,
        [user_id, idea_id, comment_text]
    );

    return result.insertId;
};

export const findCommentById = async (commentId) => {
    const rows = await executeQuery(
        `SELECT * FROM comments
         WHERE comment_id = ?
         LIMIT 1`,
        [commentId]
    );

    return rows[0] || null;
};

export const getCommentsByIdeaId = async (ideaId) => {
    return await executeQuery(
        `SELECT
            comment_id,
            user_id,
            idea_id,
            comment_text,
            is_edited,
            created_at,
            updated_at
         FROM comments
         WHERE idea_id = ?
         ORDER BY created_at DESC`,
        [ideaId]
    );
};

export const getCommentsByUserId = async (userId) => {
    return await executeQuery(
        `SELECT *
         FROM comments
         WHERE user_id = ?
         ORDER BY created_at DESC`,
        [userId]
    );
};

export const updateComment = async (commentId, userId, commentText) => {
    const result = await executeQuery(
        `UPDATE comments
         SET comment_text = ?,
             is_edited = TRUE
         WHERE comment_id = ? AND user_id = ?`,
        [commentText, commentId, userId]
    );

    return result.affectedRows;
};

export const deleteComment = async (commentId, userId) => {
    const result = await executeQuery(
        `DELETE FROM comments
         WHERE comment_id = ? AND user_id = ?`,
        [commentId, userId]
    );

    return result.affectedRows;
};
