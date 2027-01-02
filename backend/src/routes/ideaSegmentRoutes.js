
import express from "express";

import {
    linkIdeaSegment,
    getIdeaSegments,
    getSegmentIdeas,
    unlinkIdeaSegment
} from "../controllers/ideaSegmentController.js";

const router = express.Router();

router.post("/", linkIdeaSegment);

router.get("/idea/:ideaId", getIdeaSegments);

router.get("/segment/:segmentId", getSegmentIdeas);

router.delete("/:ideaId/:segmentId", unlinkIdeaSegment);

export default router;
