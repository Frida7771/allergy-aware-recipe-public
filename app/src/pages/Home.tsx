import React, { useState } from "react";
import NavBar from "../components/HomePageNavBar";
import FloatingButton from "../components/FloatingButton";
import RecipeModal from "../components/RecipeModal";
import { useRecipeSubmitHandler } from "../hooks/useRecipeSubmitHandler";
import { useParams } from "react-router";

const Home: React.FC<{ isGuest: boolean }> = ({ isGuest }) =>  {
  const id = useParams<{ id: string }>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { handleRecipeSubmit, loading, error } = useRecipeSubmitHandler(() => {
    setIsModalOpen(false);
  });

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      {NavBar(isGuest,id.id as string)}
      <FloatingButton onClick={handleOpenModal} />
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