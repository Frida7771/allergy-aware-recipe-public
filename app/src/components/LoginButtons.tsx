import Button from "@mui/material/Button";
import { useNavigate  } from "react-router-dom";
export function button(){
    const navigate  = useNavigate();
    const gotToHomePage=()=>{
        navigate("/home");
      }
    return(
        <>
            <Button variant="outlined">Submit</Button>
            <Button variant="outlined" onClick = {() =>gotToHomePage()}>Continue as Guest</Button>
            <Button variant="outlined">Cancel</Button>
        </>
    );
}