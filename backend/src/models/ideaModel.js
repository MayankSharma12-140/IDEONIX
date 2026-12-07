
import { executeQuery } from "../utils/database.js";

export const createIdea = async (ideaData) => {
    const {
        content_id,
        idea_title,
        idea_text,
        explanation,
        category,
        keywords,
        confidence_score
    } = ideaData;

    const sql = `
        INSERT INTO ideas (
            content_id,
            idea_title,
            idea_text,
            explanation,
            category,
            keywords,
            confidence_score
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const result = await executeQuery(sql, [
        content_id,
        idea_title,
        idea_text,
        explanation || null,
        category || null,
        keywords ? JSON.stringify(keywords) : null,
        confidence_score ?? null
    ]);

    return result.insertId;
};

export const findIdeaById = async (ideaId) => {
    const sql = `
        SELECT *
        FROM ideas
        WHERE idea_id = ?
        LIMIT 1
    `;

    const rows = await executeQuery(sql, [ideaId]);

    return rows[0] || null;
};

export const getAllIdeas = async () => {
    const sql = `
        SELECT *
        FROM ideas
        ORDER BY created_at DESC
    `;

    return await executeQuery(sql);
};

export const getIdeasByContentId = async (contentId) => {
    const sql = `
        SELECT *
        FROM ideas
        WHERE content_id = ?
        ORDER BY created_at DESC
    `;

    return await executeQuery(sql, [contentId]);
};

export const updateIdea = async (ideaId, ideaData) => {
    const {
        content_id,
        idea_title,
        idea_text,
        explanation,
        category,
        keywords,
        confidence_score
    } = ideaData;

    const sql = `
        UPDATE ideas
        SET
            content_id = ?,
            idea_title = ?,
            idea_text = ?,
            explanation = ?,
            category = ?,
            keywords = ?,
            confidence_score = ?
        WHERE idea_id = ?
    `;

    const result = await executeQuery(sql, [
        content_id,
        idea_title,
        idea_text,
        explanation || null,
        category || null,
        keywords ? JSON.stringify(keywords) : null,
        confidence_score ?? null,
        ideaId
    ]);

    return result.affectedRows;
};

export const deleteIdea = async (ideaId) => {
    const result = await executeQuery(
        `DELETE FROM ideas WHERE idea_id = ?`,
        [ideaId]
    );

    return result.affectedRows;
};
