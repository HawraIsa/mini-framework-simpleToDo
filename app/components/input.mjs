export function Input({ placeholder, onInput, onEnter }) {
    return {
        "tag": "input", // html tag
        "attrs": {
            "type": "text", // input type
            "class": "inputField", // css class
            "placeholder": placeholder, // placeholder text
            "oninput": onInput, // event handler for key press
            "onkeypress": (e) => { // check if the pressed key is enter
                if (e.key === "Enter") onEnter();
            },
        },
    };
}
