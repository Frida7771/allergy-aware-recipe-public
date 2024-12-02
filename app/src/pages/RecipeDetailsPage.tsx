import React from 'react';
import { useParams } from 'react-router-dom';
import HeroImage from '../components/HeroImage';
import RecipeTitle from '../components/RecipeTitle';
import RecipeRatings from '../components/RecipeRatings';
import RecipeIngredients from '../components/RecipeIngredients';
import StepByStepGuide from '../components/StepByStepGuide';
import { useRecipe } from '../hooks/useRecipe';
import styles from '../styles/RecipeDetailsPage.module.css';
import SinglePageMenuAppBar from '../components/SinglePageNavBar';

const RecipeDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  if (!id) {
    return <p>Error: Recipe ID is missing.</p>;
  }
  const { recipe, loading, error } = useRecipe(id);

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
    <>
    <SinglePageMenuAppBar pageName="Recipe" />
    <div className={styles.recipeDetails}>
      <HeroImage imageUrl={recipe.picture || ''} />
      <RecipeTitle title={recipe.name} />
      <RecipeRatings value={recipe.rating} />
      <RecipeIngredients ingredients={recipe.ingredients} />
      <StepByStepGuide steps={recipe.steps} />
    </div>
    </>
  );
};

export default RecipeDetailsPage;
