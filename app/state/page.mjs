// Export a variable called `title` with the value "Photo Test"
import { state, useStateInDom, derived, useState } from "../../src/state.mjs";
import { sharedState, pageState } from "../../src/lemon.js";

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
        document.getElementById("button2").onclick = () => {
            data.value = data.value - 1;
        };
    }, 10);

    // setInterval(() => {
    //     console.log(Math.random());
    // }, 1000);

    useState([data], () => {
        if (!sharedState.value.items) {
            sharedState.value.items = [];
        }
        sharedState.value = {
            ...sharedState.value,
            items: [...sharedState.value.items, data.value]
        };
    });
    return `<button id="button"> + </button> <button id="button2"> - </button><p>state:` + useStateInDom([data], () => data.value) + "<br/>derived:" + useStateInDom([double], () => double.value) + "<br/>list:" + useStateInDom([sharedState], () => sharedState.value.items) + "<br/> <a href='/sharedState'>share state test</a></p>" + useStateInDom([pageState], () => `pageState:  ${pageState.value} <br/><a href='#${crypto.randomUUID()}'>change page</a>`);
}