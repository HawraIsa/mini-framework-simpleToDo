export let title = "DOM Test Page";
export function page() {
    return {
        "tag": "div",
        "children": [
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
            },
        ]
    };
}

// <fieldset>
//     <legend>Are You Smarter Than a 5th Grader?</legend>
//     Yes <input name="yes" type="radio" value="yes" />

//     No <input name="no" type="radio" value="no" />
// </fieldset>