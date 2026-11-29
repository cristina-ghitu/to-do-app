## User Story US-001: Add a task

As a user,
I want to add a task to my to-do list
so that I can keep track of the things I need to do.


## Functional Requirements

- FR-001: The user can enter a task title
- FR-002: The user can submit a task using Enter
  or the Add button.
- FR-003: Empty or whitespace-only titles are rejected.
- FR-004: New tasks are active by default.


## Acceptance criteria

AC-001: Add a valid task

Given the application is open
And the input contains some text
When the user submits the form
Then a new task appears
And the task is active
And the input field is cleared.
  

AC-002: Reject an empty task

Given the input contains only whitespace
When the user submits the form
Then no new task is created
And validation feedback is displayed.
  

## User Story US-002: Complete a task

As a user,
I want to complete tasks
so that I can track my progress.


## Functional Requirements

- FR-001: A user can mark a task between active and completed

## Acceptance criteria
  
AC-001: Complete a task  

Given a task is finished
And the task status is Active
When the user toggles it
Then the task status is changed to Completed


AC-002: Reopen a completed task 

Given a task is completed
And the task status is marked as completed
When the user toggles it
Then the task status change to Active
  

## User Story US-003: Delete a task

As a user,
I want to delete tasks I no longer need
So that I can keep my list clean and up to date
 

## Functional Requirements

- FR-001: A user can delete active and completed tasks
- FR-002: A deleted task dissapears from the list


## Acceptance criteria


AC-001: Delete a task

Given a task is created
When the user press delete button
Then the task is no longer present in the list
And a message is displayed on the screen



## User Story US-004: Edit a task

As a user, 
I want to edit my tasks
So that I can make changes in tasks that already exist


## Functional Requirements

- FR-001: A user can edit active tasks and save changes clicking a button
- FR-002: An edited task overwritten the previous existing task
- FR-003: An edited task persists after the page is refreshed

## Acceptance criteria

AC-001: Edit a task

Given the user clicks the edit button
And the user makes changes to an existing task
When the save button is clicked 
Then the task is updated 


AC-002: No changes are made

Given the user clicks the edit button
And the user makes no modification to an existing task
When the save button is clicked 
Then nothing is changed