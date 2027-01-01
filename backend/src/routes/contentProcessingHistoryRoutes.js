
import express from "express";

import {
    addProcessingHistory,
    getProcessingHistory,
    getProcessingHistories,
    getHistoryByContentId,
    getHistoryByStatus,
    editProcessingHistoryStatus,
    removeProcessingHistory
} from "../controllers/contentProcessingHistoryController.js";

const router = express.Router();

router.post("/", addProcessingHistory);

router.get("/", getProcessingHistories);

router.get("/content/:contentId", getHistoryByContentId);

router.get("/status/:status", getHistoryByStatus);

router.get("/:historyId", getProcessingHistory);

router.patch("/:historyId/status", editProcessingHistoryStatus);

router.delete("/:historyId", removeProcessingHistory);

export default router;
