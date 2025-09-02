export class ElementosFormularioRegistro{
    static get Form(){
        return{
            get Login(){
                return cy.get('input#username')
            },
            get FirtsName(){
                return cy.get('input#firstName')
            },
            get LastName(){
                return cy.get('input#lastName')
            },
            get Password(){
                return cy.get('input#password')
            },
            get ConfirmarPassword(){
                return cy.get('input#confirmPassword')
            }
        }
    }

    static get Buttons(){
        return{
            get ButtonRegister(){
                return cy.contains('button', 'Register')
            },
            get ButtonCancel(){
                return cy.get('a[role="button"]')
            }
        }
    }


}