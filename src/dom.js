export function parseDom(elementObject) {
    const elm = document.createElement(elementObject["tag"]);
    if (elementObject["attrs"]) {
        Object.keys(elementObject["attrs"]).forEach(key => {
            if (key == "class") {
                elm.classList.add(...elementObject["attrs"]["class"].split(" "));
            } else {
                elm[key] = elementObject["attrs"][key];
            }
        });
    }
    if (elementObject["text"]) {
        elm.textContent = elementObject["text"];
    }
    if (elementObject["children"]) {
        elm.append(...elementObject["children"].map((child) => parseDom(child)));
    }
    if (elementObject["bind"]) {
        try {
            elementObject["bind"](elm);
        } catch (error) {
            console.error(error);
        }
    }
    return elm;
}