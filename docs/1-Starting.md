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
    return `Hello, World!`;
}
```

you will need to a page function with export to draw the ui for the page

adding one to the 'app' folder it will become your index page, if you want to add to a different path then simply create a folder with a 'page.mjs' inside

so a 'page.mjs' inside the main app folder will be used when accessing http://localhost
and if you used http://localhost/admin will look for app/admin/page.mjs
