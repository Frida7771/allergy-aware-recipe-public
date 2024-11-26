import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import Button from "@mui/material/Button";
import { useNavigate  } from "react-router-dom";
import { ChangeEvent, useState } from 'react';
import { checkUser } from '../services/userService';
import Input from '@mui/material/Input';
export default function userNameAndPassword(){
    const navigate  = useNavigate();
    const PORT = 5173;
    const [inputUserName, setinputUserName] = useState('');
    const [inputPassword, setinputPassword] = useState('');
    const gotToHomePage=()=>{
        navigate("/home");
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
            navigate("/user/signup");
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
                <InputLabel htmlFor="password">Password:</InputLabel>
                <Input required id="password" aria-required value={inputPassword} onChange={event=>handlePasswordChange(event)}/>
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
        </>
    );
}