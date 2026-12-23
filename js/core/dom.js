// dom.js = small helpers that every other file uses.
window.MB = window.MB || {};

(() => {
  // These must be set on the element itself instead of being written into the HTML
  const setDirectly = new Set(["value", "checked", "disabled", "srcdoc"]);

  // Makes one piece of the page.
  //   el("p", { class: "note" }, "Hello")   makes   <p class="note">Hello</p>
  // A setting that starts with "on" reacts to an event: { onclick: () => ... }
  // Text always goes in as plain text, so nothing a student types can run as code here.
  MB.el = (tag, settings, ...children) => {
    const node = document.createElement(tag);
    const last = [];
    for (const [name, value] of Object.entries(settings || {})) {
      if (value === null || value === undefined || value === false) continue; // switched off
      if (name.startsWith("on")) node.addEventListener(name.slice(2), value);
      else if (setDirectly.has(name)) last.push([name, value]);
      else node.setAttribute(name, value === true ? "" : value);
    }
    MB.add(node, ...children);
    for (const [name, value] of last) node[name] = value; // a <select> needs its options first
    return node;
  };

  // Puts things inside a node. Lists are unpacked and empty values are ignored,
  // so you can write:  add(box, title, isOpen && details)
  MB.add = (node, ...children) => {
    node.append(...children.flat(Infinity).filter((child) => child !== null && child !== undefined && child !== false));
    return node;
  };

  // Empties a node, then puts new things inside
  MB.fill = (node, ...children) => {
    node.replaceChildren();
    return MB.add(node, ...children);
  };

  // A short code that is different every time, used to name projects and chats
  MB.newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  // plural(1, "lesson") = "1 lesson"     plural(3, "lesson") = "3 lessons"
  MB.plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

  // duration(95) = "1 h 35 min"
  MB.duration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const rest = Math.round(minutes % 60);
    return [hours && `${hours} h`, rest && `${rest} min`].filter(Boolean).join(" ") || "0 min";
  };

  // Turns a saved time into words such as "5 minutes ago"
  MB.timeAgo = (time) => {
    const minutes = Math.round((Date.now() - time) / 60000);
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${MB.plural(minutes, "minute")} ago`;
    if (minutes < 60 * 24) return `${MB.plural(Math.round(minutes / 60), "hour")} ago`;
    if (minutes < 60 * 24 * 7) return `${MB.plural(Math.round(minutes / 1440), "day")} ago`;
    return new Date(time).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  };

  // Copies text. The second way is a backup for browsers that block the first.
  MB.copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const box = MB.el("textarea", { value: text, style: "position:fixed;opacity:0" });
      document.body.append(box);
      box.select();
      const worked = document.execCommand("copy");
      box.remove();
      return worked;
    }
  };

  // Saves something to the person's Downloads folder
  MB.download = (fileName, blob) => {
    const address = URL.createObjectURL(blob);
    MB.el("a", { href: address, download: fileName }).click();
    setTimeout(() => URL.revokeObjectURL(address), 1000);
  };
})();
