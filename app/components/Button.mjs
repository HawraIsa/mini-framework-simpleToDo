export function Button({ text, onClick }) {
    return {
        "tag": "button", // html tag
        "attrs": {
            "class": "button", // css class
            "onclick": onClick, // click event handler
        },
        "text": text, // button label
    };
}
