import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper } from '@mui/material';
import { Comment } from '../models/comment';
import { fetchCommentsByUserId } from '../services/CommentService';

// import { fetchCommentsByRecipeId } from '../services/CommentService'; // New function to fetch comments by user ID
import CommentList from '../components/CommentDelete.tsx';
import SinglePageMenuAppBar from '../components/SinglePageNavBar';
import { getUserIdFromCookie } from '../services/userService'; // Import the user service

const CommentPage: React.FC = () => {
    const [comments, setComments] = useState<Comment[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadComments = async () => {
            try {
                const userId = getUserIdFromCookie(); // Get the user ID from the cookie
                if (!userId) {
                    setError('User is not logged in.');
                    return;
                }

                const data = await fetchCommentsByUserId(userId); // Fetch comments for this user
                setComments(data);
            } catch {
                setError('Failed to fetch user comments.');
            }
        };

        loadComments();
    }, []);

    return (
        <>
            <SinglePageMenuAppBar pageName="My Comments" />
            <Container maxWidth="md">
                {error && <Typography variant="body1" color="error">{error}</Typography>}
                <Paper style={{ padding: '20px', marginTop: '20px' }}>
                    <Typography variant="h5">My Comments</Typography>
                    <CommentList comments={comments} onDelete={() => {}} /> {/* No delete functionality here */}
                </Paper>
            </Container>
        </>
    );
};

export default CommentPage;
