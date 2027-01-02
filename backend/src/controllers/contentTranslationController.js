
import {
    createContentTranslation,
    findContentTranslationById,
    getAllContentTranslations,
    getContentTranslationsByContentId,
    updateContentTranslation,
    deleteContentTranslation
} from "../models/contentTranslationModel.js";

import { executeQuery } from "../utils/database.js";

const validStatuses = ["pending", "completed", "failed"];

export const addContentTranslation = async (req, res, next) => {
    try {
        const {
            content_id,
            language_code,
            translated_title,
            translated_description,
            translated_transcript,
            translation_status
        } = req.body;

        if (content_id === undefined || !language_code) {
            return res.status(400).json({
                message: "Content ID and language code are required."
            });
        }

        if (
            !Number.isInteger(Number(content_id)) ||
            Number(content_id) <= 0
        ) {
            return res.status(400).json({
                message: "Invalid content ID."
            });
        }

        if (
            typeof language_code !== "string" ||
            !/^[a-z]{2,3}(-[A-Z]{2})?$/.test(language_code)
        ) {
            return res.status(400).json({
                message: "Invalid language code. Example: en, hi, or en-US."
            });
        }

        if (
            translation_status !== undefined &&
            !validStatuses.includes(translation_status)
        ) {
            return res.status(400).json({
                message: "Invalid translation status."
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

        const translationId = await createContentTranslation({
            content_id,
            language_code,
            translated_title,
            translated_description,
            translated_transcript,
            translation_status
        });

        return res.status(201).json({
            message: "Content translation created successfully.",
            translation_id: translationId
        });
    } catch (error) {
        next(error);
    }
};

export const getContentTranslation = async (req, res, next) => {
    try {
        const translation = await findContentTranslationById(
            req.params.translationId
        );

        if (!translation) {
            return res.status(404).json({
                message: "Content translation not found."
            });
        }

        return res.status(200).json(translation);
    } catch (error) {
        next(error);
    }
};

export const getContentTranslations = async (req, res, next) => {
    try {
        const translations = await getAllContentTranslations();

        return res.status(200).json(translations);
    } catch (error) {
        next(error);
    }
};

export const getTranslationsByContentId = async (req, res, next) => {
    try {
        const translations = await getContentTranslationsByContentId(
            req.params.contentId
        );

        return res.status(200).json(translations);
    } catch (error) {
        next(error);
    }
};

export const editContentTranslation = async (req, res, next) => {
    try {
        const { translationId } = req.params;

        const existingTranslation = await findContentTranslationById(
            translationId
        );

        if (!existingTranslation) {
            return res.status(404).json({
                message: "Content translation not found."
            });
        }

        const translationData = {
            language_code: req.body.language_code ?? existingTranslation.language_code,
            translated_title: req.body.translated_title === undefined
                ? existingTranslation.translated_title
                : req.body.translated_title,
            translated_description: req.body.translated_description === undefined
                ? existingTranslation.translated_description
                : req.body.translated_description,
            translated_transcript: req.body.translated_transcript === undefined
                ? existingTranslation.translated_transcript
                : req.body.translated_transcript,
            translation_status: req.body.translation_status ?? existingTranslation.translation_status
        };

        if (
            typeof translationData.language_code !== "string" ||
            !/^[a-z]{2,3}(-[A-Z]{2})?$/.test(translationData.language_code)
        ) {
            return res.status(400).json({
                message: "Invalid language code."
            });
        }

        if (!validStatuses.includes(translationData.translation_status)) {
            return res.status(400).json({
                message: "Invalid translation status."
            });
        }

        for (const field of [
            "translated_title",
            "translated_description",
            "translated_transcript"
        ]) {
            if (
                translationData[field] !== null &&
                typeof translationData[field] !== "string"
            ) {
                return res.status(400).json({
                    message: `${field} must be a string or null.`
                });
            }
        }

        await updateContentTranslation(translationId, translationData);

        return res.status(200).json({
            message: "Content translation updated successfully."
        });
    } catch (error) {
        next(error);
    }
};

export const removeContentTranslation = async (req, res, next) => {
    try {
        const deleted = await deleteContentTranslation(
            req.params.translationId
        );

        if (!deleted) {
            return res.status(404).json({
                message: "Content translation not found."
            });
        }

        return res.status(200).json({
            message: "Content translation deleted successfully."
        });
    } catch (error) {
        next(error);
    }
};
