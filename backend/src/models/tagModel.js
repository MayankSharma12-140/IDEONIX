
import { executeQuery } from "../utils/database.js";

export const createTag = async (tagName) => {
    const result = await executeQuery(
        `INSERT INTO tags (tag_name) VALUES (?)`,
        [tagName]
    );

    return result.insertId;
};

export const findTagById = async (tagId) => {
    const rows = await executeQuery(
        `SELECT * FROM tags WHERE tag_id = ? LIMIT 1`,
        [tagId]
    );

    return rows[0] || null;
};

export const findTagByName = async (tagName) => {
    const rows = await executeQuery(
        `SELECT * FROM tags WHERE tag_name = ? LIMIT 1`,
        [tagName]
    );

    return rows[0] || null;
};

export const getAllTags = async () => {
    return await executeQuery(
        `SELECT * FROM tags ORDER BY tag_name ASC`
    );
};

export const updateTag = async (tagId, tagName) => {
    const result = await executeQuery(
        `UPDATE tags SET tag_name = ? WHERE tag_id = ?`,
        [tagName, tagId]
    );

    return result.affectedRows;
};

export const deleteTag = async (tagId) => {
    const result = await executeQuery(
        `DELETE FROM tags WHERE tag_id = ?`,
        [tagId]
    );

    return result.affectedRows;
};

export const getTagsByContentId = async (contentId) => {
    return await executeQuery(
        `SELECT t.*
         FROM tags t
         INNER JOIN content_tags ct
         ON t.tag_id = ct.tag_id
         WHERE ct.content_id = ?
         ORDER BY t.tag_name ASC`,
        [contentId]
    );
};

export const assignTagToContent = async (contentId, tagId) => {
    const result = await executeQuery(
        `INSERT INTO content_tags (content_id, tag_id)
         VALUES (?, ?)`,
        [contentId, tagId]
    );

    return result.affectedRows;
};

export const removeTagFromContent = async (contentId, tagId) => {
    const result = await executeQuery(
        `DELETE FROM content_tags
         WHERE content_id = ? AND tag_id = ?`,
        [contentId, tagId]
    );

    return result.affectedRows;
};
