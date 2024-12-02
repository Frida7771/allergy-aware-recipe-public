import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import Button from "@mui/material/Button";
import { useNavigate  } from "react-router-dom";
import { ChangeEvent, useState } from 'react';
import { checkUser, handleGoogle } from '../services/userService';
import Input from '@mui/material/Input';
import { IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { GoogleOAuthProvider, GoogleLogin, CredentialResponse } from "@react-oauth/google";
export default function userNameAndPassword(){
    const navigate  = useNavigate();
    const PORT = 3002;
    const CLIENT_ID = '616961216166-qiirac4k0amtnjl71hp8otgqgohk1uak.apps.googleusercontent.com';
    const [inputUserName, setinputUserName] = useState('');
    const [inputPassword, setinputPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const gotToHomePage=()=>{
        navigate("/home/guest");
    }
    const handleLogin = async() => {
        if(await checkUser(inputUserName, inputPassword, PORT)){
            navigate("/home");
        }
    }
    const handleUsernameChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setinputUserName(event.target.value);
    };
    const handlePasswordChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setinputPassword(event.target.value);
    };
    const handleSignUp = ()=>{
            navigate("/user");
    };
    const handleClickShowPassword = () => setShowPassword((show) => !show);
  
    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
    };
  
    const handleMouseUpPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
    };
    const handleLoginSuccess = async (credentialResponse: CredentialResponse) => {
        try {
            const response = await handleGoogle(credentialResponse, PORT);
            if(response){
                console.log('Login successful:', response);
                navigate("/home"); 
              }
          } catch (error) {
            console.error('Login failed:', error);
          }
    };
    
    const handleLoginError = () => {
        console.error("Login Failed");
    };
    
    return(
        <>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px"
            component="form" sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}noValidate autoComplete="off">
                <InputLabel htmlFor="username">Username:</InputLabel>
                <Input required id="username" aria-required value={inputUserName} onChange={event=>handleUsernameChange(event)} />
            </Box>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px"
            component="form" sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}noValidate autoComplete="off">
                <InputLabel htmlFor="username">Password:&nbsp; &nbsp; </InputLabel>
                            <Input
                                id="outlined-adornment-password"
                                type={showPassword ? 'text' : 'password'}
                                onChange={handlePasswordChange}
                                endAdornment={
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label={showPassword ? 'hide the password' : 'display the password'}
                                            onClick={handleClickShowPassword}
                                            onMouseDown={handleMouseDownPassword}
                                            onMouseUp={handleMouseUpPassword}
                                            edge="end">
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                    }
                            />
            </Box>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px">
                <Button variant="outlined" onClick = {handleLogin}>Login</Button>
            </Box>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px">
                <Button variant="outlined" onClick = {gotToHomePage}>Continue as Guest</Button>
            </Box>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px">
                <Button variant="outlined" onClick = {handleSignUp}>Sign Up</Button>
            </Box>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px">
                <GoogleOAuthProvider clientId={CLIENT_ID}>
                    <Button>
                        <GoogleLogin
                            onSuccess={handleLoginSuccess}
                            onError={handleLoginError}
                        />
                    </Button>
                </GoogleOAuthProvider>
            </Box>
        </>
    );
}