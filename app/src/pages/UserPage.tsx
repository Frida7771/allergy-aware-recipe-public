import { useParams } from "react-router";
import ProfileDataBox from "../components/ProfileDataBox";
import ProfileImageBox from "../components/ProfileImageBox";
import SinglePageMenuAppBar from "../components/SinglePageNavBar";

export default function UserPage(){
    const {id} = useParams();
    return(
        <>
            {SinglePageMenuAppBar("User")}
            {ProfileImageBox(id!)}
            {ProfileDataBox(id!)}
        </>
    );
}