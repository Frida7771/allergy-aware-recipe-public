import { Box, Paper } from "@mui/material";
import { getUserById } from '../services/userService';

// const user = await getUser();
export default function ProfileImageBox(id: String){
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

function useState(arg0: boolean) {
    throw new Error("Function not implemented.");
}
