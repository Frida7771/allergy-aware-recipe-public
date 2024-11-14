const dotenv = require("dotenv");
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const path = require("path");
const cors = require("cors");
const corsOptions = {
    origin: '*',
    credentials: true,
    optionSuccessStatus: 200,
}
const port = process.env.PORT;

// Setup Config
dotenv.config();
app.use(cookieParser());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(cors(corsOptions));
mongoose.connect(process.env.MONGO_CONNECTION);

// Static
app.use("/static",
    express.static(path.join(__dirname, "../View/public/"))
);
// User 
app.use("/users", (new require("./router/user-router.js")));

app.listen(process.env.PORT, ()=>{
    console.log(`Listening to port ${port}`);
});