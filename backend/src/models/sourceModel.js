
import { executeQuery } from "../utils/database.js";

export const createSource = async (sourceData) => {
    const {
        person_id,
        source_type,
        title,
        source_url,
        publisher,
        published_at
    } = sourceData;

    const sql = `
        INSERT INTO sources (
            person_id,
            source_type,
            title,
            source_url,
            publisher,
            published_at
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    const result = await executeQuery(sql, [
        person_id,
        source_type,
        title,
        source_url,
        publisher || null,
        published_at || null
    ]);

    return result.insertId;
};

export const findSourceById = async (sourceId) => {
    const sql = `
        SELECT *
        FROM sources
        WHERE source_id = ?
        LIMIT 1
    `;

    const rows = await executeQuery(sql, [sourceId]);

    return rows[0] || null;
};

export const findSourceByUrl = async (sourceUrl) => {
    const sql = `
        SELECT *
        FROM sources
        WHERE source_url = ?
        LIMIT 1
    `;

    const rows = await executeQuery(sql, [sourceUrl]);

    return rows[0] || null;
};

export const getSourcesByPerson = async (personId) => {
    const sql = `
        SELECT *
        FROM sources
        WHERE person_id = ?
        ORDER BY created_at DESC
    `;

    return await executeQuery(sql, [personId]);
};

export const getAllSources = async () => {
    const sql = `
        SELECT *
        FROM sources
        ORDER BY created_at DESC
    `;

    return await executeQuery(sql);
};

export const updateSource = async (sourceId, sourceData) => {
    const {
        person_id,
        source_type,
        title,
        source_url,
        publisher,
        published_at
    } = sourceData;

    const sql = `
        UPDATE sources
        SET
            person_id = ?,
            source_type = ?,
            title = ?,
            source_url = ?,
            publisher = ?,
            published_at = ?
        WHERE source_id = ?
    `;

    const result = await executeQuery(sql, [
        person_id,
        source_type,
        title,
        source_url,
        publisher || null,
        published_at || null,
        sourceId
    ]);

    return result.affectedRows;
};
