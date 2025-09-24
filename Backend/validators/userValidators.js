const { body } = require('express-validator');

const updateUserValidator = [
  body('name').optional().notEmpty().withMessage('Name cannot be empty'),
  body('email').optional().isEmail().withMessage('Valid email is required'),
];

module.exports = { updateUserValidator };
