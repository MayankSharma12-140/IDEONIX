
import { executeQuery } from "../utils/database.js";

export const createPerson = async (personData) => {
    const {
        full_name,
        slug,
        profession,
        bio,
        profile_image_url
    } = personData;

    const sql = `
        INSERT INTO persons (
            full_name,
            slug,
            profession,
            bio,
            profile_image_url
        )
        VALUES (?, ?, ?, ?, ?)
    `;

    const result = await executeQuery(sql, [
        full_name,
        slug,
        profession || null,
        bio || null,
        profile_image_url || null
    ]);

    return result.insertId;
};

export const findPersonById = async (personId) => {
    const sql = `
        SELECT *
        FROM persons
        WHERE person_id = ?
        LIMIT 1
    `;

    const rows = await executeQuery(sql, [personId]);

    return rows[0] || null;
};

export const findPersonBySlug = async (slug) => {
    const sql = `
        SELECT *
        FROM persons
        WHERE slug = ?
        LIMIT 1
    `;

    const rows = await executeQuery(sql, [slug]);

    return rows[0] || null;
};

export const getAllPersons = async () => {
    const sql = `
        SELECT *
        FROM persons
        WHERE is_active = TRUE
        ORDER BY created_at DESC
    `;

    return await executeQuery(sql);
};

export const updatePerson = async (personId, personData) => {
    const {
        full_name,
        slug,
        profession,
        bio,
        profile_image_url
    } = personData;

    const sql = `
        UPDATE persons
        SET
            full_name = ?,
            slug = ?,
            profession = ?,
            bio = ?,
            profile_image_url = ?
        WHERE person_id = ?
    `;

    const result = await executeQuery(sql, [
        full_name,
        slug,
        profession || null,
        bio || null,
        profile_image_url || null,
        personId
    ]);

    return result.affectedRows;
};


export const deactivatePerson = async (personId) => {
    const result = await executeQuery(
        `UPDATE persons SET is_active = FALSE WHERE person_id = ?`,
        [personId]
    );

    return result.affectedRows;
};
