
import { Router } from 'express';
import { router as usersRouter } from './users.js';
import { router as postsRouter } from './posts.js';
import { router as authRouter } from './auth.js';
import { router as socialRouter } from './social.js';

export const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

router.use('/api/users', usersRouter);
router.use('/api/posts', postsRouter);
router.use('/api/auth', authRouter);
router.use('/api/social', socialRouter);
