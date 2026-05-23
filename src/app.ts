import * as readline from "readline";
import { todo_manager } from "./todo_manager";

const todoManager = new todo_manager();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showMenu(): void {
  console.log(`
1. Add Todo
2. View Todos
3. Complete Todo
4. Delete Todo
5. Exit
`);

  rl.question("Choose option: ", (answer) => {
    handleMenu(answer);
  });
}

function handleMenu(option: string): void {
  switch (option) {
    case "1":
      rl.question("Enter todo: ", (todoText) => {
        todoManager.add_todo(todoText);

        showMenu();
      });
      break;

    case "2":
      todoManager.view_todo();

      showMenu();
      break;

    case "3":
      rl.question("Enter todo number: ", (num) => {
        todoManager.complete_todo(Number(num) - 1);

        showMenu();
      });
      break;

    case "4":
      rl.question("Enter todo number: ", (num) => {
        todoManager.delete_todo(Number(num) - 1);

        showMenu();
      });
      break;

    case "5":
      console.log("Goodbye!");
      rl.close();
      break;

    default:
      console.log("Invalid option");

      showMenu();
  }
}

showMenu();