// Group each level-two Markdown heading with its content for the case-study layout.
export function sectionBands() {
  return tree => {
    const groups = [];
    let body;
    for (const node of tree.children) {
      if (node.type === "element" && node.tagName === "h2") {
        body = { type: "element", tagName: "div", properties: { className: ["study-copy"] }, children: [] };
        groups.push({
          type: "element", tagName: "section", properties: { className: ["study-section", "paper"] },
          children: [{
            type: "element", tagName: "div", properties: { className: ["wrap", "study-row"] },
            children: [node, body],
          }],
        });
      } else if (body) {
        body.children.push(node);
      } else {
        groups.push(node);
      }
    }
    tree.children = groups;
  };
}
