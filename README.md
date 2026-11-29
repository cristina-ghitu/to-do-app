# To-do list

A single-page app for adding, completing, editing, and deleting tasks. It uses semantic HTML5, plain CSS3, and vanilla JavaScript (ES6+).

## Run locally

Open [index.html](index.html) in a browser with JavaScript and local storage enabled. No dependencies or build step are required.

## Use the app

- **Add a task.** Enter a title and select **Add** or press **Enter**. New tasks start active and appear at the bottom of the list.
- **Complete or reopen a task.** Check the box to complete the task and strike through its title. Uncheck it to make the task active again.
- **Edit an active task.** Select **Edit** to open the prefilled title field. Select **Save** or press **Enter** to update the title in place. Select **Cancel** to discard your changes. Saving an unchanged title closes the editor.
- **Delete a task.** Select **Delete** on an active or completed task and confirm the browser prompt. The task is removed, and the app displays a message naming it. Canceling keeps the task.

The app trims leading and trailing spaces when adding or editing a title and displays a validation message for blank or whitespace-only titles.

## Task storage

The app stores task titles and completion status in the browser’s `localStorage` under the `todo-tasks` key. Saved changes persist across page refreshes in the same browser and storage context.

## Project structure

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page structure, task input form, and task list. |
| [styles.css](styles.css) | Layout, warm cream and dusty pink palette, and completed-task styling. |
| [app.js](app.js) | Task rendering, interactions, validation, and local storage. |
| [specs.md](specs.md) | User stories, functional requirements, and acceptance criteria. |
| [AGENTS.md](AGENTS.md) | Project constraints and contributor instructions. |
