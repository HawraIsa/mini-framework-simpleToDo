export let title = "Parameter Test";

export function page(Parameters) {
    console.log(Parameters);
    const socket = new WebSocket('ws://localhost:8080/socket');
    console.log("socket created: ", socket);
    socket.onmessage = (event) => {
        console.log("socket received: ", event.data);
    };
    return `parameters are: ${Object.keys(Parameters).map((key) => `<br>${key} = ${Parameters[key]}`)}`;
}