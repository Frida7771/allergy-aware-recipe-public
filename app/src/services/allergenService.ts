import  {Allergen }from '../models/Allergen';
const BASE_URL = 'http://localhost:3002/api'; 



export const fetchAllergensForIngredient = async (ingredientId: string): Promise<Allergen[]> => {
  const response = await fetch(`${BASE_URL}/ingredients/${ingredientId}/allergies`);
  if (!response.ok) {
    throw new Error('Failed to fetch allergens for ingredient');
  }
  return response.json();
};


export const fetchAllAllergens = async (): Promise<Allergen[]> => {
  const response = await fetch(`${BASE_URL}/allergens`);
  if (!response.ok) {
    throw new Error('Failed to fetch all allergens');
  }
  return response.json();
};


export const addAllergenToIngredient = async (ingredientId: string, allergenId: string): Promise<Allergen> => {
  const response = await fetch(`${BASE_URL}/ingredients/${ingredientId}/allergies`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ allergenId }),
  });
  if (!response.ok) {
    throw new Error('Failed to add allergen to ingredient');
  }
  return response.json();
};


export const deleteAllergenFromIngredient = async (ingredientId: string, allergenId: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/ingredients/${ingredientId}/allergies/${allergenId}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete allergen from ingredient');
  }
};
