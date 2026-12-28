
import { executeQuery } from "../utils/database.js";

import {
    createReport,
    findReportById,
    getReportsByReporterId,
    getAllReports,
    getReportsByStatus,
    updateReportStatus,
    deleteReport
} from "../models/reportModel.js";

const validTypes = ["idea", "comment", "content", "user"];
const validStatuses = ["pending", "reviewed", "resolved", "rejected"];

const targetTables = {
    idea: { table: "ideas", id: "idea_id" },
    comment: { table: "comments", id: "comment_id" },
    content: { table: "contents", id: "content_id" },
    user: { table: "users", id: "user_id" }
};

export const addReport = async (req, res, next) => {
    try {
        const {
            reporter_id,
            reported_type,
            reported_id,
            reason,
            description
        } = req.body;

        if (
            !reporter_id ||
            !reported_id ||
            !validTypes.includes(reported_type) ||
            typeof reason !== "string" ||
            !reason.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Reporter ID, valid reported type, reported ID and reason are required."
            });
        }

        if (reason.trim().length > 255) {
            return res.status(400).json({
                success: false,
                message: "Reason cannot exceed 255 characters."
            });
        }

        if (
            description !== undefined &&
            description !== null &&
            typeof description !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Description must be a string."
            });
        }

        const users = await executeQuery(
            `SELECT user_id FROM users WHERE user_id = ? LIMIT 1`,
            [reporter_id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Reporting user not found."
            });
        }

        const target = targetTables[reported_type];

        const targets = await executeQuery(
            `SELECT ${target.id} FROM ${target.table}
             WHERE ${target.id} = ?
             LIMIT 1`,
            [reported_id]
        );

        if (targets.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Reported item not found."
            });
        }

        const reportId = await createReport({
            reporter_id,
            reported_type,
            reported_id,
            reason: reason.trim(),
            description
        });

        const report = await findReportById(reportId);

        return res.status(201).json({
            success: true,
            message: "Report submitted successfully.",
            data: report
        });

    } catch (error) {
        next(error);
    }
};

export const getReport = async (req, res, next) => {
    try {
        const { reportId } = req.params;
        const report = await findReportById(reportId);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: report
        });

    } catch (error) {
        next(error);
    }
};

export const getReports = async (req, res, next) => {
    try {
        const reports = await getAllReports();

        return res.status(200).json({
            success: true,
            count: reports.length,
            data: reports
        });

    } catch (error) {
        next(error);
    }
};

export const getUserReports = async (req, res, next) => {
    try {
        const { reporterId } = req.params;

        const users = await executeQuery(
            `SELECT user_id FROM users WHERE user_id = ? LIMIT 1`,
            [reporterId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const reports = await getReportsByReporterId(reporterId);

        return res.status(200).json({
            success: true,
            count: reports.length,
            data: reports
        });

    } catch (error) {
        next(error);
    }
};

export const getReportsByReportStatus = async (req, res, next) => {
    try {
        const { status } = req.params;

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid report status."
            });
        }

        const reports = await getReportsByStatus(status);

        return res.status(200).json({
            success: true,
            count: reports.length,
            data: reports
        });

    } catch (error) {
        next(error);
    }
};

export const editReportStatus = async (req, res, next) => {
    try {
        const { reportId } = req.params;
        const { status } = req.body;

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid report status."
            });
        }

        const report = await findReportById(reportId);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found."
            });
        }

        await updateReportStatus(reportId, status);

        const updatedReport = await findReportById(reportId);

        return res.status(200).json({
            success: true,
            message: "Report status updated successfully.",
            data: updatedReport
        });

    } catch (error) {
        next(error);
    }
};

export const removeReport = async (req, res, next) => {
    try {
        const { reportId } = req.params;
        const report = await findReportById(reportId);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found."
            });
        }

        await deleteReport(reportId);

        return res.status(200).json({
            success: true,
            message: "Report deleted successfully."
        });

    } catch (error) {
        next(error);
    }
};
