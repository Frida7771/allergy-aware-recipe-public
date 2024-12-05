import { Allergen } from '../models/Allergen';

const BASE_URL = 'http://localhost:3002/api/allergens';

export const fetchAllergens = async (): Promise<Allergen[]> => {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error('Failed to fetch allergens');
  return response.json();
};

export const addAllergenToIngredient = async (
  ingredientId: string,
  allergenId: string
): Promise<void> => {
  const response = await fetch(`${BASE_URL}/${ingredientId}/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ allergenId }),
  });
  if (!response.ok) throw new Error('Failed to add allergen');
};

export const removeAllergenFromIngredient = async (
  ingredientId: string,
  allergenId: string
): Promise<void> => {
  const response = await fetch(`${BASE_URL}/${ingredientId}/allergens/${allergenId}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to remove allergen');
};
