
import { executeQuery } from "../utils/database.js";

import {
    createBookmark,
    findBookmark,
    findBookmarkById,
    getUserBookmarks,
    deleteBookmark
} from "../models/bookmarkModel.js";

export const addBookmark = async (req, res, next) => {
    try {
        const { user_id, idea_id } = req.body;

        if (!user_id || !idea_id) {
            return res.status(400).json({
                success: false,
                message: "User ID and Idea ID are required."
            });
        }

        const users = await executeQuery(
            `SELECT user_id FROM users WHERE user_id = ? LIMIT 1`,
            [user_id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const ideas = await executeQuery(
            `SELECT idea_id FROM ideas WHERE idea_id = ? LIMIT 1`,
            [idea_id]
        );

        if (ideas.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Idea not found."
            });
        }

        const existingBookmark = await findBookmark(user_id, idea_id);

        if (existingBookmark) {
            return res.status(409).json({
                success: false,
                message: "This idea is already bookmarked."
            });
        }

        const bookmarkId = await createBookmark(user_id, idea_id);

        const bookmark = await findBookmarkById(bookmarkId, user_id);

        return res.status(201).json({
            success: true,
            message: "Bookmark created successfully.",
            data: bookmark
        });

    } catch (error) {
        next(error);
    }
};

export const getBookmarks = async (req, res, next) => {
    try {
        const { userId } = req.params;

        const users = await executeQuery(
            `SELECT user_id FROM users WHERE user_id = ? LIMIT 1`,
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const bookmarks = await getUserBookmarks(userId);

        return res.status(200).json({
            success: true,
            count: bookmarks.length,
            data: bookmarks
        });

    } catch (error) {
        next(error);
    }
};

export const getBookmark = async (req, res, next) => {
    try {
        const { userId, bookmarkId } = req.params;

        const bookmark = await findBookmarkById(bookmarkId, userId);

        if (!bookmark) {
            return res.status(404).json({
                success: false,
                message: "Bookmark not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: bookmark
        });

    } catch (error) {
        next(error);
    }
};

export const removeBookmark = async (req, res, next) => {
    try {
        const { userId, bookmarkId } = req.params;

        const bookmark = await findBookmarkById(bookmarkId, userId);

        if (!bookmark) {
            return res.status(404).json({
                success: false,
                message: "Bookmark not found."
            });
        }

        await deleteBookmark(bookmarkId, userId);

        return res.status(200).json({
            success: true,
            message: "Bookmark removed successfully."
        });

    } catch (error) {
        next(error);
    }
};
