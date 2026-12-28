// markdown.js = turns simple typed text into page elements. Lessons and chat messages use it.
//   **bold**   *italic*   `code`   [a link](https://example.com)
//   - a list            1. a numbered list         ### a small heading
//   ```python  a block of code  ```                | a | table |                 > a quote
//   ```circuit, ```breadboard and ```chart are drawn as pictures, see js/services/circuit-solver.js, js/components/breadboard.js and js/components/charts.js
// It builds elements one by one and never inserts raw HTML, so a chat message can't
// sneak a script into the page.
window.MB = window.MB || {};

(() => {
  const { el } = MB;

  // ---------- INSIDE ONE LINE ----------
  // (?<!\w) and (?!\w) mean "not touching a letter or number", so 5*3*2 stays as typed
  const pieces = /`([^`]+)`|\*\*([^*]+)\*\*|(?<![\w*])\*([^*\s][^*]*)\*(?![\w*])|\[([^\]]+)\]\(([^)\s]+)\)/g;

  const inline = (line) => {
    const result = [];
    let from = 0;
    for (const found of line.matchAll(pieces)) {
      result.push(line.slice(from, found.index));
      const [all, code, bold, italic, words, address] = found;
      if (code !== undefined) result.push(el("code", null, code));
      else if (bold !== undefined) result.push(el("strong", null, inline(bold)));
      else if (italic !== undefined) result.push(el("em", null, inline(italic)));
      else if (address.startsWith("#/")) result.push(el("a", { href: address }, words));
      else if (/^https?:\/\//.test(address)) result.push(el("a", { href: address, target: "_blank", rel: "noopener" }, words));
      else result.push(all); // not a safe link: show it as plain text
      from = found.index + all.length;
    }
    result.push(line.slice(from));
    return result.filter((part) => part !== "");
  };

  // ---------- WHOLE BLOCKS ----------
  const bullet = /^\s*[-*]\s+/;
  const numbered = /^\s*\d+[.)]\s+/;
  const tableRow = /^\s*\|.*\|\s*$/;
  const quote = /^\s*>\s?/;
  const cells = (row) => row.trim().slice(1, -1).split("|").map((cell) => cell.trim());

  // Pictures that are written as text. If the text can't be drawn, it's shown as text.
  const pictures = {
    circuit: (text) => MB.circuitFigure(text),
    breadboard: (text) => MB.breadboardFigure(text),
    trade: (text) => MB.tradeFigure(text),   // see js/components/trade-drawing.js
    ladder: (text) => MB.ladderFigure(text), // see js/components/ladder-logic.js
    chart: (text) => { const data = JSON.parse(text); return el("figure", { class: "diagram" }, MB.lineChart(data), data.title && el("figcaption", null, data.title)); }
  };
  const drawPicture = (name, text) => {
    try { return pictures[name](text); } catch { return null; }
  };

  // text can be one string or a list of paragraphs
  MB.markdown = (text) => {
    const lines = (Array.isArray(text) ? text.join("\n\n") : String(text)).split("\n");
    const box = el("div", { class: "prose" });
    let i = 0;

    // Collects lines for as long as they fit the pattern
    const take = (fits) => {
      const taken = [];
      while (i < lines.length && fits(lines[i])) taken.push(lines[i++]);
      return taken;
    };

    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }

      const fence = line.match(/^\s*```\s*([\w+-]*)/);
      if (fence) {
        i++;
        const body = take((l) => !/^\s*```/.test(l));
        i++; // skip the closing ```
        const text = body.join("\n");
        box.append((fence[1] in pictures && drawPicture(fence[1], text)) || MB.codeBlock({ code: text, language: fence[1] }));
      } else if (/^#{1,6}\s/.test(line)) {
        box.append(el("h3", null, inline(line.replace(/^#+\s*/, ""))));
        i++;
      } else if (bullet.test(line)) {
        box.append(el("ul", null, take((l) => bullet.test(l)).map((l) => el("li", null, inline(l.replace(bullet, ""))))));
      } else if (numbered.test(line)) {
        box.append(el("ol", null, take((l) => numbered.test(l)).map((l) => el("li", null, inline(l.replace(numbered, ""))))));
      } else if (quote.test(line)) {
        // Whatever is inside the quote can use all the same marks
        box.append(el("blockquote", null, MB.markdown(take((l) => quote.test(l)).map((l) => l.replace(quote, "")).join("\n"))));
      } else if (tableRow.test(line)) {
        const rows = take((l) => tableRow.test(l)).filter((row) => !/^[\s|:-]+$/.test(row)).map(cells);
        box.append(el("div", { class: "table-scroll" }, el("table", null,
          el("thead", null, el("tr", null, rows[0].map((cell) => el("th", { scope: "col" }, inline(cell))))),
          el("tbody", null, rows.slice(1).map((row) => el("tr", null, row.map((cell) => el("td", null, inline(cell)))))))));
      } else {
        const paragraph = take((l) => l.trim() && !/^\s*```|^#{1,6}\s/.test(l) && !bullet.test(l) && !numbered.test(l) && !tableRow.test(l) && !quote.test(l));
        box.append(el("p", null, paragraph.flatMap((l, n) => (n ? [el("br"), ...inline(l)] : inline(l)))));
      }
    }
    return box;
  };

  // The same small marks for one short line, such as a button hint or a quiz answer
  MB.inline = inline;
})();
