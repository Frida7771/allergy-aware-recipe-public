import { Box, Paper } from "@mui/material";
import { getUserById, getUserIdFromCookie } from '../services/userService';
const PORT = 3002;
export default function ProfileImageBox(){
    const id = getUserIdFromCookie();
    // const user = await getUserById(id, PORT);
    return(
        <>
            <Box display="flex" justifyContent="center" alignItems="center" marginTop="50px">
                <Paper variant="outlined">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFUAfyVe3Easiycyh3isP9wDQTYuSmGPsPQvLIJdEYvQ_DsFq5Ez2Nh_QjiS3oZ3B8ZPfK9cZQyIStmQMV1lDPLw" />
                </Paper>
            </Box>
        </>
    );
}
