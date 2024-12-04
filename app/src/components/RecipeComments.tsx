import React, { useState, useEffect } from 'react';
import { Button, TextField } from '@mui/material';
import { Comment } from '../models/comment';
import { fetchCommentsByRecipeId, addComment, deleteComment } from '../services/CommentService'
import styles from '../styles/RecipeComments.module.css';

interface RecipeCommentsProps {
  recipeId: string;
  creator: string; // This would come from the logged-in user's info
}

const RecipeComments: React.FC<RecipeCommentsProps> = ({ recipeId, creator }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState<string>('');
  
  const loadComments = async () => {
    try {
      const fetchedComments = await fetchCommentsByRecipeId(recipeId);
      setComments(fetchedComments);
    } catch (err) {
      console.error('Failed to fetch comments:', err);
    }
  };

  useEffect(() => {
    loadComments();
  }, [recipeId]);

  const handleAddComment = async () => {
    if (!newComment) return;

    const comment: Comment = {
      id: Date.now().toString(),
      recipeId,
      creator,
      creationTime: new Date().toISOString(),
      content: newComment,
    };

    try {
      await addComment(comment);
      setNewComment('');
      loadComments(); // Reload comments after adding one
    } catch (err) {
      console.error('Failed to add comment:', err);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    try {
      await deleteComment(commentId);
      loadComments(); // Reload comments after deletion
    } catch (err) {
      console.error('Failed to delete comment:', err);
    }
  };

  return (
    <div className={styles.commentSection}>
      <h3>Comments</h3>
      <div className={styles.commentList}>
        {comments.map((comment) => (
          <div key={comment.id} className={styles.comment}>
            <p><strong>{comment.creator}</strong> - {new Date(comment.creationTime).toLocaleString()}</p>
            <p>{comment.content}</p>
            {comment.creator === creator && (
              <Button variant="outlined" color="error" onClick={() => handleDeleteComment(comment.id)}>
                Delete
              </Button>
            )}
          </div>
        ))}
      </div>
      <div className={styles.addComment}>
        <TextField
          label="Add a Comment"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          fullWidth
          multiline
          rows={4}
        />
        <Button variant="contained" color="primary" onClick={handleAddComment}>
          Submit Comment
        </Button>
      </div>
    </div>
  );
};

export default RecipeComments;
