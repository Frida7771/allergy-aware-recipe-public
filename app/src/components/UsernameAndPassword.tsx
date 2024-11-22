import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import TextField from '@mui/material/TextField';
export default function userNameAndPassword(){
    return(
        <Box component="form" sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}noValidate autoComplete="off">
            <InputLabel htmlFor="username">Username:</InputLabel>
            <TextField required id="username" label="Required"/>
            <InputLabel htmlFor="password">Password:</InputLabel>
            <TextField required id="password" label="Required"/>
        </Box>
    );
}