
import express from "express";

import {
    addContent,
    getContents,
    getContent,
    getContentsForSource,
    editContent,
    editContentStatus,
    removeContent
} from "../controllers/contentController.js";

const router = express.Router();

// Create content
router.post("/", addContent);

// Get all contents
router.get("/", getContents);

// Get contents belonging to a source
router.get("/source/:sourceId", getContentsForSource);

// Get content by ID
router.get("/:id", getContent);

// Replace content
router.put("/:id", editContent);

// Partially update content
router.patch("/:id", editContent);

// Update processing status
router.patch("/:id/status", editContentStatus);

// Delete content
router.delete("/:id", removeContent);

export default router;
