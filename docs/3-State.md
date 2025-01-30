# State Management

If you want to have element that react to data changes then you will need some form of state management. LemonJS provides built in tools for this.

## Create a stateful variable
```javascript
import { state } from "../../src/state.mjs";
const count = state(0);
```

## Update the value
```javascript
count.value = 1;
```
after you run the above code then the value will be updated. and it will also update all the listeners.

## Listen to changes
There are multiple ways to listen to changes inside the state.
the first is to manually subscribe to the state object
```javascript
count.subscribe(() => {
    console.log(count.value);
});
```
or you can use the useState function to auto subscribe to changes. you will need to provide a list of the states you want to listen to changes in as the first parameter and the second on would be a function that is ran every time the state is changed.

please be careful not to update one of the states in the list inside the function as that would cause an infinite loop.
```javascript
import { state, useState } from "../../src/state.mjs";
const count = state(0);
useState([count], () => {
    console.log(count.value);
});
```

the pervious methods to listen for state changes were for for running normal code. but if you want to change the DOM based om state changes then you need to use useStateInDOM function
```javascript
import { state, useStateInDom } from "../../src/state.mjs";
export function page() {
    const count = state(0);
    return useStateInDom([count], () => ({
        {
            tag: "p",
            text: count.value,
        }
    }));
}
```
this would display the value of count state inside the dom and whenever the value is changed then the DOM would change automatically

## Derived State
derived state is state that is calculated from another state. instead of providing a value you provide a calculation that return a value based on another state. please look at the example below
```javascript
import { state, derived } from "../../src/state.mjs";
    const celsius = state(0);
    const fahrenheit = derived(celsius, () => celsius.value * 9/5 + 32);
```
when ever the celsius value is changed the the derived state fahrenheit would also change accordingly.

## sharing state across pages
LemonJS provides a shared state function called sharedState you can import it from lemon.js

you can assign the data in one page
### first page:
```javascript
import { state, useState } from "../../src/state.mjs";
import { sharedState } from "../../src/lemon.js";
export function page() {
     let count = state(0);
     useState([data], () => {
        sharedState.value = {
            ...sharedState.value,
            count: count.value
        };
    });
}
```

and when you also import the sharedState in another page the value is available
### second page:
```javascript
import { useStateInDom } from "../../src/state.mjs";
import { sharedState } from "../../src/lemon.js";

export function page() {
    return "count:" + useStateInDom([sharedState], () => 
    (
        {
            tag: "p",
            text: sharedState.value.count,
        }
    )
    );
}
```

## page State
Another import from LemonJS is pageState which includes the location data from the url
```javascript
import { pageState } from "../../src/lemon.js";

export function page() {
    return useStateInDom([pageState], () => (
        {
            tag: "div",
            text: `pageState:  ${pageState.value}`,
        }
    )
    );
}
```