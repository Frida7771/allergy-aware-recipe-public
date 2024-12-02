import React, { useEffect, useState } from 'react';
import CommentList from '../components/CommentList';
import CommentForm from '../components/CommentForm';
import { Comment } from '../models/comment';
import { fetchCommentsByRecipeId, addCommentToRecipe, deleteComment } from '../services/CommentService';
import styles from '../styles/components/CommentsPage.module.css';
import SinglePageMenuAppBar from '../components/SinglePageNavBar';

const CommentsPage: React.FC<{ recipeId: string }> = ({ recipeId }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadComments = async () => {
      try {
        const data = await fetchCommentsByRecipeId(recipeId);
        setComments(data);
      } catch {
        setError('Failed to fetch comments.');
      }
    };

    loadComments();
  }, [recipeId]);

  const handleAddComment = async (content: string) => {
    try {
      // Create the comment object with required fields
      const newCommentData = {
        creator: 'Anonymous', // Or use logged-in user's name if available
        content,
        createdTime: new Date().toISOString(), // Use current time
      };
  
      // Call the service function to add the comment and return the new comment
      const newComment = await addCommentToRecipe(recipeId, content);
  
      // Update the comments state with the newly added comment
      setComments((prev) => [...prev, newComment]);
    } catch (err) {
      setError('Failed to add comment.');
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    try {
      await deleteComment(commentId);
      setComments((prev) => prev.filter((comment) => comment.id !== commentId));
    } catch {
      setError('Failed to delete comment.');
    }
  };

  return (
    <div className={styles.commentsPage}>
      <SinglePageMenuAppBar pageName="Comment" />
      {error && <p className={styles.error}>{error}</p>}
      <CommentList comments={comments} onDelete={handleDeleteComment} />
      <CommentForm onAddComment={handleAddComment} />
    </div>
  );
};

export default CommentsPage;
