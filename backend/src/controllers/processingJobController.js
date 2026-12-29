
import {
    createProcessingJob,
    findProcessingJobById,
    getAllProcessingJobs,
    getProcessingJobsByUserId,
    getProcessingJobsByStatus,
    updateProcessingJobStatus,
    deleteProcessingJob
} from "../models/processingJobModel.js";

import { executeQuery } from "../utils/database.js";

const validStatuses = ["pending", "processing", "completed", "failed"];

export const addProcessingJob = async (req, res, next) => {
    try {
        const { user_id, content_id, job_type } = req.body;

        if (!user_id || !job_type || typeof job_type !== "string" || !job_type.trim()) {
            return res.status(400).json({
                success: false,
                message: "User ID and job type are required."
            });
        }

        if (job_type.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: "Job type cannot exceed 100 characters."
            });
        }

        const users = await executeQuery(
            "SELECT user_id FROM users WHERE user_id = ? LIMIT 1",
            [user_id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        if (content_id !== undefined && content_id !== null) {
            const contents = await executeQuery(
                "SELECT content_id FROM contents WHERE content_id = ? LIMIT 1",
                [content_id]
            );

            if (contents.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Content not found."
                });
            }
        }

        const jobId = await createProcessingJob({
            user_id,
            content_id,
            job_type: job_type.trim()
        });

        return res.status(201).json({
            success: true,
            message: "Processing job created successfully.",
            job_id: jobId
        });
    } catch (error) {
        next(error);
    }
};

export const getProcessingJob = async (req, res, next) => {
    try {
        const job = await findProcessingJobById(req.params.jobId);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Processing job not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: job
        });
    } catch (error) {
        next(error);
    }
};

export const getProcessingJobs = async (req, res, next) => {
    try {
        const jobs = await getAllProcessingJobs();

        return res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });
    } catch (error) {
        next(error);
    }
};

export const getUserProcessingJobs = async (req, res, next) => {
    try {
        const jobs = await getProcessingJobsByUserId(req.params.userId);

        return res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });
    } catch (error) {
        next(error);
    }
};

export const getJobsByStatus = async (req, res, next) => {
    try {
        const { status } = req.params;

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid processing job status."
            });
        }

        const jobs = await getProcessingJobsByStatus(status);

        return res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });
    } catch (error) {
        next(error);
    }
};

export const editProcessingJobStatus = async (req, res, next) => {
    try {
        const { status, error_message } = req.body;
        const { jobId } = req.params;

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid processing job status."
            });
        }

        if (error_message !== undefined && error_message !== null && typeof error_message !== "string") {
            return res.status(400).json({
                success: false,
                message: "Error message must be a string or null."
            });
        }

        const job = await findProcessingJobById(jobId);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Processing job not found."
            });
        }

        await updateProcessingJobStatus(
            jobId,
            status,
            error_message ?? null
        );

        return res.status(200).json({
            success: true,
            message: "Processing job status updated successfully."
        });
    } catch (error) {
        next(error);
    }
};

export const removeProcessingJob = async (req, res, next) => {
    try {
        const job = await findProcessingJobById(req.params.jobId);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Processing job not found."
            });
        }

        await deleteProcessingJob(req.params.jobId);

        return res.status(200).json({
            success: true,
            message: "Processing job deleted successfully."
        });
    } catch (error) {
        next(error);
    }
};
