import express from "express";
import { createUser, getAllUser, getEmail, multiUserCreate } from "../controllers/userControl.js";

export const router = express.Router();

router.post("/create-account", createUser);
router.post("/multi-account", multiUserCreate);
router.get("/", getAllUser);
router.get("/:email", getEmail);
