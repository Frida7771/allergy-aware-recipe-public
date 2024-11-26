import * as userService from "../services/user-service.js";

export const createUser = async(req, res)=>{
    await userService.create(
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
export const checkUser = async(req, res)=>{
    await userService.checkUser(
        req.body.userName,
        req.body.password
    ).then((message) => {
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