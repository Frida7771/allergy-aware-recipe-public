import jwt from "jsonwebtoken";
import * as userService from "../services/user-service.js";
import { generateJWT } from "../services/auth-service.js";

const COOKIE = "isUser"

export const checkUser = async(req, res)=>{
    let username   = req.body.userName;
    await userService.checkUser(
        username,
        req.body.password
    ).then((message) => {
        let token = generateJWT(username, message["id"])
        res.cookie( COOKIE, token,{
            httpOnly: false,  // Make sure the cookie is not HttpOnly
            secure: true,    // Optional: set to true if you're using HTTPS
            sameSite: 'None', // Optional: if you're using cross-origin requests
            path: '/'
        } );
        res.status(200).json({ "message": message });
    }).catch(err => {
        res.status(422).json({ "message": "Username / Password is incorrect" });
    });
}
