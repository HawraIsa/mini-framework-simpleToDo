// Export a variable called `title` with the value "Psecond page"
export const title = "second page";

// Export a function called `page`, which returns the second page content
export function page() {
    return {
        tag: "p",
        text: "second page",
    };
}