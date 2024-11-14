const userService = require("./../services/student-service.js");

export const createUser = (req, res)=>{
    userService.create(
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

export const getUser = (req, res)=>{
    userService.get(
        req.param.userId
    ).then((message) => {
        res.status(200).json({ "message": message });
    }).catch(err => {
        res.status(500).json({ "message": err });
    });
}

export const deleteUser = (req, res)=>{
    userService.deleteU(
        req.param.userId
    ).then((message) => {
        res.status(200).json({ "message": message });
    }).catch(err => {
        res.status(500).json({ "message": err });
    });
}

export const updateUser = async(req, res)=>{
    userService.update(
        req.param.userId,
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