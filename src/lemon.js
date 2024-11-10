let lemonApp = document.createElement("div");
let title = "LemonJS app";
// let script = document.createElement("script");
document.addEventListener("DOMContentLoaded", function (event) { // this loads some stuff when the DOM is ready
    // document.head.appendChild(script);
    document.body.appendChild(lemonApp);
    if (document.title) {
        title = document.title;
    }
    changePage(window.location.pathname);

});
window.addEventListener("popstate", (e) => { // when the user navigates the history back or forward
    // console.log(e);
    changePage(window.location.pathname);
});
console.log("LemonJS Loaded");

function linkUpgrade() { // change the normal links to special links
    const links = document.getElementsByTagName("a");
    for (let i = 0; i < links.length; i++) {
        // console.log(links.item(0));
        links.item(i).addEventListener("click", linkClicked);
    }
}

function linkClicked(e) { // when the user clicks the upgraded links
    // console.log(e);
    e.preventDefault();
    history.pushState({}, "", e.target.href); // pushes the new page to the history without refreshing the page
    changePage(e.target.href);
}

function changePage(url) { // loads the new page content
    // console.log(url);
    let finalURL = url + (url.endsWith("/") ? "" : "/") + "page.mjs";
    if (url == "/404") {
        finalURL = "/404.mjs";
    }
    import(finalURL).then(page => {
        lemonApp.innerHTML = page.page();
        if (page.title) {
            document.title = page.title;
        } else {
            document.title = title;
        }
        linkUpgrade();
    }).catch((error) => {
        console.error(error);
        changePage("/404");
    })
}
