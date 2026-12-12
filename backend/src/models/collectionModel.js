
import { executeQuery } from "../utils/database.js";

export const createCollection = async (collectionData) => {
    const { user_id, collection_name, description, is_public } = collectionData;

    const result = await executeQuery(
        `INSERT INTO collections
         (user_id, collection_name, description, is_public)
         VALUES (?, ?, ?, ?)`,
        [
            user_id,
            collection_name,
            description || null,
            is_public ?? false
        ]
    );

    return result.insertId;
};

export const findCollectionById = async (collectionId, userId) => {
    const rows = await executeQuery(
        `SELECT * FROM collections
         WHERE collection_id = ? AND user_id = ?
         LIMIT 1`,
        [collectionId, userId]
    );

    return rows[0] || null;
};

export const getUserCollections = async (userId) => {
    return await executeQuery(
        `SELECT *
         FROM collections
         WHERE user_id = ?
         ORDER BY created_at DESC`,
        [userId]
    );
};

export const updateCollection = async (collectionId, userId, data) => {
    const { collection_name, description, is_public } = data;

    const result = await executeQuery(
        `UPDATE collections
         SET collection_name = ?,
             description = ?,
             is_public = ?
         WHERE collection_id = ? AND user_id = ?`,
        [
            collection_name,
            description ?? null,
            is_public ?? false,
            collectionId,
            userId
        ]
    );

    return result.affectedRows;
};

export const deleteCollection = async (collectionId, userId) => {
    const result = await executeQuery(
        `DELETE FROM collections
         WHERE collection_id = ? AND user_id = ?`,
        [collectionId, userId]
    );

    return result.affectedRows;
};

export const addIdeaToCollection = async (collectionId, ideaId) => {
    const result = await executeQuery(
        `INSERT INTO collection_ideas (collection_id, idea_id)
         VALUES (?, ?)`,
        [collectionId, ideaId]
    );

    return result.affectedRows;
};

export const findIdeaInCollection = async (collectionId, ideaId) => {
    const rows = await executeQuery(
        `SELECT *
         FROM collection_ideas
         WHERE collection_id = ? AND idea_id = ?
         LIMIT 1`,
        [collectionId, ideaId]
    );

    return rows[0] || null;
};

export const getCollectionIdeas = async (collectionId) => {
    return await executeQuery(
        `SELECT
            i.*,
            ci.added_at
         FROM collection_ideas ci
         INNER JOIN ideas i ON ci.idea_id = i.idea_id
         WHERE ci.collection_id = ?
         ORDER BY ci.added_at DESC`,
        [collectionId]
    );
};

export const removeIdeaFromCollection = async (collectionId, ideaId) => {
    const result = await executeQuery(
        `DELETE FROM collection_ideas
         WHERE collection_id = ? AND idea_id = ?`,
        [collectionId, ideaId]
    );

    return result.affectedRows;
};
