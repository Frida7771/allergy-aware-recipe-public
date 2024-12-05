import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper } from '@mui/material';
import { Comment } from '../models/comment';
import { fetchCommentsByUserId } from '../services/CommentService';
import SinglePageMenuAppBar from '../components/SinglePageNavBar';
import { getUserIdFromCookie } from '../services/userService';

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

                // Fetch comments for the current user
                const data = await fetchCommentsByUserId(userId);

                // Ensure data is an array before setting the state
                if (Array.isArray(data)) {
                    setComments(data);
                } else {
                    setError('Unexpected data format received.');
                }
            } catch (error) {
                setError('Failed to fetch user comments.');
                console.error(error);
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
                    {/* Safely handle the comments array */}
                    <div>
                        {Array.isArray(comments) && comments.length === 0 ? (
                            <Typography variant="body1">No comments available.</Typography>
                        ) : (
                            comments.map((comment) => (
                                <div key={comment.id} style={{ marginBottom: '10px' }}>
                                    <Typography variant="body1"><strong>{comment.creator}:</strong> {comment.content}</Typography>
                                    <Typography variant="body2" color="textSecondary">{comment.creationTime}</Typography>
                                </div>
                            ))
                        )}
                    </div>
                </Paper>
            </Container>
        </>
    );
};

export default CommentPage;
