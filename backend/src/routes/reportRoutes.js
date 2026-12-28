
import express from "express";

import {
    addReport,
    getReport,
    getReports,
    getUserReports,
    getReportsByReportStatus,
    editReportStatus,
    removeReport
} from "../controllers/reportController.js";

const router = express.Router();

router.post("/", addReport);

router.get("/", getReports);

router.get("/user/:reporterId", getUserReports);

router.get("/status/:status", getReportsByReportStatus);

router.get("/:reportId", getReport);

router.patch("/:reportId/status", editReportStatus);

router.delete("/:reportId", removeReport);

export default router;
