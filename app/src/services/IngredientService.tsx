import axios from 'axios';
import { Allergen } from '../models/Allergen';
import {Ingredient} from '../models/Ingredient';

const BASE_URL = 'http://localhost:3000/api'; // 替换为你的后端地址

export const fetchIngredients = async (): Promise<Ingredient[]> => {
    const response = await axios.get(`${BASE_URL}/ingredients`);
    return response.data;
};

export const fetchAllergensForIngredient = async (ingredientId: string): Promise<Allergen[]> => {
    const response = await axios.get(`${BASE_URL}/ingredients/${ingredientId}/allergies`);
    return response.data;
};

export const fetchAllAllergens = async (): Promise<Allergen[]> => {
    const response = await axios.get(`${BASE_URL}/allergens`);
    return response.data;
};

export const addAllergenToIngredient = async (ingredientId: string, allergenId: string): Promise<Allergen> => {
    const response = await axios.post(`${BASE_URL}/ingredients/${ingredientId}/allergies`, { allergenId });
    return response.data;
};

export const deleteAllergenFromIngredient = async (ingredientId: string, allergenId: string): Promise<void> => {
    await axios.delete(`${BASE_URL}/ingredients/${ingredientId}/allergies/${allergenId}`);
};
