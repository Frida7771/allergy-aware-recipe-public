import React, { useState, useEffect } from 'react';
import { Container, Typography, Button, Paper, Stack } from '@mui/material';
import { Allergen } from '../models/Allergen';
import {Ingredient} from '../models/Ingredient';
import {
    fetchIngredients,
    fetchAllergensForIngredient,
    fetchAllAllergens,
    addAllergenToIngredient,
    deleteAllergenFromIngredient,
} from '../services/IngredientService';
import AllergenList from '../components/AllergenList';
import AllergenSelector from '../components/AllergenSelector';
import SinglePageMenuAppBar from '../components/SinglePageNavBar';

const IngredientPage: React.FC = () => {
    const [ingredients, setIngredients] = useState<Ingredient[]>([]);
    const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
    const [allergens, setAllergens] = useState<Allergen[]>([]);
    const [allAllergens, setAllAllergens] = useState<Allergen[]>([]);

    useEffect(() => {
        const loadIngredients = async () => {
            const data = await fetchIngredients();
            setIngredients(data);
        };
        const loadAllAllergens = async () => {
            const data = await fetchAllAllergens();
            setAllAllergens(data);
        };
        loadIngredients();
        loadAllAllergens();
    }, []);

    useEffect(() => {
        const loadAllergens = async () => {
            if (selectedIngredient) {
                const data = await fetchAllergensForIngredient(selectedIngredient.id);
                setAllergens(data);
            }
        };
        loadAllergens();
    }, [selectedIngredient]);

    const handleAddAllergen = async (allergenId: string) => {
        if (!selectedIngredient) return;
        const addedAllergen = await addAllergenToIngredient(selectedIngredient.id, allergenId);
        setAllergens((prevAllergens) => [...prevAllergens, addedAllergen]);
    };

    const handleDeleteAllergen = async (allergenId: string) => {
        if (!selectedIngredient) return;
        await deleteAllergenFromIngredient(selectedIngredient.id, allergenId);
        setAllergens((prevAllergens) => prevAllergens.filter((allergen) => allergen.id !== allergenId));
    };

    return (
        <>
        <SinglePageMenuAppBar pageName="Ingredient" />
        <Container maxWidth="md">
            {/* <Typography variant="h4" gutterBottom>
                Ingredients Manager
            </Typography> */}
            
            <Stack direction="row" spacing={2}>
                {ingredients.map((ingredient) => (
                    <Button
                        key={ingredient.id}
                        variant={selectedIngredient?.id === ingredient.id ? 'contained' : 'outlined'}
                        onClick={() => setSelectedIngredient(ingredient)}
                    >
                        {ingredient.name}
                    </Button>
                ))}
            </Stack>
            {selectedIngredient && (
                <Paper style={{ padding: '20px', marginTop: '20px' }}>
                    <Typography variant="h5">Allergens for {selectedIngredient.name}</Typography>
                    <AllergenList allergens={allergens} onDelete={handleDeleteAllergen} />
                    <AllergenSelector allergens={allAllergens} onAdd={handleAddAllergen} />
                </Paper>
            )}
        </Container>
        </>
    );
};

export default IngredientPage;
