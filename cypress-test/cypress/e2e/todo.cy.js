

describe('Test Cypress sencillo, TodoMVC', () => {

   // Ejecuta antes de cada prueba para no repetir código
    beforeEach(() => {
    
    cy.visit('https://todomvc.com/examples/react/dist/#/')
   })

   // Crear una tarea y verificar que se muestre en la lista de tareas
  it('Crear una tarea',  () => {
    
    cy.get('.new-todo').type('cypress{enter}')
    cy.get('.todo-list li').should('contain', 'cypress')
    cy.get('.todo-list li').should('be.visible')
    
  })

  // Crear una tarea, marcarla como completada y verificar que se muestre como tal
it('Marcar una tarea como completada', () => {
  cy.get('.new-todo').type('cypress{enter}')
  
  // 1. Marcamos el checkbox
  cy.get('.todo-list li').contains('cypress').parents('li').find('input[type="checkbox"]').check()

    // 2. Verificamos que la tarea se muestre como completada
  cy.get('.todo-list li').contains('cypress').parents('li').should('have.class', 'completed')

})

  // Desmarcar una tarea completada
  it('Desmarcar una tarea completada', () => {
    

    cy.get('.new-todo').type('cypress{enter}')
    cy.get('.todo-list li').contains('cypress').parents('li').find('input[type="checkbox"]').check()
    cy.get('.todo-list li').contains('cypress').parents('li').find('input[type="checkbox"]').uncheck()
    cy.get('.todo-list li').contains('cypress').should('not.have.class', 'completed')
    
  })

  // Editar una tarea
it('Editar una tarea', () => {
  cy.get('.new-todo').type('cypress{enter}')

  cy.contains('label', 'cypress').dblclick()
  cy.focused().clear().type('cypress hill{enter}')
  cy.contains('label', 'cypress hill').should('be.visible')
})


  // Eliminar una tarea
    it('Borrar tarea', () => {
    
    cy.get('.new-todo').type('cypress{enter}')
    cy.get('.todo-list li').contains('cypress').parents('li').as('tareaCypress')
    cy.get('@tareaCypress').find('.destroy').click({ force: true })
    cy.get('.todo-list li').should('not.exist')
    
  })

  
//Agrega varias tareas a la lista, algunas completadas y otras no completadas. Haz clic en el botón de filtro correspondiente a las tareas completadas.
//Verifica que solo se muestren las tareas completadas en la lista. Haz clic en el botón de filtro correspondiente a las tareas no completadas.
//Verifica que solo se muestren las tareas no completadas en la lista. Haz clic en el botón "All" para volver a mostrar todas las tareas en la lista.
    it('Filtrar tareas', () => {
    
    cy.get('.new-todo').type('tarea 1{enter}')
    cy.get('.todo-list li').contains('tarea 1').parents('li').find('input[type="checkbox"]').check({ force: true })
    cy.get('.new-todo').type('tarea 2{enter}')
    cy.get('.new-todo').type('tarea 3{enter}')
    cy.get('.new-todo').type('otra tarea{enter}')
    cy.get('.todo-list li').contains('otra tarea').parents('li').find('input[type="checkbox"]').check({ force: true })
    
    // Filtro de tareas completadas
    cy.get('.footer').contains('Completed').click()
    cy.get('.todo-list li').should('have.length', 2)
    cy.get('.todo-list li').should('contain', 'tarea 1')
    cy.get('.todo-list li').should('contain', 'otra tarea')
    cy.get('.todo-list li').should('not.contain', 'tarea 2')
    cy.get('.todo-list li').should('not.contain', 'tarea 3')


    // Filtro de tareas no completadas
    cy.get('.footer').contains('Active').click()
    cy.get('.todo-list li').should('have.length', 2)
    cy.get('.todo-list li').should('contain', 'tarea 2')
    cy.get('.todo-list li').should('contain', 'tarea 3')
    cy.get('.todo-list li').should('not.contain', 'tarea 1')
    cy.get('.todo-list li').should('not.contain', 'otra tarea')

    // Filtro de todas las tareas
    cy.get('.footer').contains('All').click()
    cy.get('.todo-list li').should('have.length', 4)
    cy.get('.todo-list li').should('contain', 'tarea 1')
    cy.get('.todo-list li').should('contain', 'tarea 2')
    cy.get('.todo-list li').should('contain', 'tarea 3')
    cy.get('.todo-list li').should('contain', 'otra tarea')
        

    })
})