
import { executeQuery } from "../utils/database.js";

export const createContentDuplicate = async (duplicateData) => {
    const {
        content_id_1,
        content_id_2,
        similarity_score,
        detection_method,
        review_status,
        reviewed_by
    } = duplicateData;

    const result = await executeQuery(
        `INSERT INTO content_duplicates
        (content_id_1, content_id_2, similarity_score, detection_method, review_status, reviewed_by)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            content_id_1,
            content_id_2,
            similarity_score ?? null,
            detection_method ?? null,
            review_status ?? "pending",
            reviewed_by ?? null
        ]
    );

    return result.insertId;
};

export const findContentDuplicateById = async (duplicateId) => {
    const rows = await executeQuery(
        `SELECT * FROM content_duplicates
        WHERE duplicate_id = ?
        LIMIT 1`,
        [duplicateId]
    );

    return rows[0] || null;
};

export const getAllContentDuplicates = async () => {
    return await executeQuery(
        `SELECT * FROM content_duplicates
        ORDER BY created_at DESC`
    );
};

export const getContentDuplicatesByStatus = async (status) => {
    return await executeQuery(
        `SELECT * FROM content_duplicates
        WHERE review_status = ?
        ORDER BY created_at DESC`,
        [status]
    );
};

export const updateContentDuplicateStatus = async (
    duplicateId,
    reviewStatus,
    reviewedBy
) => {
    return await executeQuery(
        `UPDATE content_duplicates
        SET review_status = ?, reviewed_by = ?, reviewed_at = NOW()
        WHERE duplicate_id = ?`,
        [reviewStatus, reviewedBy ?? null, duplicateId]
    );
};

export const deleteContentDuplicate = async (duplicateId) => {
    const result = await executeQuery(
        `DELETE FROM content_duplicates
        WHERE duplicate_id = ?`,
        [duplicateId]
    );

    return result.affectedRows;
};
