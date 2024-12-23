// This variable can be imported and used in other parts of the application
export let title = "Shared State Test";
import { useStateInDom } from "../../src/state.mjs";
import { sharedState } from "../../src/lemon.js";

// Export a function called `page`, which returns a string containing HTML content
export function page() {
    return {
        tag: "p",
        text: "History: ",
        children: [
            useStateInDom([sharedState], () => ({
                tag: "ul",
                children: sharedState.value.items.map((item) => ({
                    tag: "li",
                    text: item
                }))
            })),
        ]
    };
}