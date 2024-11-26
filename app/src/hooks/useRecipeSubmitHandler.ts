import { useCreateRecipe } from "../hooks/useCreateRecipe";
import { Recipe } from "../models/Recipe";

export const useRecipeSubmitHandler = (onSuccess: () => void) => {
  const { createRecipe, loading, error } = useCreateRecipe();

  const handleRecipeSubmit = async (data: {
    name: string;
    picture: string;
    steps: string[];
    ingredients: {
      name: string;
      amount: number;
      unit: string;
      allergy: string;
    }[];
  }) => {
    const recipe: Recipe = {
      id: Math.random().toString(36).substring(2, 11),
      name: data.name,
      creator: "user123", // Placeholder for logged-in user
      steps: data.steps,
      picture: data.picture,
      ingredients: data.ingredients.map((ingredient, index) => ({
        id: index.toString(),
        ...ingredient,
        creator: "user123",
      })),
    };

    await createRecipe(recipe);

    if (!error) {
      console.log("Recipe successfully created");
      onSuccess();
    } else {
      console.error("Failed to create recipe:", error);
    }
  };

  return { handleRecipeSubmit, loading, error };
};
