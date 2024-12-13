// Export a variable called `title` with the value "Photo Test"
import { state, useState, derived, pageState } from "/src/state.mjs";

// This variable can be imported and used in other parts of the application
export let title = "State Test";

// Export a function called `page`, which returns a string containing HTML content
export function page() {
    let data = state(0);
    let double = derived(data, () => data.value * 2);
    setTimeout(() => {
        document.getElementById("button").onclick = () => {
            data.value = data.value + 1;
        };
    }, 10);
    return `<button id="button">Increment</button><p>state:` + useState([data], () => data.value) + "<br/>derived:" + useState([double], () => double.value) + "</p>" + useState([pageState], () => `pageState:  ${pageState.value} <br/><a href='/state#"${crypto.randomUUID()}'>change page</a>`);
}