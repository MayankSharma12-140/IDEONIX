
import { executeQuery } from "../utils/database.js";

export const createBookmark = async (userId, ideaId) => {
    const result = await executeQuery(
        `INSERT INTO bookmarks (user_id, idea_id)
         VALUES (?, ?)`,
        [userId, ideaId]
    );

    return result.insertId;
};

export const findBookmark = async (userId, ideaId) => {
    const rows = await executeQuery(
        `SELECT * FROM bookmarks
         WHERE user_id = ? AND idea_id = ?
         LIMIT 1`,
        [userId, ideaId]
    );

    return rows[0] || null;
};

export const findBookmarkById = async (bookmarkId, userId) => {
    const rows = await executeQuery(
        `SELECT * FROM bookmarks
         WHERE bookmark_id = ? AND user_id = ?
         LIMIT 1`,
        [bookmarkId, userId]
    );

    return rows[0] || null;
};

export const getUserBookmarks = async (userId) => {
    return await executeQuery(
        `SELECT
            b.bookmark_id,
            b.user_id,
            b.idea_id,
            b.created_at,
            i.idea_title,
            i.idea_text,
            i.category
         FROM bookmarks b
         INNER JOIN ideas i ON b.idea_id = i.idea_id
         WHERE b.user_id = ?
         ORDER BY b.created_at DESC`,
        [userId]
    );
};

export const deleteBookmark = async (bookmarkId, userId) => {
    const result = await executeQuery(
        `DELETE FROM bookmarks
         WHERE bookmark_id = ? AND user_id = ?`,
        [bookmarkId, userId]
    );

    return result.affectedRows;
};
