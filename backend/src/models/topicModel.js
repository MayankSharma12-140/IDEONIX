
import { executeQuery } from "../utils/database.js";

export const createTopic = async (topicData) => {
    const { topic_name, slug, description } = topicData;

    const sql = `
        INSERT INTO topics (
            topic_name,
            slug,
            description
        )
        VALUES (?, ?, ?)
    `;

    const result = await executeQuery(sql, [
        topic_name,
        slug,
        description || null
    ]);

    return result.insertId;
};

export const findTopicById = async (topicId) => {
    const rows = await executeQuery(
        `SELECT * FROM topics WHERE topic_id = ? LIMIT 1`,
        [topicId]
    );

    return rows[0] || null;
};

export const findTopicBySlug = async (slug) => {
    const rows = await executeQuery(
        `SELECT * FROM topics WHERE slug = ? LIMIT 1`,
        [slug]
    );

    return rows[0] || null;
};

export const getAllTopics = async () => {
    return await executeQuery(`
        SELECT * FROM topics
        ORDER BY created_at DESC
    `);
};

export const updateTopic = async (topicId, topicData) => {
    const { topic_name, slug, description } = topicData;

    const result = await executeQuery(
        `
            UPDATE topics
            SET
                topic_name = ?,
                slug = ?,
                description = ?
            WHERE topic_id = ?
        `,
        [topic_name, slug, description ?? null, topicId]
    );

    return result.affectedRows;
};

export const deleteTopic = async (topicId) => {
    const result = await executeQuery(
        `DELETE FROM topics WHERE topic_id = ?`,
        [topicId]
    );

    return result.affectedRows;
};

export const getIdeasByTopicId = async (topicId) => {
    return await executeQuery(
        `
            SELECT i.*
            FROM ideas i
            INNER JOIN idea_topics it
                ON i.idea_id = it.idea_id
            WHERE it.topic_id = ?
            ORDER BY i.created_at DESC
        `,
        [topicId]
    );
};

export const assignIdeaToTopic = async (ideaId, topicId) => {
    const result = await executeQuery(
        `
            INSERT INTO idea_topics (idea_id, topic_id)
            VALUES (?, ?)
        `,
        [ideaId, topicId]
    );

    return result.affectedRows;
};

export const removeIdeaFromTopic = async (ideaId, topicId) => {
    const result = await executeQuery(
        `
            DELETE FROM idea_topics
            WHERE idea_id = ? AND topic_id = ?
        `,
        [ideaId, topicId]
    );

    return result.affectedRows;
};
