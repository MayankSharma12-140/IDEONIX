
import { executeQuery } from "../utils/database.js";

export const createContentTranslation = async (translationData) => {
    const {
        content_id,
        language_code,
        translated_title,
        translated_description,
        translated_transcript,
        translation_status
    } = translationData;

    const result = await executeQuery(
        `INSERT INTO content_translations
        (
            content_id,
            language_code,
            translated_title,
            translated_description,
            translated_transcript,
            translation_status
        )
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            content_id,
            language_code,
            translated_title ?? null,
            translated_description ?? null,
            translated_transcript ?? null,
            translation_status ?? "pending"
        ]
    );

    return result.insertId;
};

export const findContentTranslationById = async (translationId) => {
    const rows = await executeQuery(
        `SELECT * FROM content_translations
        WHERE translation_id = ?
        LIMIT 1`,
        [translationId]
    );

    return rows[0] || null;
};

export const getAllContentTranslations = async () => {
    return await executeQuery(
        `SELECT * FROM content_translations
        ORDER BY created_at DESC`
    );
};

export const getContentTranslationsByContentId = async (contentId) => {
    return await executeQuery(
        `SELECT * FROM content_translations
        WHERE content_id = ?
        ORDER BY created_at DESC`,
        [contentId]
    );
};

export const updateContentTranslation = async (translationId, translationData) => {
    const {
        language_code,
        translated_title,
        translated_description,
        translated_transcript,
        translation_status
    } = translationData;

    const result = await executeQuery(
        `UPDATE content_translations
        SET language_code = ?,
            translated_title = ?,
            translated_description = ?,
            translated_transcript = ?,
            translation_status = ?
        WHERE translation_id = ?`,
        [
            language_code,
            translated_title ?? null,
            translated_description ?? null,
            translated_transcript ?? null,
            translation_status,
            translationId
        ]
    );

    return result.affectedRows;
};

export const deleteContentTranslation = async (translationId) => {
    const result = await executeQuery(
        `DELETE FROM content_translations
        WHERE translation_id = ?`,
        [translationId]
    );

    return result.affectedRows;
};
