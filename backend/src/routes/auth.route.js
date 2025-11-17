import express from 'express';
import { signup,login,getDoctors } from '../controllers/auth.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';
import { get } from 'http';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/getDoctors',authenticateToken,getDoctors);
export default router;