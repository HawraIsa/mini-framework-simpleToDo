// import { state } from "./src/state.mjs";
//import { Header } from "./components/header.mjs";
import { Input } from "./components/input.mjs";
import { Button } from "./components/button.mjs";
import { TodoItem } from "./components/todoItem.mjs";
import { Footer } from "./components/footer.mjs";

export function page() {
    // sample todolist for testing
    const todos = [
        { id: 1, text: "sample todo 1", completed: false },
        { id: 2, text: "sample todo 2", completed: true },
    ];

    return {
        "tag": "div",
        "attrs": {
            "class": "homePage"
        },
        "text": "Add a todo item",
        "children": [
            {
                "tag": "p",
                "attrs": { "class": "inputContainer" },
                "children": [
                    Input({
                        placeholder: "Add a todo item..."
                    }),
                    Button({
                        text: "Add Todo",
                    }),  
                ],
            },
            {
                "tag": "ul",
                "attrs": { "class": "todoList" },
                "children": todos.map((todo) =>
                    TodoItem({
                        todo,
                    })
                ),
            },
            Footer({
                itemsLeft: todos.filter((todo) => !todo.completed).length,
            }),
        ],
    };
}
