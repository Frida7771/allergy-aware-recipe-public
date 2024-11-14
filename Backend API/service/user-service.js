const User = require("./../models/user-model.js");

export const create = (userName, FName, LName, password, role, picture) =>{
    const user = new User(userName, FName, LName, password, role, picture);
    user.save();
}

export const get = (userId) =>{
    
}

export const deleteU = (userId) =>{
    
}

export const update = (userId, userName, FName, LName, password, role, picture) =>{
    
}