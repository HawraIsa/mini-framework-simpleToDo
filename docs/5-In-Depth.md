# In-Depth overview


## main script

The Lemon.js framework is very simple under the hood
it relies on standard Javascript features and it uses module files ".mjs" in order to be able to import the functions from other script files.

it uses a main script for the Lemon.js framework

that script handles loading the page data. it runs the function Page() and sends the url parameter to the function as well

furthermore, the same script also overwrites the onclick function of links to make this support the routing in the framework and also load the next page() without refreshing the page

## State

the state management in the Lemon.js framework uses the observer pattern.
the observer pattern is a very common pattern that is used in a lot of JS frameworks

the state object keeps a list of listeners that will be notified when the value changes instead of the having to check the value periodically.
the framework also have built in methods to consume the state and automatically subscribe to changes

## DOM

the dom abstraction is very simple and it just maps properties form a JS object to a dom element and you can add any attribute from the object without having to add code for every single one. this also allows for forward compatibility, if a new html element is added then you can immediately use it in Lemon.js

there is how ever a shortcut for textContent with the text content

## Events

the event management is tied to the DOM abstraction. when you create the DOM element you can add to the attrs such as onclick or oninput and you give it a function as a value. the DOM abstraction then passes these functions to the actual DOM as is. this allows you do to add any DOM element event