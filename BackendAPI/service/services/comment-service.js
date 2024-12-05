import Comment from "../models/comment.js";

/**
 * Get all comments for a specific recipe
 */
export const getCommentsByRecipeId = async (recipeId) => {
    try {
        return await Comment.find( {recipeId });
    } catch (error) {
        throw new Error(`Error fetching comments for recipe ID ${recipeId}: ${error.message}`);
    }
};

/**
 * Get all comments for a specific user
 */
export const getCommentsByUserId = async (userId) => {
    try {
        return await Comment.find({ creator: userId });
    } catch (error) {
        throw new Error(`Error fetching comments for user ID ${userId}: ${error.message}`);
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
export const deleteComment = async (commentId) => {
    try {
        const result = await Comment.findByIdAndDelete(commentId);
        if (!result) {
            throw new Error("Comment not found");
        }
    } catch (error) {
        throw new Error(`Error deleting comment with ID ${commentId}: ${error.message}`);
    }
};
