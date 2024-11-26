import React, { useEffect, useState } from 'react';
import HeroImage from '../components/HeroImage';
import RecipeTitle from '../components/RecipeTitle';
import RecipeRatings from '../components/RecipeRatings';
import RecipeIngredients from '../components/RecipeIngredients';
import StepByStepGuide from '../components/StepByStepGuide';
import { Recipe } from '../models/Recipe';
import { fetchRecipeById } from '../services/recipeService';
import styles from '../styles/RecipeDetailsPage.module.css';


const RecipeDetailsPage: React.FC = () => {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const recipeId = '674552438e9ab1f9daba8f43'; // Hardcoded for now
  const port = 3002; // Hardcoded for now

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const fetchedRecipe = await fetchRecipeById(recipeId, port);
        setRecipe(fetchedRecipe);
        setError(null);
      } catch (err) {
        setError('Failed to fetch the recipe data.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [recipeId, port]);

  if (loading) {
    return <p className={styles.message}>Loading...</p>;
  }

  if (error) {
    return <p className={styles.message}>{error}</p>;
  }

  if (!recipe) {
    return <p className={styles.message}>Recipe not found.</p>;
  }

  return (
    <div className={styles.recipeDetails}>
      <HeroImage imageUrl={recipe.picture || ''} />
      <RecipeTitle title={recipe.name} />
      <RecipeRatings value={recipe.rating} /> 
      <RecipeIngredients ingredients={recipe.ingredients} />
      <StepByStepGuide steps={recipe.steps} />
    </div>
  );
};

export default RecipeDetailsPage;
