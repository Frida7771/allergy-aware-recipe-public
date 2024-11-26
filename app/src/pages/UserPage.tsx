import ProfileDataBox from "../components/ProfileDataBox";
import ProfileImageBox from "../components/ProfileImageBox";
import SinglePageMenuAppBar from "../components/SinglePageNavBar";

export default function UserPage(){
    return(
        <>
            {SinglePageMenuAppBar("User")}
            {ProfileImageBox()}
            {ProfileDataBox()}
        </>
    );
}