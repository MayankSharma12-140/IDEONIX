
import {
    createContentSegment,
    findContentSegmentById,
    getAllContentSegments,
    getContentSegmentsByContentId,
    updateContentSegment,
    deleteContentSegment
} from "../models/contentSegmentModel.js";

import { executeQuery } from "../utils/database.js";

export const addContentSegment = async (req, res, next) => {
    try {
        const {
            content_id,
            segment_index,
            start_seconds,
            end_seconds,
            speaker_label,
            segment_text
        } = req.body;

        if (
            content_id === undefined ||
            segment_index === undefined ||
            start_seconds === undefined ||
            end_seconds === undefined ||
            !segment_text
        ) {
            return res.status(400).json({
                message: "Content ID, segment index, timestamps and segment text are required."
            });
        }

        if (
            !Number.isInteger(Number(content_id)) ||
            Number(content_id) <= 0 ||
            !Number.isInteger(Number(segment_index)) ||
            Number(segment_index) < 0
        ) {
            return res.status(400).json({
                message: "Invalid content ID or segment index."
            });
        }

        if (
            !Number.isFinite(Number(start_seconds)) ||
            !Number.isFinite(Number(end_seconds)) ||
            Number(start_seconds) < 0 ||
            Number(end_seconds) <= Number(start_seconds)
        ) {
            return res.status(400).json({
                message: "Invalid segment timestamps."
            });
        }

        if (typeof segment_text !== "string") {
            return res.status(400).json({
                message: "Segment text must be a string."
            });
        }

        if (
            speaker_label !== undefined &&
            speaker_label !== null &&
            (typeof speaker_label !== "string" || speaker_label.length > 150)
        ) {
            return res.status(400).json({
                message: "Speaker label must be a string of maximum 150 characters."
            });
        }

        const content = await executeQuery(
            "SELECT content_id FROM contents WHERE content_id = ?",
            [content_id]
        );

        if (content.length === 0) {
            return res.status(404).json({
                message: "Content not found."
            });
        }

        const segmentId = await createContentSegment({
            content_id,
            segment_index,
            start_seconds,
            end_seconds,
            speaker_label,
            segment_text
        });

        return res.status(201).json({
            message: "Content segment created successfully.",
            segment_id: segmentId
        });
    } catch (error) {
        next(error);
    }
};

export const getContentSegment = async (req, res, next) => {
    try {
        const segment = await findContentSegmentById(req.params.segmentId);

        if (!segment) {
            return res.status(404).json({
                message: "Content segment not found."
            });
        }

        return res.status(200).json(segment);
    } catch (error) {
        next(error);
    }
};

export const getContentSegments = async (req, res, next) => {
    try {
        const segments = await getAllContentSegments();

        return res.status(200).json(segments);
    } catch (error) {
        next(error);
    }
};

export const getSegmentsByContentId = async (req, res, next) => {
    try {
        const segments = await getContentSegmentsByContentId(
            req.params.contentId
        );

        return res.status(200).json(segments);
    } catch (error) {
        next(error);
    }
};

export const editContentSegment = async (req, res, next) => {
    try {
        const { segmentId } = req.params;

        const existingSegment = await findContentSegmentById(segmentId);

        if (!existingSegment) {
            return res.status(404).json({
                message: "Content segment not found."
            });
        }

        const segmentData = {
            segment_index: req.body.segment_index ?? existingSegment.segment_index,
            start_seconds: req.body.start_seconds ?? existingSegment.start_seconds,
            end_seconds: req.body.end_seconds ?? existingSegment.end_seconds,
            speaker_label: req.body.speaker_label === undefined
                ? existingSegment.speaker_label
                : req.body.speaker_label,
            segment_text: req.body.segment_text ?? existingSegment.segment_text
        };

        if (
            !Number.isInteger(Number(segmentData.segment_index)) ||
            Number(segmentData.segment_index) < 0
        ) {
            return res.status(400).json({
                message: "Invalid segment index."
            });
        }

        if (
            !Number.isFinite(Number(segmentData.start_seconds)) ||
            !Number.isFinite(Number(segmentData.end_seconds)) ||
            Number(segmentData.start_seconds) < 0 ||
            Number(segmentData.end_seconds) <= Number(segmentData.start_seconds)
        ) {
            return res.status(400).json({
                message: "Invalid segment timestamps."
            });
        }

        if (typeof segmentData.segment_text !== "string" || !segmentData.segment_text.trim()) {
            return res.status(400).json({
                message: "Segment text must be a non-empty string."
            });
        }

        if (
            segmentData.speaker_label !== null &&
            (typeof segmentData.speaker_label !== "string" ||
            segmentData.speaker_label.length > 150)
        ) {
            return res.status(400).json({
                message: "Invalid speaker label."
            });
        }

        await updateContentSegment(segmentId, segmentData);

        return res.status(200).json({
            message: "Content segment updated successfully."
        });
    } catch (error) {
        next(error);
    }
};

export const removeContentSegment = async (req, res, next) => {
    try {
        const deleted = await deleteContentSegment(req.params.segmentId);

        if (!deleted) {
            return res.status(404).json({
                message: "Content segment not found."
            });
        }

        return res.status(200).json({
            message: "Content segment deleted successfully."
        });
    } catch (error) {
        next(error);
    }
};
