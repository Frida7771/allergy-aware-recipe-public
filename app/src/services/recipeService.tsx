import { Recipe } from '../models/Recipe';

/**
 * Fetch a recipe by its ID from the backend API.
 */
export const fetchRecipeById = async (recipeId: string, port: number): Promise<Recipe> => {
  const apiUrl = `http://localhost:${port}/recipes/${recipeId}`;

  const response = await fetch(apiUrl);
  if (!response.ok) {
    throw new Error(`Error fetching recipe: ${response.status}`);
  }

  return response.json();
};
