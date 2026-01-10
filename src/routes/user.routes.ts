import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { validateRequest } from '../middleware/validateRequest';
import { CreateUserDto, UpdateUserDto } from '../dto/user.dto';

const router = Router();
const userController = new UserController();

/**
 * @route   POST /api/v1/users
 * @desc    Create a new user
 * @access  Public
 */
router.post('/', validateRequest(CreateUserDto), userController.createUser);

/**
 * @route   GET /api/v1/users
 * @desc    Get all users
 * @access  Public
 */
router.get('/', userController.getAllUsers);

/**
 * @route   GET /api/v1/users/:id
 * @desc    Get user by ID
 * @access  Public
 */
router.get('/:id', userController.getUserById);

/**
 * @route   PUT /api/v1/users/:id
 * @desc    Update user
 * @access  Public
 */
router.put('/:id', validateRequest(UpdateUserDto), userController.updateUser);

/**
 * @route   DELETE /api/v1/users/:id
 * @desc    Delete user
 * @access  Public
 */
router.delete('/:id', userController.deleteUser);

export default router;
