
import { executeQuery } from "../utils/database.js";

export const createContentSegment = async (segmentData) => {
    const {
        content_id,
        segment_index,
        start_seconds,
        end_seconds,
        speaker_label,
        segment_text
    } = segmentData;

    const result = await executeQuery(
        `INSERT INTO content_segments
        (content_id, segment_index, start_seconds, end_seconds, speaker_label, segment_text)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            content_id,
            segment_index,
            start_seconds,
            end_seconds,
            speaker_label ?? null,
            segment_text
        ]
    );

    return result.insertId;
};

export const findContentSegmentById = async (segmentId) => {
    const rows = await executeQuery(
        `SELECT * FROM content_segments
        WHERE segment_id = ?
        LIMIT 1`,
        [segmentId]
    );

    return rows[0] || null;
};

export const getAllContentSegments = async () => {
    return await executeQuery(
        `SELECT * FROM content_segments
        ORDER BY content_id, segment_index`
    );
};

export const getContentSegmentsByContentId = async (contentId) => {
    return await executeQuery(
        `SELECT * FROM content_segments
        WHERE content_id = ?
        ORDER BY segment_index`,
        [contentId]
    );
};

export const updateContentSegment = async (segmentId, segmentData) => {
    const {
        segment_index,
        start_seconds,
        end_seconds,
        speaker_label,
        segment_text
    } = segmentData;

    const result = await executeQuery(
        `UPDATE content_segments
        SET segment_index = ?,
            start_seconds = ?,
            end_seconds = ?,
            speaker_label = ?,
            segment_text = ?
        WHERE segment_id = ?`,
        [
            segment_index,
            start_seconds,
            end_seconds,
            speaker_label ?? null,
            segment_text,
            segmentId
        ]
    );

    return result.affectedRows;
};

export const deleteContentSegment = async (segmentId) => {
    const result = await executeQuery(
        `DELETE FROM content_segments
        WHERE segment_id = ?`,
        [segmentId]
    );

    return result.affectedRows;
};
