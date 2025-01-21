export function Footer({ itemsLeft, onClearCompleted }) {
    return {
        "tag": "div", // html tag for footer container
        "attrs": { "class": "footer" }, // css class
        "children": [
            {    // span element to display the number of items left
                "tag": "span",
                "attrs": { "class": "itemsLeft" }, //css class for items left
                "text": `Items left: ${itemsLeft}`, // text content showing items left
            },
            {   // button to clear completed items
                "tag": "button",
                "attrs": {
                    "class": "clearButton", // css class
                    "onclick": onClearCompleted, // event handler for the button
                },
                "text": "Clear Completed", // button label
            },
        ],
    };
}
