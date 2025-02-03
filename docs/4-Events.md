# Event handling

Handling events in the DOM can be an important step in building a modern webApp. therefore Lemon.js has a built in method to add event handling such as when a button is pressed or a form is submitted.

## A simple onclick
The simplest example can be when you add code to run when a button is pressed
```javascript
{
    "tag": "button",
    text: "Hello",
    attrs: {
        onclick: () => {
            console.log("Hello world");
        }
    }
},
```
as you can see the event is added to the element at the same time the element is created. this is much easier then the alternative where you have to run 'document.getElementByID("mybutton")' and also make sure your button is assign a unique id to find it.

## Submitting a form

You can also use the event handling for more complex tasks such as submitting a form. here is an example:
```javascript
{
    "tag": "form",
    attrs: {
        onsubmit: (e) => {
            e.preventDefault();
            const data = new FormData(e.target);
            console.log(data);
        }
    },
    children: [
        {
            tag: "fieldset",
            children: [
                {
                    "tag": "h2",
                    "text": "Please fill all the fields",
                },
                {
                    tag: "label",
                    text: "Age ",
                    children: [
                        {
                            "tag": "input",
                            attrs: {
                                "type": "number",
                                name: "age",
                                min: 0,
                                max: 120,
                            },
                        },
                    ]
                },
                {
                    "tag": "br",
                },
                {
                    "tag": "br",
                },
                {
                    tag: "label",
                    text: "Date of birth ",
                    children: [
                        {
                            "tag": "input",
                            attrs: {
                                "type": "date",
                                name: "dob",
                            },
                        },
                    ]
                },
                {
                    "tag": "br",
                },
                {
                    "tag": "br",
                },
                {
                    tag: "label",
                    text: "Location ",
                    children: [
                        {
                            "tag": "select",
                            attrs: {
                                name: "location",
                            },
                            children: [
                                {
                                    "tag": "option",
                                    text: "Aali",
                                },
                                {
                                    "tag": "option",
                                    text: "Manama",
                                },
                            ]
                        },
                    ],
                },
                {
                    "tag": "br",
                },
                {
                    "tag": "br",
                },
                {
                    "tag": "button",
                    text: "Submit",
                    attrs: {
                        type: "submit",
                    }
                },
            ]
        },
    ],
}
```

you can access the event in the function like you normally would in the traditional method to do things such as e.preventDefault()


## Events and state management

Of course you can combine the event management with state management.
just call the state object in the event function and it will respond normally

```javascript
export function page() {
    let data = state(0);
    return {
        tag: "p",
        children: [
            {
                tag: "button",
                attrs: {
                    onclick: () => {
                        data.value = data.value + 1;
                    },
                },
                text: "+",
            },
            {
                tag: "p",
                text: "state: ",
                children: [
                    useStateInDom([data], () => ({
                        tag: "span",
                        text: data.value.toString(),
                    })),
                ],
            },
        ]
    };
}
```

## Window events

all the previous examples were for handling events from DOM elements. but, if you want to handle window event like: scroll, keyboard press or resize then you can use the "useEvent" function

```javascript
import { useEvent } from "../src/event.mjs";

export function page() {
    useEvent("keydown", (e) => {
        console.log(e);
    })
}
```

the "useEvent" function takes 2 parameters. the first is the event you want to use and the second is the function that you want to run when ever the event happens