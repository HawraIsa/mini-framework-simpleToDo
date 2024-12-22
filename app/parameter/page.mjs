export let title = "Parameter Test";

export function page(Parameters) {
    console.log(Parameters);
    // const socket = new WebSocket('ws://localhost:8080/socket');
    // console.log("socket created: ", socket);
    // socket.onmessage = (event) => {
    //     console.log("socket received: ", event.data);
    // };
    return {
        tag: "p",
        children: Object.keys(Parameters).map((key) => ({
            tag: "span",
            children: [
                {
                    tag: "br",
                },
                {
                    tag: "span",
                    text: `${key} = ${Parameters[key]}`,
                }
            ]
        })),
    };
}