export let title = "Parameter Test";

export function page(Parameters) {
    return `parameters are: ${Object.keys(Parameters).map((key) => `<br>${key} = ${Parameters[key]}`)}`;
}