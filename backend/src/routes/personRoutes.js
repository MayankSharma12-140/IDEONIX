
import express from "express";

import {
    addPerson,
    getPersons,
    getPerson,
    getPersonBySlug,
    editPerson,
    deletePerson,
} from "../controllers/personController.js";

const router = express.Router();

router.post("/", addPerson);

router.get("/", getPersons);

router.get("/slug/:slug", getPersonBySlug);

router.get("/:id", getPerson);

router.put("/:id", editPerson);

router.patch("/:id", editPerson);

router.delete("/:id", deletePerson);

export default router;
