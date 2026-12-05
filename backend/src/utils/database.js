import pool from "../config/db.js";

export const executeQuery = async (sql, params = []) => {
    try {
        const [rows] = await pool.execute(sql, params);
        return rows;
    } catch (error) {
        console.error("Database query error:", error.message);
        throw error;
    }
};