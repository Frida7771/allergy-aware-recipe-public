import { Ingredient } from '../models/Ingredient';

const BASE_URL = 'http://localhost:3002/api/ingredients';

export const fetchIngredients = async (): Promise<Ingredient[]> => {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error('Failed to fetch ingredients');
  return response.json();
};

export const addIngredient = async (ingredient: Partial<Ingredient>): Promise<Ingredient> => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ingredient),
  });
  if (!response.ok) throw new Error('Failed to add ingredient');
  return response.json();
};

export const deleteIngredient = async (id: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!response.ok) throw new Error('Failed to delete ingredient');
};

export const updateIngredient = async (id: string, data: Partial<Ingredient>): Promise<Ingredient> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to update ingredient');
  return response.json();
};
