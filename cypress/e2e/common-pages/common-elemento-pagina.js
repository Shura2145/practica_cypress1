export class CommonPagesElementos{
      static get MenuSuperior(){
        return{
            get Homepage(){
                return  cy.contains('a', 'Buggy Rating')
            }, 
            get Register(){
                return cy.get('a[href="/register"]')
            }
        }
       } 
}