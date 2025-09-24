import { check, validationResult } from "express-validator";

// Validation rules for user registration
export const registerValidator = [
    check("name")
        .trim()
        .not()
        .isEmpty()
        .withMessage("Name is required")
        .isLength({ min: 3, max: 50 })
        .withMessage("Name must be between 3 and 50 characters"),

    check("email")
        .trim()
        .not()
        .isEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Please provide a valid email"),

    check("password")
        .trim()
        .not()
        .isEmpty()
        .withMessage("Password is required")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters"),
];

// Validation rules for user login
export const loginValidator = [
    check("email")
        .trim()
        .not()
        .isEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Please provide a valid email"),

    check("password")
        .trim()
        .not()
        .isEmpty()
        .withMessage("Password is required"),
];

// Middleware to handle validation errors
export const validate = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            status: "error",
            errors: errors.array().map((err) => ({
                field: err.path,
                message: err.msg,
            })),
        });
    }

    next();
};
