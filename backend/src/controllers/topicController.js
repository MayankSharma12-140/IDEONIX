
import {
    createTopic,
    findTopicById,
    findTopicBySlug,
    getAllTopics,
    updateTopic,
    deleteTopic,
    getIdeasByTopicId,
    assignIdeaToTopic,
    removeIdeaFromTopic
} from "../models/topicModel.js";

import { executeQuery } from "../utils/database.js";

const validateTopic = (data) => {
    if (!data.topic_name || !data.topic_name.trim()) {
        return "Topic name is required.";
    }

    if (!data.slug || !data.slug.trim()) {
        return "Topic slug is required.";
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug)) {
        return "Slug must contain lowercase letters, numbers and hyphens only.";
    }

    if (data.topic_name.length > 100) {
        return "Topic name cannot exceed 100 characters.";
    }

    if (data.slug.length > 120) {
        return "Slug cannot exceed 120 characters.";
    }

    return null;
};

export const addTopic = async (req, res, next) => {
    try {
        const validationError = validateTopic(req.body);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const existingTopic = await findTopicBySlug(req.body.slug);

        if (existingTopic) {
            return res.status(409).json({
                success: false,
                message: "A topic with this slug already exists."
            });
        }

        const topicId = await createTopic(req.body);
        const topic = await findTopicById(topicId);

        return res.status(201).json({
            success: true,
            message: "Topic created successfully.",
            data: topic
        });
    } catch (error) {
        next(error);
    }
};

export const getTopics = async (req, res, next) => {
    try {
        const topics = await getAllTopics();

        return res.status(200).json({
            success: true,
            count: topics.length,
            data: topics
        });
    } catch (error) {
        next(error);
    }
};

export const getTopic = async (req, res, next) => {
    try {
        const topicId = Number(req.params.id);

        if (!Number.isInteger(topicId) || topicId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid topic ID."
            });
        }

        const topic = await findTopicById(topicId);

        if (!topic) {
            return res.status(404).json({
                success: false,
                message: "Topic not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: topic
        });
    } catch (error) {
        next(error);
    }
};

export const getTopicBySlug = async (req, res, next) => {
    try {
        const topic = await findTopicBySlug(req.params.slug);

        if (!topic) {
            return res.status(404).json({
                success: false,
                message: "Topic not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: topic
        });
    } catch (error) {
        next(error);
    }
};

export const editTopic = async (req, res, next) => {
    try {
        const topicId = Number(req.params.id);

        if (!Number.isInteger(topicId) || topicId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid topic ID."
            });
        }

        const existingTopic = await findTopicById(topicId);

        if (!existingTopic) {
            return res.status(404).json({
                success: false,
                message: "Topic not found."
            });
        }

        const updatedData = {
            topic_name: req.body.topic_name ?? existingTopic.topic_name,
            slug: req.body.slug ?? existingTopic.slug,
            description: req.body.description ?? existingTopic.description
        };

        const validationError = validateTopic(updatedData);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const slugOwner = await findTopicBySlug(updatedData.slug);

        if (slugOwner && slugOwner.topic_id !== topicId) {
            return res.status(409).json({
                success: false,
                message: "This slug is already used by another topic."
            });
        }

        await updateTopic(topicId, updatedData);

        const updatedTopic = await findTopicById(topicId);

        return res.status(200).json({
            success: true,
            message: "Topic updated successfully.",
            data: updatedTopic
        });
    } catch (error) {
        next(error);
    }
};

export const removeTopic = async (req, res, next) => {
    try {
        const topicId = Number(req.params.id);

        if (!Number.isInteger(topicId) || topicId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid topic ID."
            });
        }

        const existingTopic = await findTopicById(topicId);

        if (!existingTopic) {
            return res.status(404).json({
                success: false,
                message: "Topic not found."
            });
        }

        await deleteTopic(topicId);

        return res.status(200).json({
            success: true,
            message: "Topic deleted successfully."
        });
    } catch (error) {
        next(error);
    }
};

export const getIdeasForTopic = async (req, res, next) => {
    try {
        const topicId = Number(req.params.topicId);

        if (!Number.isInteger(topicId) || topicId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid topic ID."
            });
        }

        const topic = await findTopicById(topicId);

        if (!topic) {
            return res.status(404).json({
                success: false,
                message: "Topic not found."
            });
        }

        const ideas = await getIdeasByTopicId(topicId);

        return res.status(200).json({
            success: true,
            count: ideas.length,
            data: ideas
        });
    } catch (error) {
        next(error);
    }
};

export const addIdeaToTopic = async (req, res, next) => {
    try {
        const topicId = Number(req.params.topicId);
        const ideaId = Number(req.body.idea_id);

        if (!Number.isInteger(topicId) || topicId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid topic ID."
            });
        }

        if (!Number.isInteger(ideaId) || ideaId <= 0) {
            return res.status(400).json({
                success: false,
                message: "A valid idea_id is required."
            });
        }

        const topic = await findTopicById(topicId);

        if (!topic) {
            return res.status(404).json({
                success: false,
                message: "Topic not found."
            });
        }

        const ideas = await executeQuery(
            "SELECT idea_id FROM ideas WHERE idea_id = ?",
            [ideaId]
        );

        if (ideas.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Idea not found."
            });
        }

        const existingAssignment = await executeQuery(
            "SELECT idea_id FROM idea_topics WHERE idea_id = ? AND topic_id = ?",
            [ideaId, topicId]
        );

        if (existingAssignment.length > 0) {
            return res.status(409).json({
                success: false,
                message: "This idea is already assigned to this topic."
            });
        }

        await assignIdeaToTopic(ideaId, topicId);

        return res.status(201).json({
            success: true,
            message: "Idea assigned to topic successfully."
        });
    } catch (error) {
        next(error);
    }
};

export const removeIdeaFromTopicController = async (req, res, next) => {
    try {
        const topicId = Number(req.params.topicId);
        const ideaId = Number(req.params.ideaId);

        if (
            !Number.isInteger(topicId) || topicId <= 0 ||
            !Number.isInteger(ideaId) || ideaId <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid topic ID or idea ID."
            });
        }

        const removed = await removeIdeaFromTopic(ideaId, topicId);

        if (removed === 0) {
            return res.status(404).json({
                success: false,
                message: "Idea-topic assignment not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Idea removed from topic successfully."
        });
    } catch (error) {
        next(error);
    }
};
