
import express from "express";

import {
    addContentSegment,
    getContentSegment,
    getContentSegments,
    getSegmentsByContentId,
    editContentSegment,
    removeContentSegment
} from "../controllers/contentSegmentController.js";

const router = express.Router();

router.post("/", addContentSegment);

router.get("/", getContentSegments);

router.get("/content/:contentId", getSegmentsByContentId);

router.get("/:segmentId", getContentSegment);

router.patch("/:segmentId", editContentSegment);

router.delete("/:segmentId", removeContentSegment);

export default router;
