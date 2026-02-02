import { Router } from 'express';
import { IsEmail, IsNotEmpty, IsOptional, Length, MinLength } from 'class-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../db';
import { User } from '../models/User';
import { validateBody } from '../middleware/validate';
import { auth, authorize } from '../middleware/auth';
import { AppError } from '../middleware/error';
import config from '../config';

const router = Router();
const userRepo = () => db.getRepository(User);

// --- DTOs ---
class RegisterDto {
  @IsNotEmpty() @Length(2, 100) name!: string;
  @IsNotEmpty() @IsEmail() email!: string;
  @IsNotEmpty() @MinLength(6) password!: string;
}

class LoginDto {
  @IsNotEmpty() @IsEmail() email!: string;
  @IsNotEmpty() password!: string;
}

class UpdateUserDto {
  @IsOptional() @Length(2, 100) name?: string;
  @IsOptional() @IsEmail() email?: string;
}

// --- Auth Routes ---
router.post('/register', validateBody(RegisterDto), async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const exists = await userRepo().findOne({ where: { email } });
    if (exists) {
      throw new AppError('Email already in use', 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = userRepo().create({ name, email, password: hashedPassword });
    await userRepo().save(user);

    const { password: _, ...result } = user;
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
});

router.post('/login', validateBody(LoginDto), async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await userRepo()
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email })
      .getOne();

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new AppError('Invalid credentials', 401);
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, config.jwtSecret, {
      expiresIn: '7d',
    });

    res.json({ token });
  } catch (err) {
    next(err);
  }
});

// --- Protected Routes ---
router.get('/me', auth, async (req, res, next) => {
  try {
    const user = await userRepo().findOne({ where: { id: req.user!.id } });
    if (!user) throw new AppError('User not found', 404);
    res.json(user);
  } catch (err) {
    next(err);
  }
});

// --- Admin Routes ---
router.get('/', auth, authorize('admin'), async (_req, res, next) => {
  try {
    const users = await userRepo().find({ order: { createdAt: 'DESC' } });
    res.json(users);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', auth, authorize('admin'), async (req, res, next) => {
  try {
    const user = await userRepo().findOne({ where: { id: req.params.id } });
    if (!user) throw new AppError('User not found', 404);
    res.json(user);
  } catch (err) {
    next(err);
  }
});

router.put(
  '/:id',
  auth,
  authorize('admin'),
  validateBody(UpdateUserDto),
  async (req, res, next) => {
    try {
      const user = await userRepo().findOne({ where: { id: req.params.id } });
      if (!user) throw new AppError('User not found', 404);

      if (req.body.email && req.body.email !== user.email) {
        const exists = await userRepo().findOne({ where: { email: req.body.email } });
        if (exists) throw new AppError('Email already in use', 409);
      }

      Object.assign(user, req.body);
      await userRepo().save(user);
      res.json(user);
    } catch (err) {
      next(err);
    }
  }
);

router.delete('/:id', auth, authorize('admin'), async (req, res, next) => {
  try {
    const user = await userRepo().findOne({ where: { id: req.params.id } });
    if (!user) throw new AppError('User not found', 404);
    await userRepo().remove(user);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
