
import express from "express";

import {
    addActivityLog,
    getActivityLog,
    getActivityLogs,
    getUserActivityLogs,
    getLogsByActionType,
    removeActivityLog
} from "../controllers/activityLogController.js";

const router = express.Router();

router.post("/", addActivityLog);

router.get("/", getActivityLogs);

router.get("/user/:userId", getUserActivityLogs);

router.get("/action/:actionType", getLogsByActionType);

router.get("/:logId", getActivityLog);

router.delete("/:logId", removeActivityLog);

export default router;
