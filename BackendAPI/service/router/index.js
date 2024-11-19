import recipeRouter from "./recipe-router.js";
import userRouter from "./user-router.js";
import authRouter from "./auth-router.js";
import ingredientRoutes from './ingredientRoutes.js';
import allergenRoutes from './allergenRoutes.js';

const initializeRoutes = (app) => {
    app.use('/recipes', recipeRouter);
    // User 
    app.use("/users", userRouter);

    // Auth
    app.use("/auth", authRouter)
    app.use('/api/ingredients', ingredientRoutes);
    app.use('/api/allergens', allergenRoutes);
};

export default initializeRoutes;