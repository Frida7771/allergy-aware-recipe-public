import recipeRouter from "./recipe-router.js";
import userRouter from "./user-router.js";
import authRouter from "./auth-router.js";

const initializeRoutes = (app) => {
    app.use('/recipes', recipeRouter);
    // User 
    app.use("/users", userRouter);

    // Auth
    app.use("/auth", authRouter)
};

export default initializeRoutes;