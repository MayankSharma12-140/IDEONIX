
import express from "express";

import {
    addSource,
    getSources,
    getSource,
    getPersonSources,
    editSource
} from "../controllers/sourceController.js";

const router = express.Router();

router.post("/", addSource);

router.get("/", getSources);

router.get("/person/:personId", getPersonSources);

router.get("/:id", getSource);

router.put("/:id", editSource);

router.patch("/:id", editSource);

export default router;
