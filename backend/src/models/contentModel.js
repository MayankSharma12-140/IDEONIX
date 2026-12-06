
import { executeQuery } from "../utils/database.js";

export const createContent = async (contentData) => {
    const {
        source_id,
        content_title,
        content_type,
        description,
        transcript,
        language,
        duration_seconds,
        thumbnail_url,
        published_at
    } = contentData;

    const sql = `
        INSERT INTO contents (
            source_id,
            content_title,
            content_type,
            description,
            transcript,
            language,
            duration_seconds,
            thumbnail_url,
            published_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const result = await executeQuery(sql, [
        source_id,
        content_title,
        content_type,
        description || null,
        transcript || null,
        language || "English",
        duration_seconds ?? null,
        thumbnail_url || null,
        published_at || null
    ]);

    return result.insertId;
};

export const findContentById = async (contentId) => {
    const rows = await executeQuery(
        `SELECT * FROM contents WHERE content_id = ? LIMIT 1`,
        [contentId]
    );

    return rows[0] || null;
};

export const getAllContents = async () => {
    return await executeQuery(`
        SELECT *
        FROM contents
        ORDER BY created_at DESC
    `);
};

export const getContentsBySource = async (sourceId) => {
    return await executeQuery(
        `SELECT * FROM contents WHERE source_id = ? ORDER BY created_at DESC`,
        [sourceId]
    );
};

export const updateContent = async (contentId, contentData) => {
    const {
        content_title,
        content_type,
        description,
        transcript,
        language,
        duration_seconds,
        thumbnail_url,
        published_at
    } = contentData;

    const sql = `
        UPDATE contents
        SET
            content_title = ?,
            content_type = ?,
            description = ?,
            transcript = ?,
            language = ?,
            duration_seconds = ?,
            thumbnail_url = ?,
            published_at = ?
        WHERE content_id = ?
    `;

    const result = await executeQuery(sql, [
        content_title,
        content_type,
        description ?? null,
        transcript ?? null,
        language || "English",
        duration_seconds ?? null,
        thumbnail_url ?? null,
        published_at ?? null,
        contentId
    ]);

    return result.affectedRows;
};

export const updateContentStatus = async (contentId, status) => {
    const result = await executeQuery(
        `UPDATE contents SET processing_status = ? WHERE content_id = ?`,
        [status, contentId]
    );

    return result.affectedRows;
};

export const deleteContent = async (contentId) => {
    const result = await executeQuery(
        `DELETE FROM contents WHERE content_id = ?`,
        [contentId]
    );

    return result.affectedRows;
};
