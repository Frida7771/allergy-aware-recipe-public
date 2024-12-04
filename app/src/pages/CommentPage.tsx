import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper } from '@mui/material';
import { Comment } from '../models/comment';
import { fetchCommentsByRecipeId, addComment, deleteComment } from '../services/CommentService';  // Changed to fetch by user
import CommentList from '../components/CommentList';
import CommentForm from '../components/CommentForm';

import SinglePageMenuAppBar from '../components/SinglePageNavBar';

const CommentPage: React.FC = () => {
    const [comments, setComments] = useState<Comment[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [userId, setUserId] = useState<string>('');  // Assume we get this from a logged-in user

    useEffect(() => {
        const loadComments = async () => {
            try {
                const data = await fetchCommentsByRecipeId(userId);  // Fetch comments for the logged-in user
                setComments(data);
            } catch {
                setError('Failed to fetch comments.');
            }
        };

        if (userId) {
            loadComments();
        }
    }, [userId]);  // Re-run when userId changes

    const handleAddComment = async (content: string) => {
        try {
            // Ensure you pass both userId and content to the addComment function
            const newComment = await addComment(userId, content);
            
            // Update state with the new comment
            setComments((prevComments) => [...prevComments, newComment]);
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
            <SinglePageMenuAppBar pageName="My Comments" />
            <Container maxWidth="md">
                {error && <Typography variant="body1" color="error">{error}</Typography>}
                
                <Paper style={{ padding: '20px', marginTop: '20px' }}>
                    <Typography variant="h5">Your Comments</Typography>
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
