import express from "express";
import * as commentController from "../controllers/comment-controller.js";

const router = express.Router();

// Route to retrieve all comments for a specific recipe
router.get("/:recipeId", commentController.getCommentsByRecipeId);

// Route to add a new comment to a specific recipe
router.post("/:recipeId", commentController.addCommentToRecipe);

// Route to delete all comments for a specific recipe
router.delete("/:recipeId", commentController.deleteCommentsByRecipeId);

export default router;
