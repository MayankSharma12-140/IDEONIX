
import pool from "../config/db.js";

export const getHealth = async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT DATABASE() AS database_name, 1 AS connection_test");

        res.status(200).json({
            success: true,
            application: "IDEONIX",
            message: "Backend and database are running",
            database: rows[0].database_name,
            databaseConnected: rows[0].connection_test === 1,
            environment: process.env.NODE_ENV,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error("Database health check failed:", error.message);

        res.status(503).json({
            success: false,
            application: "IDEONIX",
            message: "Backend is running, but database connection failed",
            databaseConnected: false
        });
    }
};
