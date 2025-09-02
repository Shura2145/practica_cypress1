import { LoginElementos } from "./login-elementos";

export class LoginMetodos{
    static InsertarUsuario(userName){
        LoginElementos.LoginInputs.User.invoke('val', userName)
    }

    static InsertarPassword(password){
        LoginElementos.LoginInputs.PasswordLogin.invoke('val', password)
    }

    static ClickOnLoginButton(){
        LoginElementos.Buttuns.ButtunLogin.click()
    }
}