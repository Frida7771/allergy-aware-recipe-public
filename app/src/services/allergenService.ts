import  {Allergen }from '../models/Allergen';
const BASE_URL = 'http://localhost:3002/api'; 



export const fetchAllergensForIngredient = async (ingredientId: string): Promise<Allergen[]> => {
  const response = await fetch(`${BASE_URL}/ingredients/${ingredientId}/allergies`);
  if (!response.ok) {
    throw new Error('Failed to fetch allergens for ingredient');
  }
  return response.json();
};


export const fetchAllAllergens = async (): Promise<Allergen[]> => {
  const response = await fetch(`${BASE_URL}/allergens`);
  if (!response.ok) {
    throw new Error('Failed to fetch all allergens');
  }
  return response.json();
};

export async function addAllergenToIngredient(ingredientId: string, allergenName: string) {
  const response = await fetch(`${BASE_URL}/ingredients/${ingredientId}/allergies`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ allergen: allergenName }), // 发送名称
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Failed to add allergen to ingredient');
  }

  return await response.json();
}


// export async function addAllergenToIngredient(ingredientId: string, allergenName: string) {
//   console.log('Sending Request:', {
//     url: `${BASE_URL}/ingredients/${ingredientId}/allergies`,
//     body: { allergen: allergenName }, // 注意这里是 allergen
//   });
  
//   const response = await fetch(`${BASE_URL}/ingredients/${ingredientId}/allergies`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ allergen: allergenName }), // 修改字段为 allergen
//   });

//   if (!response.ok) {
//     const errorText = await response.text();
//     console.error('Failed Response:', errorText);
//     throw new Error(errorText || 'Failed to add allergen to ingredient');
//   }

//   return await response.json();
// }



export const deleteAllergenFromIngredient = async (ingredientId: string, allergenId: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/ingredients/${ingredientId}/allergies/${allergenId}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete allergen from ingredient');
  }
};
