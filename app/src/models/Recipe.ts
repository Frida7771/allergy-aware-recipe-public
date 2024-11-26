import { Ingredient } from './Ingredient';

export interface Recipe {
  id: string;
  name: string;
  steps: string[];
  picture?: string;
  creationTime?: Date;
  lastModifiedTime?: Date;
  ingredients: Ingredient[];
  creator: string;
}
