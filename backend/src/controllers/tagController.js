
import { executeQuery } from "../utils/database.js";

import {
    createTag,
    findTagById,
    findTagByName,
    getAllTags,
    updateTag,
    deleteTag,
    getTagsByContentId,
    assignTagToContent,
    removeTagFromContent
} from "../models/tagModel.js";

export const addTag = async (req, res) => {
    try {
        const tagName = req.body.tag_name?.trim();

        if (!tagName) {
            return res.status(400).json({
                success: false,
                message: "Tag name is required."
            });
        }

        if (tagName.length > 100) {
            return res.status(400).json({
                success: false,
                message: "Tag name cannot exceed 100 characters."
            });
        }

        const existingTag = await findTagByName(tagName);

        if (existingTag) {
            return res.status(409).json({
                success: false,
                message: "Tag already exists."
            });
        }

        const tagId = await createTag(tagName);
        const newTag = await findTagById(tagId);

        return res.status(201).json({
            success: true,
            message: "Tag created successfully.",
            data: newTag
        });
    } catch (error) {
        console.error("Add tag error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to create tag."
        });
    }
};

export const getTags = async (req, res) => {
    try {
        const tags = await getAllTags();

        return res.status(200).json({
            success: true,
            count: tags.length,
            data: tags
        });
    } catch (error) {
        console.error("Get tags error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve tags."
        });
    }
};

export const getTag = async (req, res) => {
    try {
        const tagId = Number(req.params.id);

        if (!Number.isInteger(tagId) || tagId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid tag ID."
            });
        }

        const tag = await findTagById(tagId);

        if (!tag) {
            return res.status(404).json({
                success: false,
                message: "Tag not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: tag
        });
    } catch (error) {
        console.error("Get tag error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve tag."
        });
    }
};

export const editTag = async (req, res) => {
    try {
        const tagId = Number(req.params.id);
        const tagName = req.body.tag_name?.trim();

        if (!Number.isInteger(tagId) || tagId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid tag ID."
            });
        }

        if (!tagName) {
            return res.status(400).json({
                success: false,
                message: "Tag name is required."
            });
        }

        if (tagName.length > 100) {
            return res.status(400).json({
                success: false,
                message: "Tag name cannot exceed 100 characters."
            });
        }

        const existingTag = await findTagById(tagId);

        if (!existingTag) {
            return res.status(404).json({
                success: false,
                message: "Tag not found."
            });
        }

        const duplicateTag = await findTagByName(tagName);

        if (duplicateTag && duplicateTag.tag_id !== tagId) {
            return res.status(409).json({
                success: false,
                message: "Another tag with this name already exists."
            });
        }

        await updateTag(tagId, tagName);

        const updatedTag = await findTagById(tagId);

        return res.status(200).json({
            success: true,
            message: "Tag updated successfully.",
            data: updatedTag
        });
    } catch (error) {
        console.error("Edit tag error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to update tag."
        });
    }
};

export const removeTag = async (req, res) => {
    try {
        const tagId = Number(req.params.id);

        if (!Number.isInteger(tagId) || tagId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid tag ID."
            });
        }

        const tag = await findTagById(tagId);

        if (!tag) {
            return res.status(404).json({
                success: false,
                message: "Tag not found."
            });
        }

        const associations = await executeQuery(
            `SELECT content_id FROM content_tags WHERE tag_id = ? LIMIT 1`,
            [tagId]
        );

        if (associations.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Remove this tag from its content before deleting it."
            });
        }

        await deleteTag(tagId);

        return res.status(200).json({
            success: true,
            message: "Tag deleted successfully."
        });
    } catch (error) {
        console.error("Remove tag error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to delete tag."
        });
    }
};

export const getContentTags = async (req, res) => {
    try {
        const contentId = Number(req.params.contentId);

        if (!Number.isInteger(contentId) || contentId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid content ID."
            });
        }

        const contents = await executeQuery(
            `SELECT content_id FROM contents WHERE content_id = ? LIMIT 1`,
            [contentId]
        );

        if (contents.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Content not found."
            });
        }

        const tags = await getTagsByContentId(contentId);

        return res.status(200).json({
            success: true,
            count: tags.length,
            data: tags
        });
    } catch (error) {
        console.error("Get content tags error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve content tags."
        });
    }
};

export const addTagToContent = async (req, res) => {
    try {
        const contentId = Number(req.params.contentId);
        const tagId = Number(req.body.tag_id);

        if (!Number.isInteger(contentId) || contentId <= 0 ||
            !Number.isInteger(tagId) || tagId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Valid content ID and tag ID are required."
            });
        }

        const contents = await executeQuery(
            `SELECT content_id FROM contents WHERE content_id = ? LIMIT 1`,
            [contentId]
        );

        if (contents.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Content not found."
            });
        }

        const tag = await findTagById(tagId);

        if (!tag) {
            return res.status(404).json({
                success: false,
                message: "Tag not found."
            });
        }

        const existing = await executeQuery(
            `SELECT content_id FROM content_tags
             WHERE content_id = ? AND tag_id = ? LIMIT 1`,
            [contentId, tagId]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Tag is already assigned to this content."
            });
        }

        await assignTagToContent(contentId, tagId);

        return res.status(201).json({
            success: true,
            message: "Tag assigned to content successfully."
        });
    } catch (error) {
        console.error("Assign tag error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to assign tag to content."
        });
    }
};

export const removeTagFromContentController = async (req, res) => {
    try {
        const contentId = Number(req.params.contentId);
        const tagId = Number(req.params.tagId);

        if (!Number.isInteger(contentId) || contentId <= 0 ||
            !Number.isInteger(tagId) || tagId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Valid content ID and tag ID are required."
            });
        }

        const removed = await removeTagFromContent(contentId, tagId);

        if (removed === 0) {
            return res.status(404).json({
                success: false,
                message: "Tag assignment not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Tag removed from content successfully."
        });
    } catch (error) {
        console.error("Remove content tag error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to remove tag from content."
        });
    }
};
