import * as recipeService from './../service/recipe-service.js';
import { successResponse, errorResponse } from './../utils/response-handler.js';

/**
 * Retrieve all recipes
 */
export const getAllRecipes = async (req, res) => {
    try {
        const recipes = await recipeService.getAllRecipes();
        successResponse(res, 200, recipes);
    } catch (error) {
        errorResponse(res, 500, error.message);
    }
};

/**
 * Retrieve a recipe by ID
 */
export const getRecipeById = async (req, res) => {
    const { recipeId } = req.params;
    try {
        const recipe = await recipeService.getRecipeById(recipeId);
        successResponse(res, 200, recipe);
    } catch (error) {
        errorResponse(res, error.message.includes('not found') ? 404 : 500, error.message);
    }
};

/**
 * Create a new recipe
 */
export const createRecipe = async (req, res) => {
    try {
        const recipe = await recipeService.createRecipe(req.body);
        successResponse(res, 201, recipe);
    } catch (error) {
        errorResponse(res, 400, error.message);
    }
};

/**
 * Update a recipe by ID
 */
export const updateRecipe = async (req, res) => {
    const { recipeId } = req.params;
    try {
        const recipe = await recipeService.updateRecipe(recipeId, req.body);
        successResponse(res, 200, recipe);
    } catch (error) {
        errorResponse(res, error.message.includes('not found') ? 404 : 500, error.message);
    }
};

/**
 * Delete a recipe by ID
 */
export const deleteRecipe = async (req, res) => {
    const { recipeId } = req.params;
    try {
        await recipeService.deleteRecipe(recipeId);
        successResponse(res, 204, null);
    } catch (error) {
        errorResponse(res, error.message.includes('not found') ? 404 : 500, error.message);
    }
};
