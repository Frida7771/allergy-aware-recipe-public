import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import Button from "@mui/material/Button";
import { useNavigate  } from "react-router-dom";
import { ChangeEvent, useState } from 'react';
import { checkUser, handleGoogle } from '../services/userService';
import Input from '@mui/material/Input';
import { IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { GoogleLogin, CredentialResponse } from "@react-oauth/google";
import { useTranslation } from 'react-i18next';
export default function userNameAndPassword(){
    const navigate  = useNavigate();
    const PORT = 3002;
    const [inputUserName, setinputUserName] = useState('');
    const [inputPassword, setinputPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const gotToHomePage=()=>{
        navigate("/home/guest");
    }
    const handleLogin = async() => {
        if(inputUserName == "" || inputPassword == ""){
            alert('username / password can not be empty');
        }else{
            try{
                await checkUser(inputUserName, inputPassword, PORT)
                navigate("/home");
            }catch{
                alert('username / password is incorrect');
            }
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
            await handleGoogle(credentialResponse, PORT)
            .then(()=>{
                navigate("/home"); 
                console.log('Login sucess:');
            });
          } catch (error) {
            console.error('Login failed:', error);
          }
    };
    
    const handleLoginError = () => {
        console.error("Login Failed");
    };

    const { t, i18n } = useTranslation();
    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng); // Changes the current language
    };
    
    return(
        <>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px">
                <button onClick={() => changeLanguage('en')}>English</button>
                <button onClick={() => changeLanguage('es')}>Español</button>
            </Box>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px">
                <h1>{t('welcome')}</h1>
            </Box>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px"
            component="form" sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}noValidate autoComplete="off">
                <InputLabel htmlFor="username">{t('username')}</InputLabel>
                <Input required id="username" aria-required value={inputUserName} onChange={event=>handleUsernameChange(event)} />
            </Box>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px"
            component="form" sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}noValidate autoComplete="off">
                <InputLabel htmlFor="username">{t('password')}&nbsp; &nbsp; </InputLabel>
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
                <Button variant="outlined" onClick = {handleLogin}>{t('login')}</Button>
            </Box>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px">
                <Button variant="outlined" onClick = {gotToHomePage}>{t('guest')}</Button>
            </Box>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px">
                <Button variant="outlined" onClick = {handleSignUp}>{t('signup')}</Button>
            </Box>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px">
                <GoogleLogin
                    onSuccess={handleLoginSuccess}
                    onError={handleLoginError}
                />
            </Box>
        </>
    );
}