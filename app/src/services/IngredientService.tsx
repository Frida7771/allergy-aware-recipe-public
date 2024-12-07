import { Ingredient } from '../models/Ingredient';

const BASE_URL = 'http://localhost:3002/api/ingredients';


export const fetchIngredients = async (): Promise<Ingredient[]> => {
    const response = await fetch(BASE_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch ingredients');
    }
  
    const data = await response.json();
  
    return data.map((ingredient: any) => ({
      ...ingredient,
      id: ingredient._id, 
    }));
  };
  

  

  export const addIngredient = async (ingredient: { name: string }): Promise<Ingredient> => {
    const response = await fetch('http://localhost:3002/api/ingredients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ingredient), // 确保只包含 `{ name }`
    });
  
    if (!response.ok) {
      const errorDetails = await response.json();
      console.error('Error details:', errorDetails); // 打印具体错误
      throw new Error(errorDetails.error || 'Failed to add ingredient');
    }
  
    return response.json();
  };
  
  

export const deleteIngredient = async (id: string): Promise<void> => {
    console.log(`Deleting ingredient with ID: ${id}`); // 调试信息
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  
    if (!response.ok) {
      throw new Error(`Failed to delete ingredient with ID: ${id}`);
    }
  };
  
  

export const updateIngredient = async (id: string, data: Partial<Ingredient>): Promise<Ingredient> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to update ingredient');
  return response.json();
};
