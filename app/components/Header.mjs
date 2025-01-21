export function Header({ text }) {
    return {
        "tag": "h1", // element tag name
        "attrs": { "class": "header" }, // element attributes and its css class
        "text": text, // set text content of the header to the value of the 'text' prop
    };
}
