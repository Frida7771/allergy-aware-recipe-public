import { useNavigate } from "react-router";
import ProfileDataBox from "../components/ProfileDataBox";
import SinglePageMenuAppBar from "../components/SinglePageNavBar";
import { isSignIn } from "../services/userService";
import { useEffect } from "react";
export default function UserPage(){
    const navigate  = useNavigate();
    if(isSignIn() == false){
        useEffect(() => {
        navigate('/');
        }, [navigate]);
        return;
    }
    return(
        <>
            <SinglePageMenuAppBar pageName="Recipe"/>
            {ProfileDataBox()}
        </>
    );
}