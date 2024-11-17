const userModel = require("../models/user-model.js");

const login = async(userN, passw) =>{
    // find all documents named john and at least 18
    const user = await userModel.find({ userName: userN, password: passw }).exec();
    return user;
}
module.exports = {
    login
};