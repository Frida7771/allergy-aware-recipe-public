import userNameAndPassword from "../components/UsernameAndPassword.tsx"
import WelcomeBox from "../components/WelcomeBox.tsx"
import { button } from "../components/LoginButtons.tsx";
function LoginWithUsernameAndPassword(){
    return(
        <div id="login-page">
            {WelcomeBox()}
            {userNameAndPassword()}
            {button()}
        </div>
    );
}

export default LoginWithUsernameAndPassword;