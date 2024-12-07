import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Paper,
  Button,
  Stack,
  Box,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import IngredientCard from '../components/IngredientCard';
import IngredientForm from '../components/IngredientForm';
import AllergenList from '../components/AllergenList';
import AllergenSelector from '../components/AllergenSelector';
import {
  fetchIngredients,
  addIngredient,
  deleteIngredient,
  updateIngredient,
} from '../services/IngredientService';
import {
  fetchAllergensForIngredient,
  addAllergenToIngredient,
  deleteAllergenFromIngredient,
  fetchAllAllergens,
} from '../services/allergenService';
import { Ingredient } from '../models/Ingredient';
import { Allergen } from '../models/Allergen';
import SinglePageMenuAppBar from '../components/SinglePageNavBar';

const IngredientPage: React.FC = () => {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [allergens, setAllergens] = useState<Allergen[]>([]);
  const [allAllergens, setAllAllergens] = useState<Allergen[]>([]);

  // load ingredients and allergens
  useEffect(() => {
    const loadData = async () => {

      const ingredientData = await fetchIngredients();
      console.log('Fetched ingredients:', ingredientData);
      const allergenData = await fetchAllAllergens();
      setIngredients(ingredientData);
      setAllAllergens(allergenData);
    };
    loadData();
  }, []);

  // load selected Ingredient‘allergens
  useEffect(() => {
    if (selectedIngredient) {
      const loadAllergens = async () => {
        const allergenData = await fetchAllergensForIngredient(selectedIngredient.id);
        setAllergens(allergenData);
      };
      loadAllergens();
    } else {
      setAllergens([]);
    }
  }, [selectedIngredient]);


  const handleAdd = async (ingredient: Partial<Ingredient>) => {
    if (!ingredient.name || ingredient.name.trim() === '') {
      alert('Ingredient name is required');
      return;
    }
    try {
      const newIngredient = await addIngredient(ingredient);
      setIngredients((prev) => [...prev, newIngredient]);
    } catch (error) {
      console.error('Error adding ingredient:', error);
      alert('Failed to add ingredient. Please try again.');
    }
  };
  


  const handleDelete = async (id: string) => {
    try {
      console.log(`Attempting to delete ingredient with ID: ${id}`);
      await deleteIngredient(id); // 调用服务层函数
      setIngredients((prev) => prev.filter((ingredient) => ingredient.id !== id)); // 更新状态
      console.log(`Deleted ingredient with ID: ${id}`);
    } catch (error) {
      alert(`Error deleting ingredient: ${error.message}`);
    }
  };




  const handleUpdate = async (updatedIngredient: Ingredient) => {
    const updated = await updateIngredient(updatedIngredient.id, updatedIngredient);
    setIngredients((prev) =>
      prev.map((ingredient) =>
        ingredient.id === updated.id ? updated : ingredient
      )
    );
  };

  const handleAddAllergen = async (allergenName: string) => {
    if (!selectedIngredient || !allergenName.trim()) {
      console.error('Missing required data:', { selectedIngredient, allergenName });
      return;
    }
  
    try {
      console.log('Adding allergen:', allergenName);
      const newAllergen = await addAllergenToIngredient(selectedIngredient.id, allergenName.trim());
      
      // 更新过敏原列表
      setAllergens((prev) => [...prev, newAllergen]);
  
      console.log('Allergen added successfully:', newAllergen);
    } catch (error) {
      console.error('Failed to add allergen:', error);
    }
  };
  
  
  

  const handleDeleteAllergen = async (allergenId: string) => {
    if (selectedIngredient) {
      await deleteAllergenFromIngredient(selectedIngredient.id, allergenId);
      setAllergens((prev) => prev.filter((allergen) => allergen.id !== allergenId));
    }
  };

  return (
    <>
      <Box
        sx={(theme) => ({
          marginTop: `${theme.mixins.toolbar.minHeight}px`, // Default height
          [theme.breakpoints.up('xs')]: {
            '@media (orientation: landscape)': {
              marginTop: `48px`, // Landscape mode for xs
            },
          },
          [theme.breakpoints.up('sm')]: {
            marginTop: `64px`, // Larger screens
          },
        })}
      >
      <SinglePageMenuAppBar pageName="Ingredient" />
      <div>
        <Container style={{ marginTop: '20px' }}>
          <Typography variant="h4" gutterBottom>
            Ingredients Manager
          </Typography>

          { }
          <IngredientForm onSubmit={handleAdd} />

          { }
          <Grid container spacing={2} style={{ marginTop: '20px' }}>
            {ingredients.map((ingredient) => (
              <Grid item xs={12} sm={6} md={4} key={ingredient.id}>
                <IngredientCard
                  ingredient={ingredient}
                  onDelete={handleDelete}
                  onUpdate={handleUpdate}
                  onSelect={() => setSelectedIngredient(ingredient)}
                />
              </Grid>
            ))}
          </Grid>

          { }
          {selectedIngredient && (
            <Paper style={{ padding: '20px', marginTop: '20px' }}>
              <Typography variant="h5">
                Allergens for {selectedIngredient.name}
              </Typography>
              <AllergenList allergens={allergens} onDelete={handleDeleteAllergen} />
              <AllergenSelector allergens={allAllergens} onAdd={handleAddAllergen} />
            </Paper>
          )}
        </Container>
      </div>
      </Box>
    </>
  );
};

export default IngredientPage;
