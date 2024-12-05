import React, { useEffect, useState } from 'react';
import { fetchIngredients, addIngredient, deleteIngredient, updateIngredient } from '../services/IngredientService';
import { Ingredient } from '../models/Ingredient';
import IngredientCard from '../components/IngredientCard';
import IngredientForm from '../components/IngredientForm';
import { Container, Typography } from '@mui/material';
import MenuAppBar from '../components/HomePageNavBar'; 
import  Grid  from '@mui/material/Grid';
const IngredientsPage: React.FC = () => {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);

  useEffect(() => {
    const loadIngredients = async () => {
      const data = await fetchIngredients();
      setIngredients(data);
    };
    loadIngredients();
  }, []);

  const handleAdd = async (ingredient: Partial<Ingredient>) => {
    const newIngredient = await addIngredient(ingredient);
    setIngredients((prev) => [...prev, newIngredient]);
  };

  const handleDelete = async (id: string) => {
    await deleteIngredient(id);
    setIngredients((prev) => prev.filter((ingredient) => ingredient.id !== id));
  };

  const handleUpdate = async (updatedIngredient: Ingredient) => {
    const updated = await updateIngredient(updatedIngredient.id, updatedIngredient);
    setIngredients((prev) =>
      prev.map((ingredient) => (ingredient.id === updated.id ? updated : ingredient))
    );
  };

  return (
    <div>
      <MenuAppBar isGuest={false} /> {/* 在页面顶部渲染导航栏 */}
      <Container>
        <Typography variant="h4" gutterBottom>
          Ingredients
        </Typography>
        <IngredientForm onSubmit={handleAdd} />
        <Grid container spacing={2}>
          {ingredients.map((ingredient) => (
            <Grid item xs={12} sm={6} md={4} key={ingredient.id}>
              <IngredientCard ingredient={ingredient} onDelete={handleDelete} onUpdate={handleUpdate} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </div>
  );
};

export default IngredientsPage;
