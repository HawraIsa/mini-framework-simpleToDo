export function parseDom(domObject) {
    return createElement(domObject);
}

function createElement(elementObject) {
    const elm = document.createElement(elementObject["tag"]);
    if (elementObject["attrs"]) {
        Object.keys(elementObject["attrs"]).forEach(key => {
            if (key == "class") {
                elementObject["attrs"]["class"].split(" ").forEach((className) => {
                    elm.classList.add((className));
                });
            } else {
                elm[key] = elementObject["attrs"][key];
            }
        });
    }
    if (elementObject["text"]) {
        elm.textContent = elementObject["text"];
    }
    if (elementObject["children"]) {
        elm.append(...elementObject["children"].map((child) => createElement(child)));
    }
    return elm;
}