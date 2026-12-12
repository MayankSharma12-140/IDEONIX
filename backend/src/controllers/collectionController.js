

import { executeQuery } from "../utils/database.js";

import {
    createCollection,
    findCollectionById,
    getUserCollections,
    updateCollection,
    deleteCollection,
    addIdeaToCollection,
    findIdeaInCollection,
    getCollectionIdeas,
    removeIdeaFromCollection
} from "../models/collectionModel.js";

export const addCollection = async (req, res, next) => {
    try {
        const { user_id, collection_name, description, is_public } = req.body;

        if (
            !user_id ||
            typeof collection_name !== "string" ||
            !collection_name.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "User ID and collection name are required."
            });
        }

        if (collection_name.trim().length > 150) {
            return res.status(400).json({
                success: false,
                message: "Collection name cannot exceed 150 characters."
            });
        }

        if (
            description !== undefined &&
            description !== null &&
            typeof description !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Description must be a string."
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

        if (
            is_public !== undefined &&
            typeof is_public !== "boolean"
        ) {
            return res.status(400).json({
                success: false,
                message: "is_public must be a boolean."
            });
        }

        const collectionId = await createCollection({
            user_id,
            collection_name: collection_name.trim(),
            description,
            is_public
        });

        const collection = await findCollectionById(
            collectionId,
            user_id
        );

        return res.status(201).json({
            success: true,
            message: "Collection created successfully.",
            data: collection
        });

    } catch (error) {
        next(error);
    }
};

export const getCollections = async (req, res, next) => {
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

        const collections = await getUserCollections(userId);

        return res.status(200).json({
            success: true,
            count: collections.length,
            data: collections
        });

    } catch (error) {
        next(error);
    }
};

export const getCollection = async (req, res, next) => {
    try {
        const { userId, collectionId } = req.params;

        const collection = await findCollectionById(
            collectionId,
            userId
        );

        if (!collection) {
            return res.status(404).json({
                success: false,
                message: "Collection not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: collection
        });

    } catch (error) {
        next(error);
    }
};

export const editCollection = async (req, res, next) => {
    try {
        const { userId, collectionId } = req.params;
        const { collection_name, description, is_public } = req.body;

        const existingCollection = await findCollectionById(
            collectionId,
            userId
        );

        if (!existingCollection) {
            return res.status(404).json({
                success: false,
                message: "Collection not found."
            });
        }

        if (
            collection_name !== undefined &&
            (
                typeof collection_name !== "string" ||
                !collection_name.trim()
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Collection name cannot be empty."
            });
        }

        if (
            collection_name !== undefined &&
            collection_name.trim().length > 150
        ) {
            return res.status(400).json({
                success: false,
                message: "Collection name cannot exceed 150 characters."
            });
        }

        if (
            description !== undefined &&
            description !== null &&
            typeof description !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Description must be a string."
            });
        }

        if (
            is_public !== undefined &&
            typeof is_public !== "boolean"
        ) {
            return res.status(400).json({
                success: false,
                message: "is_public must be a boolean."
            });
        }

        await updateCollection(collectionId, userId, {
            collection_name: collection_name !== undefined
                ? collection_name.trim()
                : existingCollection.collection_name,
            description: description !== undefined
                ? description
                : existingCollection.description,
            is_public: is_public !== undefined
                ? is_public
                : Boolean(existingCollection.is_public)
        });

        const updatedCollection = await findCollectionById(
            collectionId,
            userId
        );

        return res.status(200).json({
            success: true,
            message: "Collection updated successfully.",
            data: updatedCollection
        });

    } catch (error) {
        next(error);
    }
};

export const removeCollection = async (req, res, next) => {
    try {
        const { userId, collectionId } = req.params;

        const collection = await findCollectionById(
            collectionId,
            userId
        );

        if (!collection) {
            return res.status(404).json({
                success: false,
                message: "Collection not found."
            });
        }

        await deleteCollection(collectionId, userId);

        return res.status(200).json({
            success: true,
            message: "Collection deleted successfully."
        });

    } catch (error) {
        next(error);
    }
};

export const addIdea = async (req, res, next) => {
    try {
        const { userId, collectionId } = req.params;
        const { idea_id } = req.body;

        if (!idea_id) {
            return res.status(400).json({
                success: false,
                message: "Idea ID is required."
            });
        }

        const collection = await findCollectionById(
            collectionId,
            userId
        );

        if (!collection) {
            return res.status(404).json({
                success: false,
                message: "Collection not found."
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

        const existingIdea = await findIdeaInCollection(
            collectionId,
            idea_id
        );

        if (existingIdea) {
            return res.status(409).json({
                success: false,
                message: "This idea is already in the collection."
            });
        }

        await addIdeaToCollection(collectionId, idea_id);

        return res.status(201).json({
            success: true,
            message: "Idea added to collection successfully."
        });

    } catch (error) {
        next(error);
    }
};

export const getIdeas = async (req, res, next) => {
    try {
        const { userId, collectionId } = req.params;

        const collection = await findCollectionById(
            collectionId,
            userId
        );

        if (!collection) {
            return res.status(404).json({
                success: false,
                message: "Collection not found."
            });
        }

        const ideas = await getCollectionIdeas(collectionId);

        return res.status(200).json({
            success: true,
            count: ideas.length,
            data: ideas
        });

    } catch (error) {
        next(error);
    }
};

export const removeIdea = async (req, res, next) => {
    try {
        const { userId, collectionId, ideaId } = req.params;

        const collection = await findCollectionById(
            collectionId,
            userId
        );

        if (!collection) {
            return res.status(404).json({
                success: false,
                message: "Collection not found."
            });
        }

        const existingIdea = await findIdeaInCollection(
            collectionId,
            ideaId
        );

        if (!existingIdea) {
            return res.status(404).json({
                success: false,
                message: "Idea not found in this collection."
            });
        }

        await removeIdeaFromCollection(collectionId, ideaId);

        return res.status(200).json({
            success: true,
            message: "Idea removed from collection successfully."
        });

    } catch (error) {
        next(error);
    }
};
