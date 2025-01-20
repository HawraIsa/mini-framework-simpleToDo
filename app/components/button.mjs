export function myButton(text, onchange) {
    return {
        tag: "button",
        attrs: {
            onclick: onchange
        },
        text: text
    }
}