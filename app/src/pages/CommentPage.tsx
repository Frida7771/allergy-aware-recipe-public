// src/pages/CommentPage.tsx
import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper } from '@mui/material';
import { Comment } from '../models/comment';
import { fetchCommentsByRecipeId, addComment, deleteComment } from '../services/CommentService';
import CommentList from '../components/CommentList';
import CommentForm from '../components/CommentForm';

import SinglePageMenuAppBar from '../components/SinglePageNavBar';

const CommentPage: React.FC<{ recipeId: string }> = ({ recipeId }) => {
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
          // Add the comment using the service
          const newComment = await addComment(recipeId, content); // Should return the new comment
      
          // Correctly add the new comment to the state
          setComments((prevComments) => [...prevComments, newComment]); // Ensure newComment is a valid Comment
        } catch (err) {
          setError('Failed to add comment.');
        }
      };
      

    const handleDeleteComment = async (commentId: string) => {
        try {
            await deleteComment(commentId);
            setComments((prevComments) => prevComments.filter((comment) => comment.id !== commentId));
        } catch {
            setError('Failed to delete comment.');
        }
    };

    return (
        <>
            <SinglePageMenuAppBar pageName="Comments" />
            <Container maxWidth="md">
                {error && <Typography variant="body1" color="error">{error}</Typography>}
                
                <Paper style={{ padding: '20px', marginTop: '20px' }}>
                    <Typography variant="h5">Comments</Typography>
                    <CommentList comments={comments} onDelete={handleDeleteComment} />
                </Paper>

                <Paper style={{ padding: '20px', marginTop: '20px' }}>
                    <Typography variant="h6">Add a new comment</Typography>
                    <CommentForm onAddComment={handleAddComment} />
                </Paper>
            </Container>
        </>
    );
};

export default CommentPage;
