import { Comment } from '../models/comment';

const port = '3002'; // Ensure the backend is running on this port

/**
 * Fetches all comments for a given recipe.
 */
export const fetchCommentsByRecipeId = async (recipeId: string): Promise<Comment[]> => {
  console.log(`Fetching comments for recipe with ID: ${recipeId}`);
  const response = await fetch(`http://localhost:${port}/comments?recipeId=${recipeId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch comments');
  }
  return response.json();
};

/**
 * Fetches all comments by a given user.
 */
export const fetchCommentsByUserId = async (userId: string): Promise<Comment[]> => {
  console.log(`Fetching comments for user with ID: ${userId}`);
  const response = await fetch(`http://localhost:${port}/comments?userId=${userId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch user comments');
  }
  return response.json();
};

/**
 * Adds a new comment to a recipe.
 */
export const addComment = async (recipeId: string, content: string): Promise<Comment> => {
  const newComment = {
    recipeId,
    content,
    creator: 'Anonymous', // Or use the logged-in user's name if available
    creationTime: new Date().toISOString(),
  };

  const response = await fetch(`http://localhost:${port}/comments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newComment),
  });

  if (!response.ok) {
    throw new Error('Failed to add comment');
  }

  return response.json(); // Ensure this returns the Comment object
};

/**
 * Deletes a comment by its ID.
 */
export const deleteComment = async (commentId: string): Promise<void> => {
  console.log(`Deleting comment with ID: ${commentId}`);
  const response = await fetch(`http://localhost:${port}/comments/${commentId}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete comment');
  }
  console.log('Comment deleted successfully');
};
