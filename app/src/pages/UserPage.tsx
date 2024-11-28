import ProfileDataBox from "../components/ProfileDataBox";
import SinglePageMenuAppBar from "../components/SinglePageNavBar";
export default function UserPage(){
    return(
        <>
            {SinglePageMenuAppBar("User")}
            {ProfileDataBox()}
        </>
    );
}