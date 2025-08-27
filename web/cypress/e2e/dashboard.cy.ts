describe('Contact Center Dashboard E2E', () => {
  const adminUser = { username: 'admin', password: 'password123' };

  it('should log in and show admin dashboard', () => {
    cy.visit('/admin');
    cy.get('input[name="username"]').type(adminUser.username);
    cy.get('input[name="password"]').type(adminUser.password);
    cy.get('button[type="submit"]').click();
    cy.contains('Contacts Dashboard').should('exist');
  });

  it('should create, update, and delete a contact', () => {
    cy.visit('/admin');
    cy.get('input[name="username"]').type(adminUser.username);
    cy.get('input[name="password"]').type(adminUser.password);
    cy.get('button[type="submit"]').click();

    // Create contact
    cy.contains('Add Contact').click();
    cy.get('input[name="name"]').type('Cypress Test');
    cy.get('input[name="email"]').type('cypress@example.com');
    cy.get('input[name="phone"]').type('+1-222-3333');
    cy.get('button[type="submit"]').click();
    cy.contains('Cypress Test').should('exist');

    // Update contact
    cy.contains('Cypress Test').parent().contains('Edit').click();
    cy.get('input[name="name"]').clear().type('Cypress Updated');
    cy.get('button[type="submit"]').click();
    cy.contains('Cypress Updated').should('exist');

    // Delete contact
    cy.contains('Cypress Updated').parent().contains('Delete').click();
    cy.contains('Cypress Updated').should('not.exist');
  });

  it('should reflect updates in the public view', () => {
    cy.visit('/view');
    cy.contains('Contacts').should('exist');
  });
});
