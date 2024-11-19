import AllergenModel from '../models/Allergen.js';

// Get all allergens
export const getAllAllergens = async (req, res) => {
    try {
        const allergens = await AllergenModel.find();
        res.status(200).json(allergens);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// create new allergen
export const createAllergen = async (req, res) => {
    try {
        const newAllergen = new AllergenModel(req.body);
        await newAllergen.save();
        res.status(201).json(newAllergen);
    } catch (error) {
        res.status(400).json({ error: 'Bad request - Invalid input' });
    }
};
