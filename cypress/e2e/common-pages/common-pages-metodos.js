import { CommonPagesElementos } from "./common-elemento-pagina";
import { CommonPagesDatosGrales } from "./common-pages-datos";
export class Metodos{

    static NavegarABuggycarts(){
        //cy.ClearAllCookies()
        //cy.ClearLocalStorage()
        cy.visit(CommonPagesDatosGrales.url)
    }

    static BackHomePage(){
        CommonPagesElementos.MenuSuperior.HomePage.click()
    }

    static ClickOnRegister(){
        CommonPagesElementos.MenuSuperior.Register.click()
    }
    static GenrateRamdomString(length=10) {
    var result           = '';
    var characters       = 'abcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;
    for ( var i = 0; i < length; i++ ) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
   return result;
    }
    static GenerateRamdomPass(length = 10){
        function genPass(len, upper, nums, special) {
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numChars = "0123456789";
    const specialChars = "!@#$%^&*()-_=+[]{}|;:,.<>?";
    let chars = lower;
    if (upper) chars += upperChars;
    if (nums) chars += numChars;
    if (special) chars += specialChars;
    let pass = "";
    for (let i = 0; i < len; i++) {
        const randIdx = Math.floor(Math.random() * chars.length);
        pass += chars[randIdx];
    }

    return pass;
}
    }

}