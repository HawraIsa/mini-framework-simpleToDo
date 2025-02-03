import { Input } from "./components/input.mjs";
import { Button } from "./components/button.mjs";
import { TodoItem } from "./components/todoItem.mjs";
import { Footer } from "./components/footer.mjs";
import { state, derived, useStateInDom } from "./src/state.mjs";
import { useState } from "../src/state.mjs";
import { useEvent } from "../src/event.mjs";

export function page() {
    const todos = state([]); // empty list for todos
    const filter = state(window.location.hash != "" ? window.location.hash.substring(1) : "all"); // current filter state
    // filter the list
    const getFilteredTodos = () => {
        if (filter.value == "completed") { // if a todo is completed
            return todos.value.filter((todo) => todo.completed);
        } else if (filter.value == "active") { // if a todo is active
            return todos.value.filter((todo) => !todo.completed); // show todos that are not completed
        }
        return todos.value; // "all"
    };

    // useEvent("click", (e) => {
    //     console.log(e);
    // })

    // useEvent("scroll", (e) => {
    //     console.log("user scrolled");
    // })

    // useEvent("keydown", (e) => {
    //     console.log(e);
    // })

    const filteredTodos = state([]);
    useState([todos,filter], () => {
        filteredTodos.value = getFilteredTodos();
    });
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
                    isEditing: false, //track editing state
                },
            ];
            console.log("Current Todos:", todos.value);
            inputValue.value = ""; // clear the input field after adding the todo
        } else {
            // show an alert if the input is too short
            alert("Todo item must be more than 1 character!");
        }
    };

    // toggle editing 
    const toggleEditing = (id) => {
        todos.value = todos.value.map((todo) => // set editing to true
            todo.id === id ? { ...todo, isEditing: true } : todo
        );
    };    

    // edit a todo item
    const editTodo = (id, newText) => {
        // create a new list with the updated text for this id
        const updatedTodos = todos.value.map((todo) => {
            // check if the current todo matched the id
            if (todo.id === id) {
                // return a new object with updated txt, keep other properties the same
                return { ...todo, text: newText.trim(), isEditing: false};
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
        const ids = filteredTodos.value.map(todo => todo.id);
        // check if all todos are marked as completed
        const allCompleted = todos.value.filter((todo) => ids.includes(todo.id)).every((todo) => todo.completed);
        // update each item to be marked as complete vs all completed
        const updatedTodos = todos.value.map((todo) => ids.includes(todo.id) ? ({
            ...todo, // copy todos into the new object
            completed: !allCompleted, // if all of them are completed, unmark them
        }) : todo);
        // update the list
        todos.value = updatedTodos;
    } 

    // return the structure of the page to show 
    return useStateInDom([filteredTodos, inputValue], () => {

        const hasTodos = todos.value.length > 0; // check if there are todos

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
                            text: filter.value != "completed" ? ("mark "+filter.value + " complete") : "unmark completed", // button txt
                            onClick: () => selectAllTodos(), // select all items on click
                        }),
                    ],
                },
                {
                    tag: "div",
                    attrs: { class: "filters" },
                    children: [
                        Button({
                            text: "All", // show all todos button
                            onClick: () => { // set filter to all
                                filter.value = "all";
                                window.history.replaceState(null, "Todo - all", "#all");
                                console.log("Filter changed to:", filter.value);
                            },
                            class: filter.value === "all" ? "filterButton selected" : "filterButton", // highlight btn if all filter is active
                        }),
                        Button({
                            text: "Active", // show active todos button
                            onClick: () => { // set filter to active
                                filter.value = "active";
                                window.history.replaceState(null, "Todo - active", "#active");
                                console.log("Filter changed to:", filter.value);
                            },
                            class: filter.value === "active" ? "filterButton selected" : "filterButton", // highlight btn if active filter is active
                        }),
                        Button({
                            text: "Completed", // show completed todos button
                            onClick: () => { // set filter to completed
                                filter.value = "completed";
                                window.history.replaceState(null, "Todo - completed", "#completed");
                                console.log("Filter changed to:", filter.value);
                            },
                            class: filter.value === "completed" ? "filterButton selected" : "filterButton", // highlight btn if completed filter is active
                        }),
                    ],
                },
                {
                    "tag": "ul", // list to show all todos
                    "attrs": { 
                        "class": "todoList" // css class
                    }, 
                    
                    "children":
                    filteredTodos.value.length > 0 // if there are filtered to todos, show them
                        //todos.value.length > 0 // if there are todos, show them
                        ? filteredTodos.value.map((todo) => 
                            //? todos.value.map((todo) =>
                                  TodoItem({
                                      todo, // pass each todo to the TodoItem component
                                      onToggle: () => toggleTodo(todo.id), // Mark as complete/incomplete
                                      onEdit: (newText) => editTodo(todo.id, newText), // pass onEdit function
                                      onDelete: () => deleteTodo(todo.id),
                                      onToggleEditing: () => toggleEditing(todo.id), // Enable editing mode on double-click
                                      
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
                // render the footer only if there are todo items
                hasTodos ? [ 
                    Footer({
                            // no. of items left as active
                            itemsLeft: todos.value.filter((todo) => !todo.completed).length,
                            filteredLeft: filteredTodos.value.length,
                            // clear completed items
                            onClearCompleted: () => clearCompleted(),
                        })
                    ] : [],
                ].flat(), // flatten the array to avoid nulls (returns empty array)
            //],
        };
    });
}
