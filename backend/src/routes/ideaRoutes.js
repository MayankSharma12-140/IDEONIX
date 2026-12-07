
import express from "express";

import {
    addIdea,
    getIdeas,
    getIdea,
    getIdeasForContent,
    editIdea,
    removeIdea
} from "../controllers/ideaController.js";

const router = express.Router();

router.post("/", addIdea);

router.get("/", getIdeas);

router.get("/content/:contentId", getIdeasForContent);

router.get("/:id", getIdea);

router.put("/:id", editIdea);

router.patch("/:id", editIdea);

router.delete("/:id", removeIdea);

export default router;
