import React from 'react';
import { Button } from '@mui/material';
import DeleteConfirmation from './RecipeDetailsDeleteConfirmation'; // Adjust the import path as needed

interface RecipeEditButtonsProps {
  userid?: string;
  recipeCreator?: string;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
  deleteDialogOpen: boolean;
  setDeleteDialogOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleDeleteRecipe: () => Promise<void>;
  buttonContainerClassName?: string;
}

const RecipeEditButtons: React.FC<RecipeEditButtonsProps> = ({
  userid,
  recipeCreator,
  setIsEditing,
  deleteDialogOpen,
  setDeleteDialogOpen,
  handleDeleteRecipe,
  buttonContainerClassName
}) => {
  // Only render if the logged-in user is the creator of the recipe
  if (userid !== recipeCreator) return null;

  return (
    <div className={buttonContainerClassName}>
      <Button
        variant="contained"
        color="primary"
        sx={{ width: '48%' }}
        onClick={() => setIsEditing(true)}
      >
        Edit Recipe
      </Button>
      <Button
        variant="contained"
        color="secondary"
        sx={{ width: '48%' }}
        onClick={() => setDeleteDialogOpen(true)}
      >
        Delete Recipe
      </Button>
      <DeleteConfirmation
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteRecipe}
      />
    </div>
  );
};

export default RecipeEditButtons;
