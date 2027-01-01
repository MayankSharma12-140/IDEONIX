
import express from "express";

import {
    addQualityCheck,
    getQualityCheck,
    getQualityChecks,
    getChecksByContentId,
    getChecksByStatus,
    editQualityCheck,
    removeQualityCheck
} from "../controllers/contentQualityCheckController.js";

const router = express.Router();

router.post("/", addQualityCheck);

router.get("/", getQualityChecks);

router.get("/content/:contentId", getChecksByContentId);

router.get("/status/:status", getChecksByStatus);

router.get("/:checkId", getQualityCheck);

router.patch("/:checkId", editQualityCheck);

router.delete("/:checkId", removeQualityCheck);

export default router;
