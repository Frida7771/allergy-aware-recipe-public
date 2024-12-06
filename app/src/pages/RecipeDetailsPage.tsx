import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Box, TextField } from '@mui/material';
import HeroImage from '../components/HeroImage';
import RecipeTitle from '../components/RecipeTitle';
import RecipeRatings from '../components/RecipeRatings';
import RecipeIngredients from '../components/RecipeIngredients';
import StepByStepGuide from '../components/StepByStepGuide';
import { fetchRecipeById, deleteRecipe } from '../services/recipeService';
import { Recipe } from '../models/Recipe';
import styles from '../styles/RecipeDetailsPage.module.css';
import SinglePageMenuAppBar from '../components/SinglePageNavBar';
import EditRecipe from '../components/EditRecipe';
import ShareButton from '../components/FuguWebShareButton';
import SocialMediaShare from '../components/SocialMediaShare';
import { useSelector } from 'react-redux';
import { RootState } from '../services/store';


import { getCommentsByRecipeId, addComment, deleteComment } from '../services/CommentService';
import { Comment } from '../models/comment';


const RecipeDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const goToLastPage = () => {
    navigate(-1);
  };

 
  const [comments, setComments] = useState<Comment[]>([]);
  const [newCommentContent, setNewCommentContent] = useState('');



  const userid = useSelector((state: RootState) => state.auth.user?.userid);

  const refetchRecipeData = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const fetchedRecipe = await fetchRecipeById(id);
      setRecipe(fetchedRecipe);
      setError(null);
    } catch (err) {
      setError('Failed to fetch recipe data.');
    } finally {
      setLoading(false);
    }
  };

//add comment part2-retrive comment
  const fetchComments = async () => {
    if (id) {
      try {
        const commentsData = await getCommentsByRecipeId(id);
        setComments(commentsData);
      } catch (error) {
        setError('Failed to fetch comments.');
      }
    }
  };
//end comment part 2-retrive comment


  const handleDeleteRecipe = async () => {
    if (!id) return;
    try {
      await deleteRecipe(id);
      goToLastPage();
    } catch (error) {
      setDeleteDialogOpen(false);
      alert('Failed to delete recipe');
    }
  };

  //add comment
  const handleAddComment = async () => {
    if (!newCommentContent || !id || !userid) return;

    const commentData = {
      recipeId: id,
      content: newCommentContent,
      creator: userid,
    };

    try {
      await addComment(id, newCommentContent);
      setNewCommentContent(''); // Reset comment input field
      fetchComments(); // Re-fetch comments to update the list
    } catch (error) {
      setError('Failed to add comment');
    }
  };


  useEffect(() => {
    refetchRecipeData();
    //fetch comment
    fetchComments();
  }, [id]);



  // set the document title to the recipe name
  useEffect(() => {
    if (recipe) {
      document.title = `Flavor Lab - ${recipe.name}`;
    } else {
      document.title = 'Flavor Lab';
    }
  }, [recipe]);

  if (loading) {
    return <p className={styles.message}>Loading...</p>;
  }

  if (error) {
    return <p className={styles.message}>{error}</p>;
  }

  if (!recipe) {
    return <p className={styles.message}>Recipe not found.</p>;
  }


  return (
    <>
      <Box
        sx={(theme) => ({
          marginTop: `${theme.mixins.toolbar.minHeight}px`, // Default height
          [theme.breakpoints.up('xs')]: {
            '@media (orientation: landscape)': {
              marginTop: `48px`, // Landscape mode for xs
            },
          },
          [theme.breakpoints.up('sm')]: {
            marginTop: `64px`, // Larger screens
          },
        })}
      >
        <SinglePageMenuAppBar pageName="Recipe" />
        <div className={`${styles.recipeDetails} ${isEditing ? styles.pushLeft : ''}`}>
          <HeroImage imageUrl={recipe.picture || ''} />
          <RecipeTitle title={recipe.name} />
          <RecipeRatings value={recipe.rating} />
          <div className={styles.shareContainer}>
            <SocialMediaShare title={document.title} />
            <ShareButton title={document.title} />
          </div>
          <RecipeIngredients ingredients={recipe.ingredients} />
          <StepByStepGuide steps={recipe.steps} />
          <div className={styles.buttonContainer}>
            {userid === recipe.creator && (
              <>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ width: '48%' }}
                  onClick={() => setIsEditing(true)}
                >
                  Edit Recipe
                </Button>
                <Button
                  variant="contained"
                  color="secondary"
                  sx={{ width: '48%' }}
                  onClick={() => setDeleteDialogOpen(true)}
                >
                  Delete Recipe
                </Button>
              </>
            )}
          </div>
          {/* add comment component here */}
          <div className={styles.commentSection}>
            <TextField
              label="Add a comment"
              fullWidth
              multiline
              rows={4}
              value={newCommentContent}
              onChange={(e) => setNewCommentContent(e.target.value)}
              variant="outlined"
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleAddComment}
              sx={{ marginTop: '10px' }}
            >
              Add Comment
            </Button>
          </div>
                    
          {/* Display Comments */}
          <div className={styles.commentList}>
            {comments.map((comment) => (
              <div key={comment.id} className={styles.commentItem}>
                <p><strong>{comment.creator}</strong> said:</p>
                <p>{comment.content}</p>
                <p><em>{new Date(comment.creationTime).toLocaleString()}</em></p>
                
              </div>
            ))}
          </div>
        </div>

        {isEditing && (
          <EditRecipe
            recipe={recipe}
            onClose={() => setIsEditing(false)}
            onUpdateSuccess={() => {
              setIsEditing(false);
              refetchRecipeData();
            }}
          />
        )}
        <Dialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
        >
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete this recipe? This action cannot be undone.
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteDialogOpen(false)} color="primary">
              Cancel
            </Button>
            <Button onClick={handleDeleteRecipe} color="error" variant="contained">
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Box >
    </>
  );
};

export default RecipeDetailsPage;
