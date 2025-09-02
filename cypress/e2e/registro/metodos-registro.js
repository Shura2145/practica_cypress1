import { CommonPagesElementos } from "../common-pages/common-elemento-pagina";
import { ElementosFormularioRegistro } from "./elemento-datos-registro";

export class RegisterMethods{
      static InsertarLoginName(name){
        ElementosFormularioRegistro.Form.Login.invoke('val',name)
      }  
      static InsertarFirstName(fname){
        ElementosFormularioRegistro.Form.FirtsName.invoke('val', fname)
      }
      static InsertarLastName(lname){
        ElementosFormularioRegistro.Form.LastName.invoke('val',lname)
      }
      static InsertarPassword(pass){
        ElementosFormularioRegistro.Form.Password.invoke('val', pass)
      }

      static InsertarConfirmPassword(cpass){
        ElementosFormularioRegistro.Form.ConfirmarPassword.invoke('val',cpass)
      }

}