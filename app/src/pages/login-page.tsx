import userNameAndPassword from "../components/UsernameAndPassword.tsx"
import WelcomeBox from "../components/WelcomeBox.tsx"
function LoginWithUsernameAndPassword(){
    return(
        <div id="login-page">
            {WelcomeBox()}
            {userNameAndPassword()}
        </div>
    );
}

export default LoginWithUsernameAndPassword;