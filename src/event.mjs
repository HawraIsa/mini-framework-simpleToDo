export function useEvent(event, func) {
    window.addEventListener(event, (e) => {
        func(e);
    })
}
