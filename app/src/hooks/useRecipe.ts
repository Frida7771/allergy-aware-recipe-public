import { useState, useEffect } from 'react';
import { Recipe } from '../models/Recipe';
import { fetchRecipeById } from '../services/recipeService';

/**
 * Custom hook to fetch a recipe by its ID.
 */
export const useRecipe = (id: string) => {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const fetchedRecipe = await fetchRecipeById(id);
        setRecipe(fetchedRecipe);
        setError(null);
      } catch {
        setError('Failed to fetch the recipe data.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  return { recipe, loading, error };
};
