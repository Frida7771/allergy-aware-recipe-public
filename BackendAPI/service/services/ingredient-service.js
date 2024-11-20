import Ingredient from '../models/Ingredient.js';


export const getAllIngredients = async () => {
    return await Ingredient.find().populate('allergens');
};


export const createIngredient = async (data) => {
    const ingredient = new Ingredient(data);
    return await ingredient.save();
};


export const getIngredientById = async (id) => {
    return await Ingredient.findById(id).populate('allergens');
};

export const updateIngredient = async (id, data) => {
    return await Ingredient.findByIdAndUpdate(id, data, { new: true });
};


export const deleteIngredient = async (id) => {
    return await Ingredient.findByIdAndDelete(id);
};
