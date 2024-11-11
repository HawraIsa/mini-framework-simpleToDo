# page.mjs details

there are a few extra details about the page.mjs that you can use
the first one is that you can set the title for the page

## Title
to add a title simply add
```javascript
export let title = "Page Title";
```
and when the user navigates to the page the url will be changed to match this variable value

## Url parameters

if you want to access the url parameters then there is no need to manually parse the parameters on your own. instead use the built in feature. simply add a parameter to the page function
```javascript
export function page(urlParams)
```

and you will receive an object that contains the url parameter.

for example if the url contained ?id=12&search=Hello then urlParams will equal the following
```javascript
{ id: 12, search: "Hello"}
```