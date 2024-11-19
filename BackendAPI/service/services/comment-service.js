import Comment from "../models/comment.js";

/**
 * Get all comments for a specific recipe
 */
export const getCommentsByRecipeId = async (recipeId) => {
    try {
        return await Comment.find({ recipeId });
    } catch (error) {
        throw new Error(`Error fetching comments for recipe ID ${recipeId}: ${error.message}`);
    }
};

/**
 * Add a comment to a specific recipe
 */
export const addCommentToRecipe = async (recipeId, commentData) => {
    try {
        const newComment = new Comment({
            ...commentData,
            recipeId, // Ensure the recipeId is correctly associated
        });
        return await newComment.save();
    } catch (error) {
        throw new Error(`Error adding comment to recipe ID ${recipeId}: ${error.message}`);
    }
};

/**
 * Delete all comments for a specific recipe
 */
export const deleteCommentsByRecipeId = async (recipeId) => {
    try {
        const result = await Comment.deleteMany({ recipeId });
        if (result.deletedCount === 0) {
            throw new Error("Comments not found for the specified recipe ID");
        }
    } catch (error) {
        throw new Error(`Error deleting comments for recipe ID ${recipeId}: ${error.message}`);
    }
};
