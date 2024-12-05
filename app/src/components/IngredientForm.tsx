import React, { useState } from 'react';
import { TextField, Button, Grid } from '@mui/material';
import { Ingredient } from '../models/Ingredient';

interface IngredientFormProps {
  onSubmit: (ingredient: Partial<Ingredient>) => void;
}

const IngredientForm: React.FC<IngredientFormProps> = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState<number | undefined>();
  const [unit, setUnit] = useState('');
  const [creator, setCreator] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, amount, unit, creator });
    setName('');
    setAmount(undefined);
    setUnit('');
    setCreator('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} sm={3}>
          <TextField
            label="Name"
            variant="outlined"
            fullWidth
            size="medium"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sm={2}>
          <TextField
            label="Amount"
            type="number"
            variant="outlined"
            fullWidth
            size="medium"
            value={amount || ''}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </Grid>
        <Grid item xs={12} sm={2}>
          <TextField
            label="Unit"
            variant="outlined"
            fullWidth
            size="medium"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sm={3}>
          <TextField
            label="Creator"
            variant="outlined"
            fullWidth
            size="medium"
            value={creator}
            onChange={(e) => setCreator(e.target.value)}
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
