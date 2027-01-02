
import express from "express";

import {
    addContentTranslation,
    getContentTranslation,
    getContentTranslations,
    getTranslationsByContentId,
    editContentTranslation,
    removeContentTranslation
} from "../controllers/contentTranslationController.js";

const router = express.Router();

router.post("/", addContentTranslation);

router.get("/", getContentTranslations);

router.get("/content/:contentId", getTranslationsByContentId);

router.get("/:translationId", getContentTranslation);

router.patch("/:translationId", editContentTranslation);

router.delete("/:translationId", removeContentTranslation);

export default router;
