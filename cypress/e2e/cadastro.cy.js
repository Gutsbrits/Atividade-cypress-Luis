describe('Fluxo de cadastro de clínica', () => {
  
  it('Clica no link "Cadastra-se" e redireciona para a página de cadastro da clínica', () => {
    cy.visit('/')
    cy.get('[href="/cadastro"]').click()
    cy.location('pathname').should('equal', '/cadastro')
  })

  it('Digita dados da clínica e exibe a área para inserção de dados técnicos', () => {
    cy.visit('/cadastro')
    cy.get('[data-test="inputNome"]').type('Catarina P')
    cy.get('[data-test="inputCNPJ"]').type('123598432')
    cy.get('[data-test="inputEmail"]').type('catarina@email.com')
    cy.get('[data-test="inputSenha"]').type('Senha123')
    cy.get('[data-test="inputSenhaVerificada"]').type('Senha123')
    cy.get('.sc-bcXHqe').click()
    cy.contains('h2', 'Agora, os dados técnicos:').should('be.visible')
  })

})
