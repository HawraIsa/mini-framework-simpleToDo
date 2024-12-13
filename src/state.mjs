export function state(value) {
    const subs = [];
    return {
        subscribe: (func) => {
            subs.push(func);
        },
        set value(newValue) {
            value = newValue;
            for (let i = 0; i < subs.length; i++) {
                try {
                    subs[i]();
                }
                catch (error) {
                    console.error(error);
                }
            }
        },
        get value() { return value; }
    }
}

export function derived(stateObj, func) {
    const value = state(func());
    stateObj.subscribe(() => {
        value.value = func();
    })
    return value;
}

export function useState(states, func) {
    const id = crypto.randomUUID();
    const adjustedFunc = () => {
        document.getElementById(id).innerHTML = func();
    };
    for (let i = 0; i < states.length; i++) {
        try {
            states[0].subscribe(adjustedFunc);
        }
        catch (error) {
            console.error(error);
        }
    }
    return `<span id="${id}">${func()}</span>`;
}

export const pageState = state(location);
window.addEventListener('popstate', () => {
    pageState.value = location;
});
window.addEventListener('navigation', () => {
    pageState.value = location;
});
