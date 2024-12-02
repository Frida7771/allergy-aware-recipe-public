import React, { useEffect, useState } from 'react';
import { Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom'; // Add useNavigate
import styles from '../styles/components/RecipeBoard.module.css';
import RecipeCard from './RecipeCard';
import { fetchRecipes } from '../services/recipeService';
import { Recipe } from '../models/Recipe';

const RecipeBoard: React.FC = () => {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const navigate = useNavigate(); // Initialize navigation hook

    useEffect(() => {
        const getRecipes = async () => {
            try {
                const data = await fetchRecipes();
                setRecipes(data);
            } catch (error) {
                console.error('Failed to fetch recipes:', error);
            }
        };

        getRecipes();
    }, []);

    return (
        <Grid container spacing={3} className={styles.grid}>
            {recipes.map((recipe) => (
                <Grid item key={recipe.id} xs={12} sm={6} md={4} lg={3}>
                    <RecipeCard
                        name={recipe.name}
                        picture={recipe.picture}
                        rating={recipe.rating}
                        onClick={() => navigate(`/recipe/${recipe.id}`)} // Pass navigation function
                    />
                </Grid>
            ))}
        </Grid>
    );
};

export default RecipeBoard;
