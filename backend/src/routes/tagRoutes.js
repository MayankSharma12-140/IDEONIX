
import express from "express";

import {
    addTag,
    getTags,
    getTag,
    editTag,
    removeTag,
    getContentTags,
    addTagToContent,
    removeTagFromContentController
} from "../controllers/tagController.js";

const router = express.Router();

router.post("/", addTag);

router.get("/", getTags);

router.get("/:id", getTag);

router.put("/:id", editTag);

router.patch("/:id", editTag);

router.delete("/:id", removeTag);

router.get("/content/:contentId", getContentTags);

router.post("/content/:contentId", addTagToContent);

router.delete(
    "/content/:contentId/:tagId",
    removeTagFromContentController
);

export default router;
