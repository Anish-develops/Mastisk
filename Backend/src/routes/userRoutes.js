import { Router } from "express";
import userController from "../controllers/userController.js";

const router = Router();

// GET all users
router.get("/", userController.getAllUsers);

// GET single user by ID
router.get("/:id", userController.getUserById);

export default router;
