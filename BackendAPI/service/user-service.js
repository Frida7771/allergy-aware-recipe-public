const userModel = require("../models/user-model.js");

const create = (userName, FName, LName, password, role, picture) =>{
    const user = new userModel({
        userName: userName,
        firstName:FName,
        lastName:LName,
        password:password,
        role: role,
        picture: picture
    });
    user.save();
}

const get = async(userId) =>{
    const user = await userModel.findById(userId);
    return user;
}

const deleteU = async(userId) =>{
    const user = await userModel.findByIdAndDelete(userId);
}

const update = async(userId, userName, FName, LName, password, role, picture) =>{
    const user = await userModel.findById(userId);
    if (user) {
        user.userName = userName;
        if(FName != null){
            user.firstName = FName;
        }
        if(LName != null){
            user.lastName = LName;
        }
        if(picture != null){
            user.picture = picture;
        }
        user.password = password;
        user.role = role;
      
        await user.save();
      }
}
module.exports = {
    create,
    get,
    deleteU,
    update
  };