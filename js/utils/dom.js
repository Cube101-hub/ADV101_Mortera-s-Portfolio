export function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);

  Object.entries(props).forEach(([key, value]) => {
    if (value === undefined || value === null || value === false) return;
    if (key === "className") {
      node.className = value;
    } else if (key === "dataset") {
      Object.assign(node.dataset, value);
    } else if (key.startsWith("on") && typeof value === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (key in node && !key.startsWith("aria-") && key !== "role") {
      node[key] = value;
    } else {
      node.setAttribute(key, value === true ? "" : String(value));
    }
  });

  const childNodes = Array.isArray(children) ? children.flat(Infinity) : [children];
  childNodes.forEach((child) => {
    if (child === undefined || child === null || child === false) return;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  });
  return node;
}

export function link(label, href, className = "", external = false) {
  return el(
    "a",
    {
      className,
      href,
      target: external ? "_blank" : undefined,
      rel: external ? "noopener noreferrer" : undefined,
    },
    label,
  );
}

export function sectionHeader(index, title) {
  return el("div", { className: "section-header" }, [
    el("span", { className: "section-index", "aria-hidden": "true" }, index),
    el("h2", { className: "section-title" }, title),
  ]);
}
