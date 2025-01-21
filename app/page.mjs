
import { state } from "../src/state.mjs";
import { Header } from "../app/components/Header.mjs";
import { Input } from "../app/components/Input.mjs";
import { Button } from "../app/components/Button.mjs";
import { TodoItem } from "../app/components/TodoItem.mjs";
import { Footer } from "../app/components/Footer.mjs";

export function page() {

    return {
        "tag": "div",
        "attrs": {
            "class": "homePage"
        },
        "text": "Add a todo item",
        "children": [
            {
                "tag": "p",
                "children": [
                    {
                        tag: "a",
                        attrs: {
                            href: "/test",
                        },
                        text: "Second Page",
                    },
                    {
                        tag: "br",
                    },
                    {
                        tag: "a",
                        attrs: {
                            href: "/photo",
                        },
                        text: "Photo Page",
                    },
                    {
                        tag: "br",
                    },
                    {
                        tag: "a",
                        attrs: {
                            href: "/video",
                        },
                        text: "Video Page",
                    },
                    {
                        tag: "br",
                    },
                    {
                        tag: "a",
                        attrs: {
                            href: "/parameter?hello=world",
                        },
                        text: "Parameter Page",
                    },
                    {
                        tag: "br",
                    },
                    {
                        tag: "a",
                        attrs: {
                            href: "/state",
                        },
                        text: "State Page",
                    },
                    {
                        tag: "br",
                    },
                    {
                        tag: "a",
                        attrs: {
                            href: "/dom",
                        },
                        text: "DOM test Page",
                    },
                    {
                        tag: "br",
                    },
                    {
                        tag: "a",
                        attrs: {
                            href: "/form",
                        },
                        text: "Form test Page",
                    }
                ]
            },
        ]
    };
}