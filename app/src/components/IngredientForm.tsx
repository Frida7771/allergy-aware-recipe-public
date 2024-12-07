import React, { useState } from 'react';
import { TextField, Button, Grid } from '@mui/material';
import { Ingredient } from '../models/Ingredient';

interface IngredientFormProps {
  onSubmit: (ingredient: Partial<Ingredient>) => void;
}

const IngredientForm: React.FC<IngredientFormProps> = ({ onSubmit }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit({ name });
      setName('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} sm={10}>
          <TextField
            label="Ingredient Name"
            variant="outlined"
            fullWidth
            size="medium"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sm={2}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            style={{ height: '100%' }}
          >
            Add Ingredient
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default IngredientForm;
