
import express from "express";

import {
    addContentDuplicate,
    getContentDuplicate,
    getContentDuplicates,
    getDuplicatesByStatus,
    editContentDuplicateStatus,
    removeContentDuplicate
} from "../controllers/contentDuplicateController.js";

const router = express.Router();

router.post("/", addContentDuplicate);

router.get("/", getContentDuplicates);

router.get("/status/:status", getDuplicatesByStatus);

router.get("/:duplicateId", getContentDuplicate);

router.patch("/:duplicateId/status", editContentDuplicateStatus);

router.delete("/:duplicateId", removeContentDuplicate);

export default router;
