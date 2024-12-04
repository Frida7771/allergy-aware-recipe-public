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


const Home: React.FC<{ isGuest: boolean }> = ({ isGuest }) =>  {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { handleRecipeSubmit, loading, error } = useRecipeSubmitHandler(() => {
    setIsModalOpen(false);
  });
  const navigate  = useNavigate();
  const authenticated = useSelector((state: RootState) => state.auth.isAuthenticated);


  if(isSignIn() == false && isGuest == false){
    useEffect(() => {
      navigate('/');
    }, [navigate]);
    return;
  }
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      {NavBar(isGuest)}
      {authenticated && <FloatingButton onClick={handleOpenModal} />}
      <RecipeBoard />
      <RecipeModal
        open={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleRecipeSubmit}
      />
      {loading && <div>Loading...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}
    </>
  );
}
export default Home;