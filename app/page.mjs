import { Input } from "./components/input.mjs";
import { Button } from "./components/button.mjs";
import { TodoItem } from "./components/todoItem.mjs";
import { Footer } from "./components/footer.mjs";
import { state, useStateInDom } from "./src/state.mjs";

export function page() {
    const todos = state([]); // empty list for todos
    const filter = state("all"); // current filter state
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
                    completed: false,
                },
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

    // clear completed items
    const clearCompleted = () => {
        todos.value = todos.value.filter((todo) => !todo.completed); // Keep only active todos
    };

    // toggle items - change the completed status
    const toggleTodo = (id) => {
        // update the list by checking each one by one
        todos.value = todos.value.map((todo) => // if the current todo id = given id
            todo.id === id ? { ...todo, completed: !todo.completed } : todo // change the status between completed/ not completed
        );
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
    return useStateInDom([todos, filter, inputValue], () => {
        return {
            "tag": "div", // main container for the page
            "attrs": { 
                "class": "homePage" 
            }, // assign a class for styling
            "children": [
                {
                    "tag": "div", // container for the input field and button
                    "attrs": { "class": "inputContainer" },
                    "children": [
                        Input({
                            placeholder: "Add a todo item...", // placeholder text
                            value: inputValue.value, // set current value in the input
                            onInput: (e) => (inputValue.value = e.target.value), // update input value as you type
                            onEnter: () => addTodo(), // add todo when pressing the Enter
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
                    "tag": "ul", // list to show all todos
                    "attrs": { 
                        "class": "todoList" // css class
                    }, 
                    "children":
                        todos.value.length > 0  // if there are todos, show them
                            ? todos.value.map((todo) =>
                                  TodoItem({
                                      todo, // pass each todo to the TodoItem component
                                      onToggle: () => toggleTodo(todo.id), // Mark as complete/incomplete
                                      onEdit: (newText) => editTodo(todo.id, newText),
                                      onDelete: () => deleteTodo(todo.id),
                                  })
                              )
                            : [
                                  {
                                      "tag": "li", // the msg when there are no todos
                                      "attrs": { "class": "emptyState" },
                                      "text": "No todos yet. Start by adding one!", // display message
                                  },
                              ],
                },
                Footer({
                    // no. of items left as active
                    itemsLeft: todos.value.filter((todo) => !todo.completed).length,
                    // clear completed items
                    onClearCompleted: () => clearCompleted(),
                }),
            ],
        };
    });
}
