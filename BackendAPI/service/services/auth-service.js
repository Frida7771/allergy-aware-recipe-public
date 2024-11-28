import jwt from "jsonwebtoken"
// Generate JWT Token
export function generateJWT( username, userId ) {
    return jwt.sign( {
            username: username,
            userId: userId
        }, "SomeRandomSecret", { expiresIn: 60 * 60 * 48 } );
}
