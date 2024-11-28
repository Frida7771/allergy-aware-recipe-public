import { generateJWT } from "../services/auth-service.js";
import * as userService from "../services/user-service.js";

const COOKIE = "isUser"

export const createUser = async(req, res)=>{
    let username   = req.body[ "username" ];
    const user = await userService.create(
        username,
        req.body.FName,
        req.body.LName,
        req.body.password,
        req.body.role,
        req.body.picture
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
        res.status(500).json({ "message": err });
    });
}

export const getUser = async(req, res)=>{
    await userService.get(
        req.params
    ).then((message) => {
        res.status(200).json({ "message": message });
    }).catch(err => {
        res.status(404).json({ "message": err });
    });
}

export const deleteUser = async(req, res)=>{
    await userService.deleteU(
        req.params
    ).then((message) => {
        res.status(200).json({ "message": message });
    }).catch(err => {
        res.status(500).json({ "message": err });
    });
}

export const updateUser = async(req, res)=>{
    await userService.update(
        req.params,
        req.body.userName,
        req.body.FName,
        req.body.LName,
        req.body.password,
        req.body.role,
        req.body.picture
    ).then((message) => {
        res.status(200).json({ "message": message });
    }).catch(err => {
        res.status(500).json({ "message": err });
    });
}