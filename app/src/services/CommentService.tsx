import { Comment } from '../models/comment';

const port = '3002';

/**
 * Fetches all comments for a specific recipe by its ID.
 */
export const fetchCommentsByRecipeId = async (recipeId: string): Promise<Comment[]> => {
  console.log(`Fetching comments for recipe ID: ${recipeId}`);

  const response = await fetch(`http://localhost:${port}/comments/${recipeId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch comments');
  }

  return response.json();
};

/**
 * Adds a new comment to a specific recipe.
 */
export const addCommentToRecipe = async (recipeId: string, content: string): Promise<Comment> => {
  console.log(`Adding comment to recipe ID: ${recipeId}`);

  // Create the comment object with content and other required fields
  const commentData = {
    content,
    creator: 'Anonymous', // Or you could replace this with the actual user data if available
    createdTime: new Date().toISOString(),
  };

  const response = await fetch(`http://localhost:${port}/comments/${recipeId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commentData),
  });

  if (!response.ok) {
    throw new Error('Failed to add comment');
  }

  return response.json();
};

/**
 * Deletes a comment by its ID.
 */
export const deleteComment = async (commentId: string): Promise<void> => {
  console.log(`Deleting comment ID: ${commentId}`);

  const response = await fetch(`http://localhost:${port}/comments/${commentId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete comment');
  }
};
