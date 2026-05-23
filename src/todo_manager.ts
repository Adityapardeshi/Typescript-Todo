import {Todo} from "./todo"

export class todo_manager{
    private todos: Todo[] = [];   //private beacuse only clase class can access it ENCASPULATION

    add_todo(value: string): void{
        const new_todo: Todo = {
            id: Date.now(),
            text: value,
            completed: false
        }

        this.todos.push(new_todo);
        console.log("Todo added!")
    }

    delete_todo(index: number): void{
        if(!this.todos[index]){
            console.log("invalid index!")
            return
        }
        this.todos.splice(index, 1);
        console.log("Todo of index "+index +" deleted"!);
    }

    view_todo(): void{
        if(this.todos.length<1){
            console.log("Todo list is empty!");
            return
        }

        this.todos.forEach((todo, index) => {
        console.log(
            `${index + 1}. ${todo.text} [${
            todo.completed ? "Completed" : "Pending"
            }]`
          );
        })
    }

    complete_todo(index: number): void{
        if(!this.todos[index]){
            console.log("invalid index!")
            return
        }
        this.todos[index].completed = true;
        console.log("Todo Completed Successfully");
    }
}