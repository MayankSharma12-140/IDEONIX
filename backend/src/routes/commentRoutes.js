
import express from "express";

import {
    addComment,
    getComment,
    getIdeaComments,
    getUserComments,
    editComment,
    removeComment
} from "../controllers/commentController.js";

const router = express.Router();

router.post("/", addComment);

router.get("/idea/:ideaId", getIdeaComments);

router.get("/user/:userId", getUserComments);

router.get("/:commentId", getComment);

router.put("/:userId/:commentId", editComment);

router.patch("/:userId/:commentId", editComment);

router.delete("/:userId/:commentId", removeComment);

export default router;
