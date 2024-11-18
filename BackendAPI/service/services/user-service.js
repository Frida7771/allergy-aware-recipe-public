import userModel from "../models/user-model.js";

export const create = async(userName, FName, LName, password, role, picture) =>{
    const user = new userModel({
        userName: userName,
        firstName:FName,
        lastName:LName,
        password:password,
        role: role,
        picture: picture
    });
    return await user.save();
}

export const get = async(userId) =>{
    const user = await userModel.findById(userId);
    if (!user) {
        throw new Error("user not found");
    }
    return user;
}

export const deleteU = async(userId) =>{
    await userModel.findByIdAndDelete(userId);
}

export const update = async(userId, userName, FName, LName, password, role, picture) =>{
    const user = await userModel.findById(userId);
    if (user) {
        user.userName = userName;
        user.firstName = FName;
        user.lastName = LName;
        user.picture = picture;
        user.password = password;
        user.role = role;
        return await user.save();
      }
}