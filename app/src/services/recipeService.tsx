import { Recipe } from '../models/Recipe';

const port = '3002';

/**
 * Fetches a recipe by its ID.
 */
export const fetchRecipeById = async (id: string): Promise<Recipe> => {
  console.log(id);

  const response = await fetch(`http://localhost:${port}/recipes/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch recipe data');
  }
  return response.json();
};
