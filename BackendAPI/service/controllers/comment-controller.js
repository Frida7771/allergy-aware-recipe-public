import * as commentService from "../services/comment-service.js";
import { successResponse, errorResponse } from "./response-handler.js";

/**
 * Retrieve all comments for a specific recipe
 */
export const getCommentsByRecipeId = async (req, res) => {
    const { recipeId } = req.params;
    try {
        const comments = await commentService.getCommentsByRecipeId(recipeId);
        const response = comments.map((comment) => ({
            ...comment._doc,
            id: comment._id,
            _id: undefined,
        }));
        successResponse(res, 200, response);
    } catch (error) {
        errorResponse(res, 500, error.message);
    }
};

/**
 * Retrieve all comments for a specific user
 */
/**
 * Retrieve all comments for a specific user
 */
export const getCommentsByUserId = async (req, res) => {
    const { userId } = req.params;
    try {
        const comments = await commentService.getCommentsByUserId(userId);

        // Format comments if necessary (e.g., remove _id, etc.)
        const response = comments.map((comment) => ({
            ...comment._doc,
            id: comment._id,
            _id: undefined,
        }));

        successResponse(res, 200, response); // Send back comments with userName instead of userId
    } catch (error) {
        errorResponse(res, 500, error.message);
    }
};

/**
 * Add a comment to a specific recipe
 */
export const addCommentToRecipe = async (req, res) => {
    const { recipeId } = req.params;
    try {
        const comment = await commentService.addCommentToRecipe(recipeId, req.body);
        const response = {
            ...comment._doc,
            id: comment._id,
            _id: undefined,
        };
        successResponse(res, 201, response);
    } catch (error) {
        errorResponse(res, 400, error.message);
    }
};

/**
 * Delete a specific comment
 */
export const deleteComment = async (req, res) => {
    const { commentId } = req.params;
    try {
        await commentService.deleteComment(commentId);
        successResponse(res, 204, null);
    } catch (error) {
        errorResponse(res, error.message.includes("not found") ? 404 : 500, error.message);
    }
};

/**
 * Add a comment for a specific user
 */
export const addCommentByUserId = async (req, res) => {
    const { userId } = req.params; // Extract userId from URL parameters
    const { id, recipeId, content } = req.body; // Extract all required fields from the request body

    try {
        // Pass all fields to the service function
        const newComment = await commentService.addCommentByUserId(userId, { id, recipeId, content});

        // Respond with the created comment
        successResponse(res, 201, newComment);
    } catch (error) {
        errorResponse(res, 500, error.message);
    }
};



/**
 * Delete a specific comment by user ID
 */
export const deleteCommentByUserId = async (req, res) => {
    const { userId, commentId } = req.params;
    try {
        const result = await commentService.deleteCommentByUserId(userId, commentId);
        if (!result) {
            throw new Error("Comment not found or does not belong to the user");
        }
        successResponse(res, 204, null);
    } catch (error) {
        errorResponse(res, error.message.includes("not found") ? 404 : 500, error.message);
    }
};
