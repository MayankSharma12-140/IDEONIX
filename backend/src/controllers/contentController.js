
import { executeQuery } from "../utils/database.js";

import {
    createContent,
    findContentById,
    getAllContents,
    getContentsBySource,
    updateContent,
    updateContentStatus,
    deleteContent
} from "../models/contentModel.js";

const allowedContentTypes = [
    "interview",
    "speech",
    "podcast",
    "article",
    "social_media"
];

const allowedStatuses = [
    "pending",
    "processing",
    "completed",
    "failed"
];

export const addContent = async (req, res, next) => {
    try {
        const {
            source_id,
            content_title,
            content_type,
            description,
            transcript,
            language,
            duration_seconds,
            thumbnail_url,
            published_at
        } = req.body;

        if (!source_id || !content_title || !content_type) {
            return res.status(400).json({
                success: false,
                message: "Source ID, content title and content type are required"
            });
        }

        if (!allowedContentTypes.includes(content_type)) {
            return res.status(400).json({
                success: false,
                message: "Invalid content type"
            });
        }

        const [sources] = await executeQuery(
            `SELECT source_id FROM sources WHERE source_id = ?`,
            [source_id]
        );

        if (sources.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Source not found"
            });
        }

        const contentId = await createContent({
            source_id,
            content_title,
            content_type,
            description,
            transcript,
            language,
            duration_seconds,
            thumbnail_url,
            published_at
        });

        const content = await findContentById(contentId);

        return res.status(201).json({
            success: true,
            message: "Content created successfully",
            data: content
        });
    } catch (error) {
        next(error);
    }
};

export const getContents = async (req, res, next) => {
    try {
        const contents = await getAllContents();

        return res.status(200).json({
            success: true,
            count: contents.length,
            data: contents
        });
    } catch (error) {
        next(error);
    }
};

export const getContent = async (req, res, next) => {
    try {
        const content = await findContentById(req.params.id);

        if (!content) {
            return res.status(404).json({
                success: false,
                message: "Content not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: content
        });
    } catch (error) {
        next(error);
    }
};

export const getContentsForSource = async (req, res, next) => {
    try {
        const sourceId = req.params.sourceId;

        const [sources] = await executeQuery(
            `SELECT source_id FROM sources WHERE source_id = ?`,
            [sourceId]
        );

        if (sources.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Source not found"
            });
        }

        const contents = await getContentsBySource(sourceId);

        return res.status(200).json({
            success: true,
            source_id: Number(sourceId),
            count: contents.length,
            data: contents
        });
    } catch (error) {
        next(error);
    }
};

export const editContent = async (req, res, next) => {
    try {
        const contentId = req.params.id;

        const existingContent = await findContentById(contentId);

        if (!existingContent) {
            return res.status(404).json({
                success: false,
                message: "Content not found"
            });
        }

        const {
            content_title,
            content_type,
            description,
            transcript,
            language,
            duration_seconds,
            thumbnail_url,
            published_at
        } = req.body;

        const updatedData = {
            content_title: content_title ?? existingContent.content_title,
            content_type: content_type ?? existingContent.content_type,
            description: description ?? existingContent.description,
            transcript: transcript ?? existingContent.transcript,
            language: language ?? existingContent.language,
            duration_seconds:
                duration_seconds ?? existingContent.duration_seconds,
            thumbnail_url: thumbnail_url ?? existingContent.thumbnail_url,
            published_at: published_at ?? existingContent.published_at
        };

        if (!allowedContentTypes.includes(updatedData.content_type)) {
            return res.status(400).json({
                success: false,
                message: "Invalid content type"
            });
        }

        await updateContent(contentId, updatedData);

        const updatedContent = await findContentById(contentId);

        return res.status(200).json({
            success: true,
            message: "Content updated successfully",
            data: updatedContent
        });
    } catch (error) {
        next(error);
    }
};

export const editContentStatus = async (req, res, next) => {
    try {
        const contentId = req.params.id;
        const { processing_status } = req.body;

        const existingContent = await findContentById(contentId);

        if (!existingContent) {
            return res.status(404).json({
                success: false,
                message: "Content not found"
            });
        }

        if (!allowedStatuses.includes(processing_status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid processing status"
            });
        }

        await updateContentStatus(contentId, processing_status);

        const updatedContent = await findContentById(contentId);

        return res.status(200).json({
            success: true,
            message: "Content processing status updated successfully",
            data: updatedContent
        });
    } catch (error) {
        next(error);
    }
};

export const removeContent = async (req, res, next) => {
    try {
        const contentId = req.params.id;

        const existingContent = await findContentById(contentId);

        if (!existingContent) {
            return res.status(404).json({
                success: false,
                message: "Content not found"
            });
        }

        await deleteContent(contentId);

        return res.status(200).json({
            success: true,
            message: "Content deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};
