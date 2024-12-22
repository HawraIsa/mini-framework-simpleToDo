// Export a variable called `title` with the value "Error" to be reused in other parts of the app
export const title = "Error";

// Export a function called `page`, which returns 404 page not found error
export function page() {
    return {
        "tag": "p",
        "text": "Error",
    };
}