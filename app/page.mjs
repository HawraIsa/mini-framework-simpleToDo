import { Input } from "./components/input.mjs";
import { Button } from "./components/button.mjs";
import { TodoItem } from "./components/todoItem.mjs";
import { Footer } from "./components/footer.mjs";
import { state, useStateInDom } from "./src/state.mjs";

export function page() {
    const todos = state([]); // empty list for todos
    const inputValue = state(""); // store current value from the input field
    let idCounter = 0; // create a counter to give each todo a unique ID

    // add a new todo item
    const addTodo = () => {
        // if the input has more than 1 character
        if (inputValue.value.trim().length > 1) {
            // add the new todo to the list
            todos.value = [
                ...todos.value, // keep the existing todos then create a new todo item
                { 
                    id: ++idCounter,
                    text: inputValue.value.trim(), 
                    completed: false },
            ];
            
            console.log("Current Todos:", todos.value);
            inputValue.value = ""; // clear the input field after adding the todo
        } else {
            // show an alert if the input is too short
            alert("Todo item must be more than 1 character!");
        }
    };

    // edit a todo item
    const editTodo = (id, newText) => {
        // create a new list with the updated text for this id
        const updatedTodos = todos.value.map((todo) => {
            // check if the current todo matched the id
            if (todo.id === id) {
                // return a new object with updated txt, keep other properties the same
                return { ...todo, text: newText.trim()};
            }

            //if id not match, return the same todo
            return todo
        });

        // update the list with the new version
        todos.value = updatedTodos;
    };

    // delete a todo item
    const deleteTodo = (id) => {
        // create a new list without the todo matching the id
        const updatedTodos = todos.value.filter((todo) => todo.id !== id);

        // update the list to be displayed without it
        todos.value = updatedTodos;
    };

    // filter items
    // toggle items

    // clear completed items
    const clearCompleted = () => {
        // keep only the todos that are not completed
        const activeTodos = todos.value.filter((todo) => !todo.completed);

        // update the list with only active todos
        todos.value = activeTodos;
    };

    // select all todos
    const selectAllTodos = () => {
        // check if all todos are marked as completed
        const allCompleted = todos.value.every((todo) => todo.completed);

        // update each item to be marked as complete vs all completed
        const updatedTodos = todos.value.map((todo) => ({
            ...todo, // copy todos into the new object
            completed: !allCompleted, // if all of them are completed, unmark them
        }));

        // update the list
        todos.value = updatedTodos;
    }


    // return the structure of the page to show 
    return useStateInDom([todos, inputValue], () => {
        return {
            "tag": "div", // main container for the page
            "attrs": { 
                "class": "homePage" 
            }, // assign a class for styling
            "children": [
                {
                    "tag": "div", // container for the input field and button
                    "attrs": { 
                        "class": "inputContainer" 
                    },
                    "children": [
                        Input({
                            placeholder: "Add a todo item...", // placeholder text
                            value: inputValue.value, // set current value in the input
                            onInput: (e) => (inputValue.value = e.target.value), // update input value as you type
                            onEnter: () => addTodo(), // add todo when pressing the Enter key
                        }),
                        Button({
                            text: "Add Todo", // button text
                            onClick: () => addTodo(), // add todo when the button is clicked
                        }),
                        Button({
                            text: "Select All", // button txt
                            onClick: () => selectAllTodos(), // select all items on click
                        }),
                    ],
                },
                {
                    "tag": "ul", // list to show all the todos
                    "attrs": { 
                        "class": "todoList"  // css class
                    }, 
                    "children":
                        todos.value.length > 0 ? todos.value.map((todo) => // if there are todos, show them
                            TodoItem({
                                todo, // pass each todo to the TodoItem component
                                onEdit: (newText) => editTodo(todo.id, newText),
                                onDelete: () => deleteTodo(todo.id),

                            })
                        ) : [
                            { 
                                "tag": "li", // the msg when there are no todos
                                "attrs": { "class": "emptyState" },
                                "text": "No todos yet. Start by adding one!", // display message
                            },
                        ],
                    },
            ],
        };
    });
}
