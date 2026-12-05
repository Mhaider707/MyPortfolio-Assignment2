/* global describe, it, cy */

describe('Portfolio Navigation', () => {
  it('opens About Me and loads saved projects from the backend', () => {
    cy.viewport(981, 729);
    cy.visit('/');

    cy.contains('h1', 'Welcome to my portfolio').should('be.visible');

    cy.contains('main a', 'Learn more about me').click();
    cy.location('pathname').should('eq', '/about');

    cy.intercept('GET', '/api/projects').as('loadProjects');
    cy.contains('nav a', /^Projects$/).click();

    cy.location('pathname').should('eq', '/projects');
    cy.wait('@loadProjects')
      .its('response.statusCode')
      .should('eq', 200);

    cy.contains('h2', 'Saved Projects').scrollIntoView().should('be.visible');
    cy.screenshot('part4-saved-projects');
  });
});