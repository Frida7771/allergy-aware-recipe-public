import { Box, Button, IconButton, Input, InputAdornment, InputLabel, List, ListItem } from "@mui/material";
import { getUserById } from '../services/userService';
import { useState } from "react";
import { Visibility, VisibilityOff } from "@mui/icons-material";
const PORT = 5173;
export default async function ProfileBox(id: string){
    // const user = await getUserById(id, PORT);
    const [isInputDisabled, setisInputDisabled] = useState(true);
    
    function handleEdit(){
        setisInputDisabled(false);
    }
    const handleSave = ()=>{
        setisInputDisabled(true);
    }

    const [showPassword, setShowPassword] = useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);
  
    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
    };
  
    const handleMouseUpPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
    };

    return(
        <>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px">
                <nav aria-label="profile-information">
                    <List>
                        <ListItem >
                            <InputLabel htmlFor="fname">First name:&nbsp; &nbsp; </InputLabel>
                            <Input
                                disabled = {isInputDisabled}
                                id="fname"
                                // defaultValue={user.firstName}
                                aria-describedby="component-helper-text"
                            />
                        </ListItem>
                        <ListItem >
                            <InputLabel htmlFor="lname">Last name: &nbsp; &nbsp;</InputLabel>
                            <Input
                                disabled = {isInputDisabled}
                                id="lname"
                                // defaultValue={user.lastName}
                                aria-describedby="component-helper-text"
                            />
                        </ListItem>
                        <ListItem >
                            <InputLabel htmlFor="username">Username:&nbsp; &nbsp; </InputLabel>
                            <Input
                                disabled = {isInputDisabled}
                                id="username"
                                // defaultValue={user.userName}
                                aria-describedby="component-helper-text"
                            />
                        </ListItem>
                        <ListItem >
                            <InputLabel htmlFor="username">Password:&nbsp; &nbsp; </InputLabel>
                            <Input
                                disabled = {isInputDisabled}
                                id="outlined-adornment-password"
                                type={showPassword ? 'text' : 'password'}
                                // defaultValue={user.password}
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
                        </ListItem>
                        <ListItem sx={{ display: isInputDisabled ? 'none' : 'block' }}>
                            <InputLabel htmlFor="picture" >Picture URL:&nbsp; &nbsp; </InputLabel>
                            <Input
                                disabled = {isInputDisabled}
                                id="picture"
                                // defaultValue={user.picture}
                                aria-describedby="component-helper-text"
                            />
                        </ListItem>
                    </List>
                </nav>
            </Box>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px">
                <Button color="inherit" variant="contained" onClick={handleEdit} sx={{ display: isInputDisabled ? 'bloack' : 'none' }}>Edit </Button>
            </Box>
            <Box display="flex" justifyContent="center" alignItems="center" margin="50px">
                <Button color="inherit" variant="contained"  onClick={handleSave} sx={{ display: isInputDisabled ? 'none' : 'block' }}>Save </Button>
            </Box>
        </>
    );
}