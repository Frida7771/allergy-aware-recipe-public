import * as authService from "./../service/auth-service.js";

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
export default login;