
import express from "express";

import {
    addBookmark,
    getBookmarks,
    getBookmark,
    removeBookmark
} from "../controllers/bookmarkController.js";

const router = express.Router();

router.post("/", addBookmark);

router.get("/user/:userId", getBookmarks);

router.get("/:userId/:bookmarkId", getBookmark);

router.delete("/:userId/:bookmarkId", removeBookmark);

export default router;
