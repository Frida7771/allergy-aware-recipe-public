import express from 'express';
import { getAllAllergens } from '../controllers/allergenController.js';

const router = express.Router();

router.get('/', getAllAllergens);

export default router;
