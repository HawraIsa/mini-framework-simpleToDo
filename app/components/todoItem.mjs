export function TodoItem({ todo, onToggle, onDelete }) {
    return {
        "tag": "li", // html tag for the list item
        "attrs": { "class": todo.completed ? "todoItem completed" : "todoItem" }, // set class based on the completion status of the todo
        "children": [ // child elements within the list item
            {
                "tag": "input", // html tag
                "attrs": {
                    "type": "checkbox", // input type
                    "class": "checkbox", // css class
                    "checked": todo.completed, // checked state based on completion
                    "onclick": onToggle, // event handler for toggling completion
                },
            },
            {
                "tag": "span", // span elements to display the to do list
                "attrs": { "class": "todoText" }, // css class for text
                "text": todo.text, // text content of the todo
            },
            {   // button to delete a todo item
                "tag": "button",
                "attrs": {
                    "class": "deleteButton", // button css class
                    "onclick": onDelete, // event handler for deletion
                },
                "text": "Delete", // button label
            },
        ],
    };
}
