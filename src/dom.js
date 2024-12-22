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
    if (elementObject["state"]) {
        const id = crypto.randomUUID();
        elm.dataset.stateId = id
        const adjustedFunc = () => {
            let removeState = elementObject;
            elementObject["state"] = undefined;
            document.querySelectorAll(`[data-state-id="${id}"`).forEach((found) => {
                console.log(found);
                console.log(found.parentNode);
                found.parentNode.replaceChild(createElement(removeState), found);
            });
        };
        try {
            elementObject["state"].subscribe(adjustedFunc);
        }
        catch (error) {
            console.error(error);
        }
    }
    if (elementObject["text"]) {
        elm.textContent = elementObject["text"];
    }
    if (elementObject["children"]) {
        elm.append(...elementObject["children"].map((child) => createElement(child)));
    }
    return elm;
}