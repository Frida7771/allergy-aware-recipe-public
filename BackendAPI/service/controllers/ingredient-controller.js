import IngredientModel from '../models/Ingredient.js';

// get all ingredients
export const getAllIngredients = async (req, res) => {
    try {
        const ingredients = await IngredientModel.find();
        res.status(200).json(ingredients);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// create ingredients
export const createIngredient = async (req, res) => {
    try {
        const newIngredient = new IngredientModel(req.body);
        await newIngredient.save();
        res.status(201).json(newIngredient);
    } catch (error) {
        res.status(400).json({ error: 'Bad request - Invalid input' });
    }
};

// update ingredients
export const updateIngredient = async (req, res) => {
    try {
        const updatedIngredient = await IngredientModel.findByIdAndUpdate(req.params.ingredientId, req.body, { new: true });
        if (!updatedIngredient) {
            return res.status(404).json({ error: 'Ingredient not found' });
        }
        res.status(200).json(updatedIngredient);
    } catch (error) {
        res.status(400).json({ error: 'Bad request - Invalid input' });
    }
};

// delete ingredients
export const deleteIngredient = async (req, res) => {
    try {
        const deletedIngredient = await IngredientModel.findByIdAndDelete(req.params.ingredientId);
        if (!deletedIngredient) {
            return res.status(404).json({ error: 'Ingredient not found' });
        }
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
