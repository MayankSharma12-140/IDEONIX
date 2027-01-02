
import { executeQuery } from "../utils/database.js";

export const addIdeaSegment = async (ideaId, segmentId) => {
    const result = await executeQuery(
        `INSERT INTO idea_segments (idea_id, segment_id)
         VALUES (?, ?)`,
        [ideaId, segmentId]
    );

    return result.affectedRows;
};

export const findIdeaSegment = async (ideaId, segmentId) => {
    const rows = await executeQuery(
        `SELECT * FROM idea_segments
         WHERE idea_id = ? AND segment_id = ?
         LIMIT 1`,
        [ideaId, segmentId]
    );

    return rows[0] || null;
};

export const getSegmentsByIdeaId = async (ideaId) => {
    return await executeQuery(
        `SELECT cs.*
         FROM idea_segments AS ins
         INNER JOIN content_segments AS cs
         ON ins.segment_id = cs.segment_id
         WHERE ins.idea_id = ?
         ORDER BY ins.created_at DESC`,
        [ideaId]
    );
};

export const getIdeasBySegmentId = async (segmentId) => {
    return await executeQuery(
        `SELECT i.*
         FROM idea_segments AS ins
         INNER JOIN ideas AS i
         ON ins.idea_id = i.idea_id
         WHERE ins.segment_id = ?
         ORDER BY ins.created_at DESC`,
        [segmentId]
    );
};

export const removeIdeaSegment = async (ideaId, segmentId) => {
    const result = await executeQuery(
        `DELETE FROM idea_segments
         WHERE idea_id = ? AND segment_id = ?`,
        [ideaId, segmentId]
    );

    return result.affectedRows;
};
