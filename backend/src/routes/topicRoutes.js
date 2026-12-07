
import express from "express";

import {
    addTopic,
    getTopics,
    getTopic,
    getTopicBySlug,
    editTopic,
    removeTopic,
    getIdeasForTopic,
    addIdeaToTopic,
    removeIdeaFromTopicController
} from "../controllers/topicController.js";

const router = express.Router();

router.post("/", addTopic);

router.get("/", getTopics);

router.get("/slug/:slug", getTopicBySlug);

router.get("/:topicId/ideas", getIdeasForTopic);

router.post("/:topicId/ideas", addIdeaToTopic);

router.delete(
    "/:topicId/ideas/:ideaId",
    removeIdeaFromTopicController
);

router.get("/:id", getTopic);

router.put("/:id", editTopic);

router.patch("/:id", editTopic);

router.delete("/:id", removeTopic);

export default router;
