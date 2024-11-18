import recipeRouter from "./recipe-router.js";

const initializeRoutes = (app) => {
    app.use('/recipes', recipeRouter);
};

export default initializeRoutes;