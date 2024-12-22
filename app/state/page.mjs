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
    return {
        tag: "p",
        children: [
            {
                tag: "button",
                attrs: {
                    id: "button",
                },
                text: "+"
            },
            {
                tag: "button",
                attrs: {
                    id: "button2",
                },
                text: "-"
            },
            {
                tag: "p",
                text: "state: ",
                children: [
                    {
                        tag: "span",
                        state: data,
                        text: data.value.toString(),
                    },
                ],
            },
            {
                tag: "p",
                text: "derived: ",
                children: [
                    {
                        tag: "span",
                        state: double,
                        text: double.value.toString(),
                    },
                ],
            },
            {
                tag: "p",
                text: "list: ",
                children: [
                    {
                        tag: "span",
                        state: sharedState,
                        text: sharedState.value.items,
                    },
                ],
            },
            {
                tag: "a",
                text: "Share state test",
                attrs: {
                    href: "/sharedState",
                },
            },
        ]
    };
}