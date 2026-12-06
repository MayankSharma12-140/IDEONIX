
import {
    createSource,
    findSourceById,
    findSourceByUrl,
    getSourcesByPerson,
    getAllSources,
    updateSource
} from "../models/sourceModel.js";

import { findPersonById } from "../models/personModel.js";

const allowedSourceTypes = [
    "interview",
    "speech",
    "podcast",
    "article",
    "social_media"
];

export const addSource = async (req, res, next) => {
    try {
        const {
            person_id,
            source_type,
            title,
            source_url,
            publisher,
            published_at
        } = req.body;

        if (
            !person_id ||
            !source_type ||
            !title ||
            !source_url
        ) {
            return res.status(400).json({
                success: false,
                message: "Person ID, source type, title and source URL are required"
            });
        }

        if (!allowedSourceTypes.includes(source_type)) {
            return res.status(400).json({
                success: false,
                message: "Invalid source type"
            });
        }

        const person = await findPersonById(person_id);

        if (!person || !person.is_active) {
            return res.status(404).json({
                success: false,
                message: "Active person not found"
            });
        }

        const existingSource = await findSourceByUrl(source_url);

        if (existingSource) {
            return res.status(409).json({
                success: false,
                message: "This source URL already exists"
            });
        }

        const sourceId = await createSource({
            person_id,
            source_type,
            title,
            source_url,
            publisher,
            published_at
        });

        const source = await findSourceById(sourceId);

        return res.status(201).json({
            success: true,
            message: "Source created successfully",
            data: source
        });
    } catch (error) {
        next(error);
    }
};

export const getSources = async (req, res, next) => {
    try {
        const sources = await getAllSources();

        return res.status(200).json({
            success: true,
            count: sources.length,
            data: sources
        });
    } catch (error) {
        next(error);
    }
};

export const getSource = async (req, res, next) => {
    try {
        const source = await findSourceById(req.params.id);

        if (!source) {
            return res.status(404).json({
                success: false,
                message: "Source not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: source
        });
    } catch (error) {
        next(error);
    }
};

export const getPersonSources = async (req, res, next) => {
    try {
        const person = await findPersonById(req.params.personId);

        if (!person || !person.is_active) {
            return res.status(404).json({
                success: false,
                message: "Active person not found"
            });
        }

        const sources = await getSourcesByPerson(req.params.personId);

        return res.status(200).json({
            success: true,
            person: {
                person_id: person.person_id,
                full_name: person.full_name
            },
            count: sources.length,
            data: sources
        });
    } catch (error) {
        next(error);
    }
};

export const editSource = async (req, res, next) => {
    try {
        const sourceId = req.params.id;

        const existingSource = await findSourceById(sourceId);

        if (!existingSource) {
            return res.status(404).json({
                success: false,
                message: "Source not found"
            });
        }

        const {
            person_id,
            source_type,
            title,
            source_url,
            publisher,
            published_at
        } = req.body;

        const updatedData = {
            person_id: person_id ?? existingSource.person_id,
            source_type: source_type ?? existingSource.source_type,
            title: title ?? existingSource.title,
            source_url: source_url ?? existingSource.source_url,
            publisher: publisher ?? existingSource.publisher,
            published_at: published_at ?? existingSource.published_at
        };

        if (!allowedSourceTypes.includes(updatedData.source_type)) {
            return res.status(400).json({
                success: false,
                message: "Invalid source type"
            });
        }

        const person = await findPersonById(updatedData.person_id);

        if (!person || !person.is_active) {
            return res.status(404).json({
                success: false,
                message: "Active person not found"
            });
        }

        const urlOwner = await findSourceByUrl(updatedData.source_url);

        if (urlOwner && urlOwner.source_id !== existingSource.source_id) {
            return res.status(409).json({
                success: false,
                message: "This source URL is already being used"
            });
        }

        await updateSource(sourceId, updatedData);

        const updatedSource = await findSourceById(sourceId);

        return res.status(200).json({
            success: true,
            message: "Source updated successfully",
            data: updatedSource
        });
    } catch (error) {
        next(error);
    }
};
