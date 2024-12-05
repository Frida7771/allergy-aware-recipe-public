import React from 'react';
import { Card, CardContent, CardActions, Button, Typography } from '@mui/material';
import { Ingredient } from '../models/Ingredient';

interface IngredientCardProps {
  ingredient: Ingredient;
  onDelete: (id: string) => void;
  onUpdate: (updatedIngredient: Ingredient) => void;
  onSelect: () => void; // 添加此属性
}

const IngredientCard: React.FC<IngredientCardProps> = ({ ingredient, onDelete, onUpdate, onSelect }) => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">{ingredient.name}</Typography>
        <Typography variant="body2">
          Amount: {ingredient.amount || 'N/A'} {ingredient.unit || ''}
        </Typography>
        <Typography variant="body2">Creator: {ingredient.creator || 'Unknown'}</Typography>
      </CardContent>
      <CardActions>
        <Button color="primary" onClick={() => onUpdate(ingredient)}>
          EDIT
        </Button>
        <Button
        color="secondary"
        onClick={() => {
        console.log(`Delete button clicked for ID: ${ingredient.id}`); 
        console.log('Ingredient in IngredientCard:', ingredient);
        onDelete(ingredient.id); 
        }}
        >
        DELETE
        </Button>

        <Button color="primary" onClick={onSelect}> {}
          SELECT
        </Button>
      </CardActions>
    </Card>
  );
};

export default IngredientCard;
