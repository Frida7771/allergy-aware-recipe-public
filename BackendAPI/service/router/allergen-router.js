import express from 'express';
import { getAllAllergens } from '../controllers/allergen-controller.js';

const router = express.Router();

router.get('/', getAllAllergens);

export default router;
