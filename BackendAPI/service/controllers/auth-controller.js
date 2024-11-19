import {errorResponse, successResponse} from "./response-handler.js";
import passport from "passport";

export const login = (req, res)=>{
    passport.authenticate('local', (err, user, info) => {
        if (err) { errorResponse(res, 500, 'error'); }
        if (!user) { errorResponse(res, 404, 'User not found'); }
        if (user) {
          req.logIn(user, function (err) {
            if (err) { errorResponse(res, 500, 'error'); }
            successResponse(res, 200, 'success');
          });
        }
    });
}
export function loginRequired(req, res, next) {
    if (!req.user) return res.status(401).json({status: 'Please log in'});
    return next();
}