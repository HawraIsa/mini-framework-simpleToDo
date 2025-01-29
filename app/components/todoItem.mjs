export function TodoItem({ todo, onToggle, onDelete, onEdit, onToggleEditing }) {
    // handle key press events
    const handleKeyPress = (event) => {
        // check if the pressed key is (Enter)
        if (event.key === 'Enter') {
            onEdit(event.target.value); // call onEdit with the new value
        }
    };

    return {
        "tag": "li", // html tag for the list item
        "attrs": { "class": todo.isEditing ? "todoItem editing" : (todo.completed ? "todoItem completed" : "todoItem") }, // set class based on the completion status of the todo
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
            todo.isEditing ? { // if the todo item is in editing mode, render an input field
                "tag": "input", // create an input element for editing
                "attrs": {
                    "type": "text", // input type is text
                    "class": "editInput", // css style
                    "value": todo.text, // set the current todo text as the input value
                    "onkeydown": handleKeyPress, // handle key press for saving
                    "onclick": (e) => e.stopPropagation(), // prevent checkbox toggle on click
                },
            } : {
                "tag": "span", // span elements to display the to do list
                "attrs": { 
                    "class": "todoText", 
                    "ondblclick": () => onToggleEditing(todo.id), }, // edit on double-click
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
