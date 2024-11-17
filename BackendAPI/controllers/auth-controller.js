const authService = require("./../service/auth-service.js");

const login = (req, res)=>{
    authService.login(
        req.body.userName,
        req.body.password,
    ).then((message) => {
        res.status(200).json({ "message": message });
    }).catch(err => {
        res.status(500).json({ "message": err });
    });
}
module.exports = {
   login
}