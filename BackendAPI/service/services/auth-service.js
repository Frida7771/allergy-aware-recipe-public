import jwt from "jsonwebtoken"

// // Validate Password on create to ensure secure
// export function validatePassword( password ) {
//     let errMsg  = "Password must be atleast 8 characters long, containing";
//         errMsg += " upper and lower case letters, numbers, and symbols.";
//     let report = securePW.validate( password, {
//             minLength: 8,
//             digits: true,
//             letters: true,
//             uppercase: true,
//             lowercase: true,
//             symbols: true,
//         });
//     return ( report.valid == true ) ? true : errMsg;
// }


// // Veirfy Password is correct on login
// export function verifyPassword( password, hash, salt ) {
//     return hash == bcrypt.hashSync( password, salt );
// }


// Generate JWT Token
export function generateJWT( username, userId ) {
    return jwt.sign( {
            username: username,
            userId: userId
        }, "SomeRandomSecret", { expiresIn: 60 * 60 * 48 } );
}
