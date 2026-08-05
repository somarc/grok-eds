/**
 * axiom — numbered principle strip
 * Authoring rows: [number or label] | [title + body]
 * Single-cell rows also accepted (title + body only).
 */
export default function decorate(block) {
  const list = document.createElement('ol');
  list.className = 'axiom-list';

  [...block.children].forEach((row, index) => {
    const cells = [...row.children];
    const item = document.createElement('li');
    item.className = 'axiom-item';

    let labelText = String(index + 1).padStart(2, '0');
    let bodyCell = cells[0];

    if (cells.length >= 2) {
      const [labelCell, contentCell] = cells;
      labelText = labelCell.textContent.trim() || labelText;
      bodyCell = contentCell;
    }

    const label = document.createElement('span');
    label.className = 'axiom-label';
    label.textContent = labelText;
    label.setAttribute('aria-hidden', 'true');

    const body = document.createElement('div');
    body.className = 'axiom-body';
    if (bodyCell) {
      while (bodyCell.firstChild) body.append(bodyCell.firstChild);
    }

    item.append(label, body);
    list.append(item);
  });

  block.replaceChildren(list);
}
