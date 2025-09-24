const express = require('express');
const router = express.Router();
const { getUsers, getUserById, updateUser, deleteUser } = require('../controllers/userController');
const { protect } = require('../middlewares/auth');
const { updateUserValidator } = require('../validators/userValidators');

router.use(protect);

router.get('/', getUsers);
router.get('/:id', getUserById);
router.put('/:id', updateUserValidator, updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
