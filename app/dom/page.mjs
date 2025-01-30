export let title = "DOM Test Page";
export function page() {
    let date;
    return {
        "tag": "div",
        "children": [
            {
                "tag": "h1",
                "text": "h1 Title",
                attrs: {
                    class: "red blue green",
                },
            },
            {
                "tag": "h2",
                "text": "h2 Title",
            },
            {
                "tag": "h3",
                "text": "h3 Title",
            },
            {
                "tag": "h4",
                "text": "h4 Title",
            },
            {
                "tag": "h5",
                "text": "h5 Title",
            },
            {
                "tag": "h6",
                "text": "h6 Title",
            },
            {
                "tag": "textarea",
                attrs: {
                    "style": "resize: none;",
                    oninput: (e) => {
                        console.log(e.target.value);
                    }
                },
            },
            {
                "tag": "br",
            },
            {
                "tag": "input",
                attrs: {
                    "type": "number",
                    min: 0,
                    max: 5,
                    oninput: (e) => {
                        console.log(e.target.value);
                    }
                },
            },
            {
                "tag": "br",
            },
            {
                "tag": "input",
                bind: (element) => {
                    date = element;
                },
                attrs: {
                    "type": "date",
                    oninput: (e) => {
                        console.log(e.target.value);
                    }
                },
            },
            {
                "tag": "br",
            },
            {
                "tag": "select",
                attrs: {
                    onchange: (e) => {
                        console.log(e.target.value);
                    }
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
            {
                "tag": "br",
            },
            {
                "tag": "button",
                text: "Submit",
                attrs: {
                    type: "submit",
                    onclick: (e) => {
                        console.log("Submitted");
                    }
                }
            },
            {
                "tag": "p",
                text: "according to hasan kadhem: ",
                children: [
                    {
                        "tag": "mark",
                        children: [
                            {
                                "tag": "q",
                                text: "This is amazing",
                            },
                        ]
                    },
                    {
                        "tag": "s",
                        text: " forget about react",
                    },
                ]
            },
            {
                "tag": "details",
                children: [
                    {
                        "tag": "summary",
                        text: "accordion",
                    },
                    {
                        "tag": "p",
                        text: "Hello",
                    },
                ]
            },
            {
                "tag": "meter",
                attrs: {
                    min: 0,
                    max: 100,
                    value: 50,
                }
            },
            {
                "tag": "br",
            },
            {
                "tag": "progress",
                attrs: {
                    min: 0,
                    max: 100,
                    value: 50,
                }
            },
            {
                "tag": "br",
            },
            {
                "tag": "acronym",
                text: "hover here",
                attrs: {
                    title: "this should show when you hover",
                    max: 100,
                    value: 50,
                }
            },
            {
                tag: "form",
                children: [
                    {
                        tag: "fieldset",
                        children: [
                            {
                                tag: "legend",
                                text: "Are you smarter than a 5th grader?"
                            },
                            {
                                tag: "span",
                                text: "yes",
                            },
                            {
                                tag: "input",
                                attrs: {
                                    name: "question",
                                    type: "radio",
                                    value: "yes",
                                    onchange: (e) => {
                                        console.log(e.target.value);
                                    }
                                }
                            },
                            {
                                tag: "span",
                                text: "No",
                            },
                            {
                                tag: "input",
                                attrs: {
                                    name: "question",
                                    type: "radio",
                                    value: "no",
                                    onchange: (e) => {
                                        console.log(e.target.value);
                                    }
                                }
                            },
                        ]
                    }
                ],
            }
        ]
    };
}

// <fieldset>
//     <legend>Are You Smarter Than a 5th Grader?</legend>
//     Yes <input name="yes" type="radio" value="yes" />

//     No <input name="no" type="radio" value="no" />
// </fieldset>