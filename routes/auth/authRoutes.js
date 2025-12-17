import express from "express";
import { signup, login } from "../../controllers/authController.js";
import { userSignUpMiddleware } from "../../middleware/userSignupMiddleware.js";
import { validateUserSignup } from "../../validation/userValidation.js";

const router = express.Router();

router.post("/signup", validateUserSignup, userSignUpMiddleware, signup);
router.post("/login", login);

export default router;
