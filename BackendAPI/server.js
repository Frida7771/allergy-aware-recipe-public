const dotenv = require("dotenv").config();
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const path = require("path");
const cors = require("cors");
const mongoose =require("mongoose");
const corsOptions = {
    origin: '*',
    credentials: true,
    optionSuccessStatus: 200,
}
const port = process.env.PORT;

const userRouter = require("./router/user-router.js");

// Setup Config
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(cors(corsOptions));
// mongoose.connect(process.env.MONGO_CONNECTION);

// User 
app.use("/users", userRouter);

app.listen(process.env.PORT, ()=>{
    console.log(`Listening to port ${port}`);
});