
import express from "express";

import {
    addNotification,
    getNotification,
    getNotifications,
    getUnread,
    markAsRead,
    markAllAsRead,
    removeNotification
} from "../controllers/notificationController.js";

const router = express.Router();

router.post("/", addNotification);

router.get("/user/:userId", getNotifications);

router.get("/user/:userId/unread", getUnread);

router.patch("/user/:userId/read-all", markAllAsRead);

router.get("/:userId/:notificationId", getNotification);

router.patch("/:userId/:notificationId/read", markAsRead);

router.delete("/:userId/:notificationId", removeNotification);

export default router;
