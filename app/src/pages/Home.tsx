import React, { useEffect, useState } from "react";
import NavBar from "../components/HomePageNavBar";
import FloatingButton from "../components/FloatingButton";
import RecipeModal from "../components/RecipeModal";
import RecipeBoard from "../components/RecipeBoard";
import { useRecipeSubmitHandler } from "../hooks/useRecipeSubmitHandler";
import { isSignIn } from "../services/userService";
import { useNavigate } from 'react-router';
import { useSelector } from "react-redux";
import { RootState } from '../services/store';
import { useAllRecipes } from "../hooks/useAllRecipe";
import { Box } from "@mui/material";


const Home: React.FC<{ isGuest: boolean }> = ({ isGuest }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { recipes, refreshRecipes, loading: recipesLoading, error: recipesError } = useAllRecipes();
  const { handleRecipeSubmit, loading, error } = useRecipeSubmitHandler(() => {
    refreshRecipes();
    setIsModalOpen(false);
  });
  const navigate = useNavigate();
  const authenticated = useSelector((state: RootState) => state.auth.isAuthenticated);


  if (isSignIn() == false && isGuest == false) {
    useEffect(() => {
      navigate('/');
    }, [navigate]);
    return;
  }
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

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
        {NavBar(isGuest)}
        {authenticated && <FloatingButton onClick={handleOpenModal} />}
        <RecipeBoard recipes={recipes} />
        <RecipeModal
          open={isModalOpen}
          onClose={handleCloseModal}
          onSubmit={handleRecipeSubmit}
        />
        {loading || recipesLoading && <div>Loading...</div>}
        {error || recipesError && <div style={{ color: "red" }}>{error}</div>}
      </Box>
    </>
  );
}
export default Home;