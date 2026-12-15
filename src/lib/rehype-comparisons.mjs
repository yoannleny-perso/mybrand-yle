// Echo each translated heading in the stacked layout, including without JS.
function label(node) {
  return node.value ?? node.children?.map(label).join('') ?? '';
}

export default function rehypeComparisons() {
  return (tree) => {
    for (const [index, table] of tree.children.entries()) {
      if (table.tagName !== 'table') continue;
      const head = table.children.find(child => child.tagName === 'thead');
      const body = table.children.find(child => child.tagName === 'tbody');
      const header = head?.children.find(child => child.tagName === 'tr');
      if (!header || !body) continue;
      const columns = header.children.filter(cell => cell.tagName === 'th');
      const names = columns.map(label);
      const heading = tree.children.slice(0, index).findLast(child => ['h2', 'h3'].includes(child.tagName));
      if (heading) {
        if (heading.properties.id) table.properties.ariaLabelledBy = heading.properties.id;
        else table.properties.ariaLabel = label(heading);
      }

      // Keep explicit table relationships when the narrow layout uses CSS grid.
      Object.assign(table.properties, { role: 'table', 'data-columns': names.length });
      head.properties.role = body.properties.role = 'rowgroup';
      header.properties.role = 'row';
      for (const cell of columns) Object.assign(cell.properties, { scope: 'col', role: 'columnheader' });
      for (const row of body.children.filter(child => child.tagName === 'tr')) {
        row.properties.role = 'row';
        row.children.filter(cell => cell.tagName === 'td').forEach((cell, column) => {
          if (column === 0) {
            cell.tagName = 'th';
            Object.assign(cell.properties, { scope: 'row', role: 'rowheader' });
          } else {
            cell.properties.role = 'cell';
          }
          cell.children.unshift({
            type: 'element', tagName: 'span',
            properties: { className: ['column-label'], ariaHidden: 'true' },
            children: [{ type: 'text', value: names[column] }],
          });
        });
      }
      tree.children[index] = {
        type: 'element', tagName: 'div',
        properties: { className: ['comparison'] }, children: [table],
      };
    }
  };
}
