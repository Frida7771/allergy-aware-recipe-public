const mongoose =("mongoose");

const userSchema = new mongoose.Schema({
    userName: {
        require: true,
        type: String
    },
    firstName:String,
    lastName:String,
    password:{
        require: true,
        type: String
    },
    role: {
        require: true,
        type: String
    },
    picture: URL
});
const userModel = mongoose.model('user', userSchema);

module.exports ={
    userModel
};