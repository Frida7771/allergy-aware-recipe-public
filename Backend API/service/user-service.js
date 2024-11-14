const User = require("./../models/user-model.js");

export const create = (userName, FName, LName, password, role, picture) =>{
    const user = new User(userName, FName, LName, password, role, picture);
    user.save();
}

export const get = async(userId) =>{
    const user = await User.findById(userId);
    return user;
}

export const deleteU = async(userId) =>{
    const user = await User.findByIdAndDelete(userId);
}

export const update = async(userId, userName, FName, LName, password, role, picture) =>{
    const user = await User.findById(userId);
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