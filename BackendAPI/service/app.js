import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import cookieParser from "cookie-parser"

import initializeRoutes from "./router/index.js";

const initialize = (app) => {
    app.use(cors({
        origin: 'http://localhost:5173',
        credentials: true 
    }));
    app.use((req, res, next) => {
        res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
        res.setHeader("Cross-Origin-Embedder-Policy", "credentialless");
        res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173"); // Adjust to your frontend URL
        res.setHeader("Access-Control-Allow-Credentials", "true");
        res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
        next();
    });
    app.use(cookieParser());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    mongoose.connect(process.env.MONGO_CONNECTION)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => {
        console.error("Failed to connect to MongoDB:", err.message);
        process.exit(1); // Exit the app if database connection fails
    });

    initializeRoutes(app);
};

export default initialize;
