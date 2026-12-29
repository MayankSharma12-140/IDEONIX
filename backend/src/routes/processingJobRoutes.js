
import express from "express";

import {
    addProcessingJob,
    getProcessingJob,
    getProcessingJobs,
    getUserProcessingJobs,
    getJobsByStatus,
    editProcessingJobStatus,
    removeProcessingJob
} from "../controllers/processingJobController.js";

const router = express.Router();

router.post("/", addProcessingJob);

router.get("/", getProcessingJobs);

router.get("/user/:userId", getUserProcessingJobs);

router.get("/status/:status", getJobsByStatus);

router.get("/:jobId", getProcessingJob);

router.patch("/:jobId/status", editProcessingJobStatus);

router.delete("/:jobId", removeProcessingJob);

export default router;
