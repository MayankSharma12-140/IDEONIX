
import {
    createProcessingHistory,
    findProcessingHistoryById,
    getAllProcessingHistory,
    getProcessingHistoryByContentId,
    getProcessingHistoryByStatus,
    updateProcessingHistoryStatus,
    deleteProcessingHistory
} from "../models/contentProcessingHistoryModel.js";

import { executeQuery } from "../utils/database.js";

const validProcessingTypes = [
    "transcription",
    "summarization",
    "idea_extraction",
    "translation"
];

const validStatuses = [
    "pending",
    "processing",
    "completed",
    "failed"
];

export const addProcessingHistory = async (req, res, next) => {
    try {
        const {
            content_id,
            processing_job_id,
            processing_type,
            model_name,
            processing_status,
            input_tokens,
            output_tokens,
            processing_duration_ms,
            error_message,
            started_at,
            completed_at
        } = req.body;

        if (!content_id || !processing_type) {
            return res.status(400).json({
                message: "Content ID and processing type are required."
            });
        }

        if (!validProcessingTypes.includes(processing_type)) {
            return res.status(400).json({
                message: "Invalid processing type."
            });
        }

        if (
            processing_status !== undefined &&
            !validStatuses.includes(processing_status)
        ) {
            return res.status(400).json({
                message: "Invalid processing status."
            });
        }

        const numericFields = {
            input_tokens,
            output_tokens,
            processing_duration_ms
        };

        for (const [field, value] of Object.entries(numericFields)) {
            if (
                value !== undefined &&
                value !== null &&
                (!Number.isSafeInteger(Number(value)) || Number(value) < 0)
            ) {
                return res.status(400).json({
                    message: `${field} must be a non-negative integer.`
                });
            }
        }

        const contents = await executeQuery(
            "SELECT content_id FROM contents WHERE content_id = ?",
            [content_id]
        );

        if (contents.length === 0) {
            return res.status(404).json({
                message: "Content not found."
            });
        }

        if (processing_job_id !== undefined && processing_job_id !== null) {
            const jobs = await executeQuery(
                "SELECT job_id FROM processing_jobs WHERE job_id = ?",
                [processing_job_id]
            );

            if (jobs.length === 0) {
                return res.status(404).json({
                    message: "Processing job not found."
                });
            }
        }

        const historyId = await createProcessingHistory({
            content_id,
            processing_job_id,
            processing_type,
            model_name,
            processing_status,
            input_tokens,
            output_tokens,
            processing_duration_ms,
            error_message,
            started_at,
            completed_at
        });

        return res.status(201).json({
            message: "Processing history created successfully.",
            history_id: historyId
        });
    } catch (error) {
        next(error);
    }
};

export const getProcessingHistory = async (req, res, next) => {
    try {
        const history = await findProcessingHistoryById(req.params.historyId);

        if (!history) {
            return res.status(404).json({
                message: "Processing history not found."
            });
        }

        return res.status(200).json(history);
    } catch (error) {
        next(error);
    }
};

export const getProcessingHistories = async (req, res, next) => {
    try {
        const histories = await getAllProcessingHistory();

        return res.status(200).json(histories);
    } catch (error) {
        next(error);
    }
};

export const getHistoryByContentId = async (req, res, next) => {
    try {
        const histories = await getProcessingHistoryByContentId(
            req.params.contentId
        );

        return res.status(200).json(histories);
    } catch (error) {
        next(error);
    }
};

export const getHistoryByStatus = async (req, res, next) => {
    try {
        const { status } = req.params;

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid processing status."
            });
        }

        const histories = await getProcessingHistoryByStatus(status);

        return res.status(200).json(histories);
    } catch (error) {
        next(error);
    }
};

export const editProcessingHistoryStatus = async (req, res, next) => {
    try {
        const { processing_status, error_message } = req.body;
        const { historyId } = req.params;

        if (!validStatuses.includes(processing_status)) {
            return res.status(400).json({
                message: "Invalid processing status."
            });
        }

        const history = await findProcessingHistoryById(historyId);

        if (!history) {
            return res.status(404).json({
                message: "Processing history not found."
            });
        }

        await updateProcessingHistoryStatus(
            historyId,
            processing_status,
            error_message ?? null
        );

        return res.status(200).json({
            message: "Processing history status updated successfully."
        });
    } catch (error) {
        next(error);
    }
};

export const removeProcessingHistory = async (req, res, next) => {
    try {
        const deleted = await deleteProcessingHistory(req.params.historyId);

        if (!deleted) {
            return res.status(404).json({
                message: "Processing history not found."
            });
        }

        return res.status(200).json({
            message: "Processing history deleted successfully."
        });
    } catch (error) {
        next(error);
    }
};
