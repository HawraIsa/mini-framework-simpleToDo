import { parseDom } from "./dom.js";
import { state } from "./state.mjs";

// Create a new <div> element and assign it to the variable `lemonApp`,
let lemonApp = document.createElement("div");

// Set a default title for the application
let _title = "LemonJS app";

// *** let script = document.createElement("script"); ***

/// Runs after the DOM is fully loaded, which triggers when the HTML document is fully loaded and parsed
document.addEventListener("DOMContentLoaded", function (event) { // this loads some stuff when the DOM is ready
    // *** document.head.appendChild(script); ***
    linkUpgrade();
    // Adds `lemonApp` <div> to the page
    document.body.appendChild(lemonApp);
    if (document.title) { // Set title if document has one
        _title = document.title;
    } // Load the initial page based on URL
    changePage(window.location.pathname, window.location.hash, window.location.search);
});

// Handle back/forward navigation
window.addEventListener("popstate", (e) => {
    e.preventDefault();
    // *** console.log(e); ***
    changePage(window.location.pathname, window.location.hash, window.location.search);
});


// this func Updates all <a> links to support dynamic navigation(change the normal links to special links)
function linkUpgrade() {
    const links = document.getElementsByTagName("a"); // select all <a> elements on the page
    for (let i = 0; i < links.length; i++) { // loop through each link
        if (!links.item(i).href.startsWith(window.location.href.split("#")[0] + "#")) {
            links.item(i).addEventListener("click", linkClicked); // handle navigation without refreshing the page
        }
    }
}
// Handles clicks on upgraded links
function linkClicked(e) {
    // Prevent page refresh
    e.preventDefault();
    // Adds to history without reload
    history.pushState({}, "", e.target.href);
    // loads new page
    let hrefUri = URL.parse(e.target.href);
    pageState.value = location;
    changePage(hrefUri.pathname, hrefUri.hash, hrefUri.search);
}

function changePage(url, hash, param) { // loads the new page content
    // Construct the path to the page module, appending "page.mjs" to the URL for importing page content
    // and Ensures there is a trailing slash before "page.mjs" if not already present
    let parameters = {};
    try {
        if (param) {
            parameters = (param.startsWith("?") ? param.substring(1) : param).split("&").reduce((obj, curr) => {
                const current = curr.split("=");
                // console.log(current);
                obj[current[0]] = current[1];
                return obj;
            }, {});
        }
    } catch (error) {
        console.error(error);
    }
    // console.log(parameters);
    let finalURL = url + (url.endsWith("/") ? "" : "/") + "page.mjs";

    // error handling, loading "/404.mjs" if the URL is "/404"
    if (url == "/404") {
        finalURL = "/404.mjs";
    }
    // Load content into `lemonApp`
    import(finalURL).then(page => {
        lemonApp.innerHTML = "";
        lemonApp.append(parseDom(page.page(parameters)));
        if (page.title) {
            document.title = page.title;
        } else {
            document.title = _title;
        }
        linkUpgrade(); // Re-applies link upgrade on new content
    }).catch((error) => {
        console.error(error); // Redirects to 404 if page fails to load
        changePage("/404");
    })
    pageState.value = location;
}

console.log("LemonJS Loaded"); // confirm that it is loaded

export const sharedState = state({});

export const pageState = state(location);
window.addEventListener('navigation', () => {
    pageState.value = location;
});
