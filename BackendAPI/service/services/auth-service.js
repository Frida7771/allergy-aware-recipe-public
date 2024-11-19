import userModel from "../models/user-model.js";
import passport from "passport";

passport.serializeUser(function(user, done) {
    done(null, user.id);
  });
  
passport.deserializeUser(function(id, done) {
    userModel.findById(id, function (err, user) {
        done(err, user);
    });
});
export default passport;