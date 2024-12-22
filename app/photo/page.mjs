// Export a variable called `title` with the value "Photo Test"
// This variable can be imported and used in other parts of the application
export let title = "Photo Test";

// Export a function called `page`, which returns a string containing HTML content
export function page() {
    return {
        tag: "p",
        text: "Photo Test",
        children: [
            { tag: "br" },
            {
                tag: "img",
                attrs: {
                    src: "/assets/gif.gif"
                }
            },
            { tag: "br" },
            {
                tag: "img",
                attrs: {
                    src: "/assets/photo.jpg"
                }
            },
        ],
    }
}