// Export a variable called `title` with the value "Video Test" to be reused
export const title = "Video Test";

// Export a function called `page`, which returns text with html content
export function page() {
    return {
        tag: "p",
        text: "Video Test",
        children: [
            { tag: "br" },
            {
                tag: "video",
                attrs: {
                    src: "/assets/video.mp4",
                    controls: true,
                    autoplay: true,
                }
            },
        ],
    };
}