import express from 'express';
import { addPatient,getPatients } from '../controllers/Patient.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';
import { get } from 'mongoose';

const router= express.Router();

router.post('/add-patient', authenticateToken, addPatient);
router.get('/getPatients', authenticateToken, getPatients);
export default router;