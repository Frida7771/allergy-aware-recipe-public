import userNameAndPassword from "../components/UsernameAndPassword.tsx"
import WelcomeBox from "../components/WelcomeBox.tsx"
import { button } from "../components/buttons.tsx";
function LoginWithUsernameAndPassword(){
    return(
        <div>
            {WelcomeBox()}
            {userNameAndPassword()}
            {button("Submit")}
            {button("Canel")}
        </div>
    );
}

export default LoginWithUsernameAndPassword;