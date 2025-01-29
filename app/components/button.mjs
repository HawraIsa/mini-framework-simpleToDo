export function Button({ text, onClick, class:customClass }) {
    return {
        "tag": "button", // html tag
        "attrs": {
            "class": customClass || "button", // Use the provided class or fallback to "button"
            "onclick": onClick, // click event handler
        },
        "text": text, // button label
    };
}
