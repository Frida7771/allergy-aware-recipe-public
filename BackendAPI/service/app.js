import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import passport  from "passport";

import initializeRoutes from "./router/index.js";

const initialize = (app) => {
    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    // app.use(passport.initialize());
    // app.use(passport.session());
    mongoose.connect(process.env.MONGO_CONNECTION, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => {
        console.error("Failed to connect to MongoDB:", err.message);
        process.exit(1); // Exit the app if database connection fails
    });

    initializeRoutes(app);
};

export default initialize;
