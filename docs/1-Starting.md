# LemonJS

how to start
the first step is to create the app folder with layout.html

```html
<!DOCTYPE html>
<html>

<head>
    <script type="module" src="../src/lemon.js"></script>
    <script src="../src/state.js"></script>
    <link rel="stylesheet" href="style.css">
    <title>Page Title</title>
</head>

<body>
</body>

</html>
```

as you can see you need to add the two script files lemon.js and state.js that are needed for the framework

you can also add any css files that you want just as you would normally
this file is shared across all the pages in you webapp so if you want shared elements you should add them to this file

to add a page to the web app you will need to add a 'page.mjs' file. 

```javascript
export function page() {
    return {
        tag: "p",
        text: `Hello, World!`,
    };
}
```

you will need to a page function with export to draw the ui for the page

adding one to the 'app' folder it will become your index page, if you want to add to a different path then simply create a folder with a 'page.mjs' inside

so a 'page.mjs' inside the main app folder will be used when accessing http://localhost
and if you used http://localhost/admin will look for app/admin/page.mjs

## DOM

this framework uses js object to create the dom elements it looks like this

```javascript
export function page() {
    return {
        tag: "p",
        text: `Hello, World!`,
        attrs: {
            class: "greeting",
            onclick: () => {
                console.log("hello world");
            }
        }
    };
}
```

first property is the tag which is the type of html tag. then you have the text property which maps to the textContent property from normal js code
finally we have the "attrs" property this takes an object which allows you to set any property in the dom element. it shares the same names as in html code

### nested DOM

there is one last property that you can use. which is the children property this allows you to nest DOM elements

```javascript
export function page() {
    return {
        tag: "p",
        text: `Hello, World!`,
        attrs: {
            class: "greeting",
            onclick: () => {
                console.log("hello world");
            }
        }
        children: [
            {
                tag: "ol",
                children: [
                    {
                        tag: "li",
                        text: "hello",
                    },
                    {
                        tag: "li",
                        text: "world",
                    },
                ]
            }
        ]
    };
}
```