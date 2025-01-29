[x] Documentation with top level overview:
- [ ] Dom management
- [ ] routing system
- [x] state management
- [x] event handling

[ ] Abstracting the DOM: Hasan
You will have to implement a way to handle the DOM. The DOM can be seen as a big object
- [x] connect with state management
- [x] use syntax like json to create element
```json
{
  "tag": "html",
  "attrs": {},
  "children": [
    {
      "tag": "div",
      "attrs": {
        "class": "nameSubm"
      },
      "children": [
        {
          "tag": "input",
          "attrs": {
            "type": "text",
            "placeholder": "Insert Name"
          }
        },
        {
          "tag": "input",
          "attrs": {
            "type": "submit",
            "placeholder": "Submit"
          }
        }
      ]
    }
  ]
}
```


[ ] Routing System:
Routing in this case refers to the synchronization of the state of the app with the URL. In other words you will have to develop a simple way to change the URL through actions of the user that will also change the state (explained in the next topic).
- [x] load js page function
- [x] add parameter support
- [x] page title property
- [ ] stop page function when switching away (if there is a loop or socket)

[x] State Management: Hasan
The state of an app can be seen as the outcome of all the actions that the user has taken since the page loaded. In other words, if a user clicks on a button to execute an action, the state should then change.
What you will need to do is to implement a way to handle this state. Remember that multiple pages may need to interact with the same state, so you need to find a way to let the state be reachable at every time.
- [x] auto redraw ui when data changes
- [x] derived state
- [x] use effect
- [x] share state between pages
- [x] offer url and path as builtin state

[ ] Event Handling: Hawra
You will also have to implement a way to handle the events triggered by the user, like: scrolling, clicking, certain keybindings, etc.... Note that this new way of handling events must be different from the `addEventListener()` method that already exists.
- [ ] scrolling
- [ ] clicking
- [ ] keybindings
- [ ] bind element value with element
- [ ] connect state with events

[x] support websocket


[x] To Do app :
    [x] UI
    [x] functionality :
        [x] add to do item
        [ ] edit a todo item
        [x] delete a todo item
        [x] cannot add a 1 character item like (1) or just letter (A)
        [x] item completed
        [x] mark all items as completed
        [x] items filter (All/Active/completed)
        [x] clear completed 
        [x] items countdown (1 item left!)
        [x] double-click on an item to edit it
        [x] hit key (Enter) to add an item to the list


Does the documentation contain an explanation on how the framework works?

Does the documentation contain an explanation and code examples on how to create an element, add attributes to an element, create an event and nest elements?

When clicking on the **Active** and **Completed** buttons, does the URL change?