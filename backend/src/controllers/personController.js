
import {
    createPerson,
    findPersonById,
    findPersonBySlug,
    getAllPersons,
    updatePerson,
    deactivatePerson
} from "../models/personModel.js";

export const addPerson = async (req, res, next) => {
    try {
        const {
            full_name,
            slug,
            profession,
            bio,
            profile_image_url
        } = req.body;

        if (!full_name || !slug) {
            return res.status(400).json({
                success: false,
                message: "Full name and slug are required"
            });
        }

        const existingPerson = await findPersonBySlug(slug);

        if (existingPerson) {
            return res.status(409).json({
                success: false,
                message: "A person with this slug already exists"
            });
        }

        const personId = await createPerson({
            full_name,
            slug,
            profession,
            bio,
            profile_image_url
        });

        const person = await findPersonById(personId);

        return res.status(201).json({
            success: true,
            message: "Person profile created successfully",
            data: person
        });
    } catch (error) {
        next(error);
    }
};

export const getPersons = async (req, res, next) => {
    try {
        const persons = await getAllPersons();

        return res.status(200).json({
            success: true,
            count: persons.length,
            data: persons
        });
    } catch (error) {
        next(error);
    }
};

export const getPerson = async (req, res, next) => {
    try {
        const person = await findPersonById(req.params.id);

        if (!person || !person.is_active) {
            return res.status(404).json({
                success: false,
                message: "Person not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: person
        });
    } catch (error) {
        next(error);
    }
};

export const getPersonBySlug = async (req, res, next) => {
    try {
        const person = await findPersonBySlug(req.params.slug);

        if (!person || !person.is_active) {
            return res.status(404).json({
                success: false,
                message: "Person not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: person
        });
    } catch (error) {
        next(error);
    }
};

export const editPerson = async (req, res, next) => {
    try {
        const personId = req.params.id;

        const existingPerson = await findPersonById(personId);

        if (!existingPerson || !existingPerson.is_active) {
            return res.status(404).json({
                success: false,
                message: "Person not found"
            });
        }

        const {
            full_name,
            slug,
            profession,
            bio,
            profile_image_url
        } = req.body;

        const updatedData = {
            full_name: full_name ?? existingPerson.full_name,
            slug: slug ?? existingPerson.slug,
            profession: profession ?? existingPerson.profession,
            bio: bio ?? existingPerson.bio,
            profile_image_url:
                profile_image_url ?? existingPerson.profile_image_url
        };

        const slugOwner = await findPersonBySlug(updatedData.slug);

        if (
            slugOwner &&
            slugOwner.person_id !== existingPerson.person_id
        ) {
            return res.status(409).json({
                success: false,
                message: "This slug is already being used"
            });
        }

        await updatePerson(personId, updatedData);

        const updatedPerson = await findPersonById(personId);

        return res.status(200).json({
            success: true,
            message: "Person profile updated successfully",
            data: updatedPerson
        });
    } catch (error) {
        next(error);
    }
};

export const deletePerson = async (req, res, next) => {
    try {
        const personId = req.params.id;

        const existingPerson = await findPersonById(personId);

        if (!existingPerson || !existingPerson.is_active) {
            return res.status(404).json({
                success: false,
                message: "Person not found or already deactivated"
            });
        }

        await deactivatePerson(personId);

        return res.status(200).json({
            success: true,
            message: "Person profile deactivated successfully",
            data: {
                person_id: existingPerson.person_id,
                full_name: existingPerson.full_name,
                is_active: false
            }
        });
    } catch (error) {
        next(error);
    }
};
