export class LoginElementos{
        static get LoginInputs(){
            return{
                get User(){
                    return cy.get('input[name="login"]')
                }, 
                get PasswordLogin(){
                    return cy.get('input[name="password"]')
                }
            }
        }

        static get Buttuns(){
            return{
                get ButtunLogin(){
                    return cy.get('button[type="submit"]')
                }
            }
        }

}