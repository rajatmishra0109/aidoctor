import express from 'express';
import { quickTreatment } from '../controllers/quicktreatment.controller.js';


const router= express.Router();

router.post("/quick-ai-treatment", quickTreatment);

export default router;