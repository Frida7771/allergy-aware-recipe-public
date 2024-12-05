import React from 'react';
import { Card, CardContent, CardActions, Typography, Button } from '@mui/material';
import { Ingredient } from '../models/Ingredient';

interface IngredientCardProps {
  ingredient: Ingredient;
  onDelete: (id: string) => void;
  onUpdate: (ingredient: Ingredient) => void;
}

const IngredientCard: React.FC<IngredientCardProps> = ({ ingredient, onDelete, onUpdate }) => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">{ingredient.name}</Typography>
        <Typography variant="body2">Amount: {ingredient.amount || 'N/A'} {ingredient.unit || ''}</Typography>
        <Typography variant="body2">Creator: {ingredient.creator || 'Unknown'}</Typography>
      </CardContent>
      <CardActions>
        <Button color="primary" onClick={() => onUpdate(ingredient)}>Edit</Button>
        <Button color="secondary" onClick={() => onDelete(ingredient.id)}>Delete</Button>
      </CardActions>
    </Card>
  );
};

export default IngredientCard;
