
import express from "express";

import {
    addCollection,
    getCollections,
    getCollection,
    editCollection,
    removeCollection,
    addIdea,
    getIdeas,
    removeIdea
} from "../controllers/collectionController.js";

const router = express.Router();

router.post("/", addCollection);

router.get("/user/:userId", getCollections);

router.get("/:userId/:collectionId", getCollection);

router.put("/:userId/:collectionId", editCollection);

router.patch("/:userId/:collectionId", editCollection);

router.delete("/:userId/:collectionId", removeCollection);

router.post("/:userId/:collectionId/ideas", addIdea);

router.get("/:userId/:collectionId/ideas", getIdeas);

router.delete(
    "/:userId/:collectionId/ideas/:ideaId",
    removeIdea
);

export default router;
