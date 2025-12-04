class HtmlElement {
    constructor(tagName, selfClosing, textContent) {
        this.tagName = tagName;
        this.selfClosing = selfClosing;
        this.textContent = textContent;
        this.attributes = [];
        this.styles = [];
        this.children = [];
    }

    setAttribute(name, value) {
        this.attributes.push({ name, value });
    }

    setStyle(name, value) {
        this.styles.push({ name, value });
    }

    appendChild(element) {
        this.children.push(element);
    }

    prependChild(element) {
        this.children.unshift(element);
    }

    getHtml() {
        let attrs = "";

        if (this.styles.length > 0) {
            let styleString = this.styles.map(s => `${s.name}: ${s.value};`).join(" ");
            attrs += ` style="${styleString}"`;
        }

        this.attributes.forEach(a => {
            attrs += ` ${a.name}="${a.value}"`;
        });

        if (this.selfClosing) {
            return `<${this.tagName}${attrs}>`;
        }

        let childrenHtml = this.children.map(c => c.getHtml()).join("");

        return `<${this.tagName}${attrs}>${this.textContent}${childrenHtml}</${this.tagName}>`;
    }
}


let html = new HtmlElement("div", false, "");
html.setStyle("display", "flex");
html.setAttribute("id", "wrapper");

function createBlock() {
    let block = new HtmlElement("div", false, "");
    block.setStyle("width", "300px");
    block.setStyle("margin", "10px");

    let h3 = new HtmlElement("h3", false, "What is Lorem Ipsum?");
    block.appendChild(h3);

    let img = new HtmlElement("img", true, "");
    img.setStyle("width", "100%");
    img.setAttribute("src", "lipsum.jpg");
    img.setAttribute("alt", "Lorem Ipsum");
    block.appendChild(img);

    let p = new HtmlElement("p", false, "");
    p.setStyle("text-align", "justify");
    p.textContent = `"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."`;

    let a = new HtmlElement("a", false, "More...");
    a.setAttribute("href", "https://www.lipsum.com/");
    a.setAttribute("target", "_blank");

    p.appendChild(a);
    block.appendChild(p);

    return block;
}

html.appendChild(createBlock());
html.appendChild(createBlock());

document.write(html.getHtml());
