import express from 'express';
import { getAllIngredients, createIngredient, updateIngredient, deleteIngredient } from '../controllers/ingredient-controller.js';

const router = express.Router();

router.get('/', getAllIngredients);
router.post('/', createIngredient);
router.put('/:ingredientId', updateIngredient);
router.delete('/:ingredientId', deleteIngredient);

export default router;
