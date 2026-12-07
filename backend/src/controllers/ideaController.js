
import {
    createIdea,
    findIdeaById,
    getAllIdeas,
    getIdeasByContentId,
    updateIdea,
    deleteIdea
} from "../models/ideaModel.js";

import { executeQuery } from "../utils/database.js";

const validateIdea = (data) => {
    if (!data.content_id || !Number.isInteger(Number(data.content_id))) {
        return "A valid content_id is required.";
    }

    if (!data.idea_title || !data.idea_title.trim()) {
        return "Idea title is required.";
    }

    if (!data.idea_text || !data.idea_text.trim()) {
        return "Idea text is required.";
    }

    if (
        data.keywords !== undefined &&
        data.keywords !== null &&
        !Array.isArray(data.keywords)
    ) {
        return "Keywords must be an array.";
    }

    if (
        data.confidence_score !== undefined &&
        data.confidence_score !== null &&
        (
            !Number.isFinite(Number(data.confidence_score)) ||
            Number(data.confidence_score) < 0 ||
            Number(data.confidence_score) > 100
        )
    ) {
        return "Confidence score must be between 0 and 100.";
    }

    return null;
};

export const addIdea = async (req, res, next) => {
    try {
        const validationError = validateIdea(req.body);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const contentRows = await executeQuery(
            "SELECT content_id FROM contents WHERE content_id = ?",
            [req.body.content_id]
        );

        if (contentRows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Content not found."
            });
        }

        const ideaId = await createIdea(req.body);
        const idea = await findIdeaById(ideaId);

        return res.status(201).json({
            success: true,
            message: "Idea created successfully.",
            data: idea
        });
    } catch (error) {
        next(error);
    }
};

export const getIdeas = async (req, res, next) => {
    try {
        const ideas = await getAllIdeas();

        return res.status(200).json({
            success: true,
            count: ideas.length,
            data: ideas
        });
    } catch (error) {
        next(error);
    }
};

export const getIdea = async (req, res, next) => {
    try {
        const ideaId = Number(req.params.id);

        if (!Number.isInteger(ideaId) || ideaId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid idea ID."
            });
        }

        const idea = await findIdeaById(ideaId);

        if (!idea) {
            return res.status(404).json({
                success: false,
                message: "Idea not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: idea
        });
    } catch (error) {
        next(error);
    }
};

export const getIdeasForContent = async (req, res, next) => {
    try {
        const contentId = Number(req.params.contentId);

        if (!Number.isInteger(contentId) || contentId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid content ID."
            });
        }

        const contentRows = await executeQuery(
            "SELECT content_id FROM contents WHERE content_id = ?",
            [contentId]
        );

        if (contentRows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Content not found."
            });
        }

        const ideas = await getIdeasByContentId(contentId);

        return res.status(200).json({
            success: true,
            count: ideas.length,
            data: ideas
        });
    } catch (error) {
        next(error);
    }
};

export const editIdea = async (req, res, next) => {
    try {
        const ideaId = Number(req.params.id);

        if (!Number.isInteger(ideaId) || ideaId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid idea ID."
            });
        }

        const existingIdea = await findIdeaById(ideaId);

        if (!existingIdea) {
            return res.status(404).json({
                success: false,
                message: "Idea not found."
            });
        }

        const updatedData = {
            content_id: req.body.content_id ?? existingIdea.content_id,
            idea_title: req.body.idea_title ?? existingIdea.idea_title,
            idea_text: req.body.idea_text ?? existingIdea.idea_text,
            explanation: req.body.explanation ?? existingIdea.explanation,
            category: req.body.category ?? existingIdea.category,
            keywords: req.body.keywords ?? existingIdea.keywords,
            confidence_score:
                req.body.confidence_score ?? existingIdea.confidence_score
        };

        const validationError = validateIdea(updatedData);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const contentRows = await executeQuery(
            "SELECT content_id FROM contents WHERE content_id = ?",
            [updatedData.content_id]
        );

        if (contentRows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Content not found."
            });
        }

        await updateIdea(ideaId, updatedData);

        const updatedIdea = await findIdeaById(ideaId);

        return res.status(200).json({
            success: true,
            message: "Idea updated successfully.",
            data: updatedIdea
        });
    } catch (error) {
        next(error);
    }
};

export const removeIdea = async (req, res, next) => {
    try {
        const ideaId = Number(req.params.id);

        if (!Number.isInteger(ideaId) || ideaId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid idea ID."
            });
        }

        const existingIdea = await findIdeaById(ideaId);

        if (!existingIdea) {
            return res.status(404).json({
                success: false,
                message: "Idea not found."
            });
        }

        await deleteIdea(ideaId);

        return res.status(200).json({
            success: true,
            message: "Idea deleted successfully."
        });
    } catch (error) {
        next(error);
    }
};
