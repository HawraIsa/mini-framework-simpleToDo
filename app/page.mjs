import { Input } from "./components/input.mjs";
import { Button } from "./components/button.mjs";
import { TodoItem } from "./components/todoItem.mjs";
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
