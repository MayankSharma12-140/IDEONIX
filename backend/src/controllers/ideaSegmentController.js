
import {
    addIdeaSegment,
    findIdeaSegment,
    getSegmentsByIdeaId,
    getIdeasBySegmentId,
    removeIdeaSegment
} from "../models/ideaSegmentModel.js";

import { executeQuery } from "../utils/database.js";

export const linkIdeaSegment = async (req, res, next) => {
    try {
        const { idea_id, segment_id } = req.body;

        if (!idea_id || !segment_id) {
            return res.status(400).json({
                message: "Idea ID and Segment ID are required."
            });
        }

        if (
            !Number.isInteger(Number(idea_id)) ||
            Number(idea_id) <= 0 ||
            !Number.isInteger(Number(segment_id)) ||
            Number(segment_id) <= 0
        ) {
            return res.status(400).json({
                message: "Invalid Idea ID or Segment ID."
            });
        }

        const idea = await executeQuery(
            "SELECT idea_id FROM ideas WHERE idea_id = ?",
            [idea_id]
        );

        if (idea.length === 0) {
            return res.status(404).json({
                message: "Idea not found."
            });
        }

        const segment = await executeQuery(
            "SELECT segment_id FROM content_segments WHERE segment_id = ?",
            [segment_id]
        );

        if (segment.length === 0) {
            return res.status(404).json({
                message: "Content segment not found."
            });
        }

        const existing = await findIdeaSegment(idea_id, segment_id);

        if (existing) {
            return res.status(409).json({
                message: "Idea is already linked to this segment."
            });
        }

        await addIdeaSegment(idea_id, segment_id);

        return res.status(201).json({
            message: "Idea linked to content segment successfully."
        });
    } catch (error) {
        next(error);
    }
};

export const getIdeaSegments = async (req, res, next) => {
    try {
        const { ideaId } = req.params;

        const idea = await executeQuery(
            "SELECT idea_id FROM ideas WHERE idea_id = ?",
            [ideaId]
        );

        if (idea.length === 0) {
            return res.status(404).json({
                message: "Idea not found."
            });
        }

        const segments = await getSegmentsByIdeaId(ideaId);

        return res.status(200).json(segments);
    } catch (error) {
        next(error);
    }
};

export const getSegmentIdeas = async (req, res, next) => {
    try {
        const { segmentId } = req.params;

        const segment = await executeQuery(
            "SELECT segment_id FROM content_segments WHERE segment_id = ?",
            [segmentId]
        );

        if (segment.length === 0) {
            return res.status(404).json({
                message: "Content segment not found."
            });
        }

        const ideas = await getIdeasBySegmentId(segmentId);

        return res.status(200).json(ideas);
    } catch (error) {
        next(error);
    }
};

export const unlinkIdeaSegment = async (req, res, next) => {
    try {
        const { ideaId, segmentId } = req.params;

        const deleted = await removeIdeaSegment(ideaId, segmentId);

        if (!deleted) {
            return res.status(404).json({
                message: "Idea-segment relationship not found."
            });
        }

        return res.status(200).json({
            message: "Idea-segment relationship removed successfully."
        });
    } catch (error) {
        next(error);
    }
};
