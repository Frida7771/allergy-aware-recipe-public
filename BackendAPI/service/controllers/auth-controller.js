import jwt from "jsonwebtoken";
import * as userService from "../services/user-service.js";
import { generateJWT } from "../services/auth-service.js";

const COOKIE = "isUser"

export function isLogin( req, res, next ) {
    let token = req.cookies[ COOKIE ];
    console.log(token)
    if ( token != null ) {
        jwt.verify( token, "SomeRandomSecret", ( err, user ) => {
            if ( err )
                return res.redirect( "/logout" );
            req.user = user
            next();
        });
    } else {
        res.redirect( "/login" );
    }
}

// export function isAdmin( req, res, next ) {
//     isLogin( req, res, ( _0, _1, _2 ) => {
//         let buf = ( CONFIG[ "admin_access" ].join( "," ) + "," );
//         let qer = req.user.username + ",";
//         if ( buf.includes( qer ) ) {
//             next();
//         } else {
//             let err = "You do not have admin privileges to access this."
//                 err = encodeURIComponent( err );
//             res.redirect( `/app/feed?error=${ err }` );
//             console.log( "If you need admin privileges add your username to the config.yaml file and restart the server." );
//         }
//     });
// }


export function isNotLogin( req, res, next ) {
    let token = req.cookies[ COOKIE ];
    if ( token != null ) {
        jwt.verify( token, "SomeRandomSecret", ( err, user ) => {
            if ( err ) return next();
            req.user = user
        });
    } else {
        next();
    }
}

export const checkUser = async(req, res)=>{
    let username   = req.body.userName;
    await userService.checkUser(
        username,
        req.body.password
    ).then((message) => {
        let token = generateJWT(username, message["id"])
        res.cookie( COOKIE, token,{
            httpOnly: false,  // Make sure the cookie is not HttpOnly
            secure: true,    // Optional: set to true if you're using HTTPS
            sameSite: 'None', // Optional: if you're using cross-origin requests
            path: '/'
        } );
        res.status(200).json({ "message": message });
    }).catch(err => {
        res.status(422).json({ "message": "Username / Password is incorrect" });
    });
}
