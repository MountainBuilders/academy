// backgrounds.js = the built-in backgrounds and the code that paints them behind the page.
// Only the space around the panels changes. Text always sits on a solid panel,
// so the site stays easy to read with any background.
window.MB = window.MB || {};

(() => {
  const { el } = MB;

  const drawing = (width, height, inside) => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${inside}</svg>`;

  // Each pattern is drawn in "ink": black on light colors, white on dark ones.
  // tile = the size of one repeating piece. Patterns without a tile fill the whole screen.
  // thick = how thick the lines are. Small previews need thicker lines to be seen at all.
  MB.patterns = [
    { id: "mountain", name: "Mountain" }, // the moving one, drawn by js/components/mountain.js
    { id: "plain", name: "Plain color" },
    { id: "contours", name: "Contours", draw: (ink, thick) => drawing(MB.terrain.wide.width, MB.terrain.wide.height,
      `<g fill="none" stroke="${ink}"><path d="${MB.terrain.wide.thin}" stroke-opacity=".6" stroke-width="${1.2 * thick}"/><path d="${MB.terrain.wide.thick}" stroke-width="${2 * thick}"/></g>`) },
    { id: "ridges", name: "Ridges", low: true, draw: (ink) => drawing(1600, 700,
      `<g fill="${ink}"><path fill-opacity=".22" d="M0 420L170 250L290 340L470 130L640 330L780 230L960 400L1130 180L1290 330L1430 240L1600 380V700H0Z"/>` +
      `<path fill-opacity=".4" d="M0 540L140 430L330 560L520 370L700 530L890 410L1070 560L1250 390L1420 530L1600 450V700H0Z"/>` +
      `<path fill-opacity=".75" d="M0 640L210 550L400 650L610 530L830 650L1030 560L1240 660L1440 560L1600 630V700H0Z"/></g>`) },
    { id: "grid", name: "Drawing grid", tile: 100, draw: (ink) => drawing(100, 100,
      `<g fill="none" stroke="${ink}"><path stroke-opacity=".4" d="M20 0V100M40 0V100M60 0V100M80 0V100M0 20H100M0 40H100M0 60H100M0 80H100"/><path d="M0 0V100M0 0H100"/></g>`) },
    { id: "dots", name: "Dots", tile: 24, draw: (ink) => drawing(24, 24, `<circle cx="12" cy="12" r="1.6" fill="${ink}"/>`) },
    { id: "peaks", name: "Peaks", tile: 56, draw: (ink) => drawing(56, 56,
      `<g fill="none" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round"><path d="M6 24L16 9L22 18L26 13L33 24Z"/><path d="M32 52L42 37L48 46L52 41L59 52M-24 52L-14 37L-8 46L-4 41L3 52"/></g>`) }
  ];

  // Colors to choose with one click. Any other color can be mixed in the editor.
  MB.backgroundColors = [
    ["#ffffff", "White"], ["#f1f1f2", "Light grey"], ["#cfd0d4", "Silver"], ["#2c2c30", "Charcoal"], ["#0a0a0a", "Black"],
    ["#1b7fa6", "Ocean"], ["#dfeef5", "Sky"], ["#f2ecdf", "Sand"], ["#e2ebe0", "Sage"]
  ];

  // What everybody sees until they choose something else
  const normal = { color: MB.config.backgroundChoices[MB.config.background] || "#ffffff", source: "mountain", strength: 30, size: 100, fit: "cover", place: "center", fade: 20 };

  // Checks settings before use. They may come from a backup file, so nothing is trusted.
  const between = (value, low, high, otherwise) => (Number.isFinite(value) ? Math.min(high, Math.max(low, value)) : otherwise);
  const tidy = (chosen) => {
    const given = chosen || {};
    return {
      color: /^#[0-9a-f]{6}$/i.test(given.color) ? given.color : normal.color,
      source: given.source === "photo" || MB.patterns.some((pattern) => pattern.id === given.source) ? given.source : normal.source,
      strength: between(given.strength, 5, 100, normal.strength),
      size: between(given.size, 50, 200, normal.size),
      fit: ["cover", "contain", "tile"].includes(given.fit) ? given.fit : normal.fit,
      place: ["top", "center", "bottom"].includes(given.place) ? given.place : normal.place,
      fade: between(given.fade, 0, 90, normal.fade)
    };
  };

  const isDark = (color) => {
    const [r, g, b] = [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
    return r * 0.299 + g * 0.587 + b * 0.114 < 128; // the eye sees green as brighter than blue
  };

  // Paints a background onto any element: the real page, or the small preview in the editor.
  // shrink makes patterns smaller, so the preview looks like a small copy of the page.
  const paint = (layer, chosen, photo, shrink = 1) => {
    const settings = tidy(chosen);
    layer.style.backgroundColor = settings.color;
    if (settings.source === "mountain") return MB.fill(layer, MB.mountain.draw(settings.color));
    const picture = el("div", { class: "background-picture" });
    const pattern = MB.patterns.find((one) => one.id === settings.source);
    if (settings.source === "photo" && photo) {
      Object.assign(picture.style, {
        backgroundImage: `url(${JSON.stringify(photo)})`,
        backgroundSize: settings.fit === "tile" ? `${(320 * settings.size * shrink) / 100}px` : settings.fit,
        backgroundRepeat: settings.fit === "tile" ? "repeat" : "no-repeat",
        backgroundPosition: `center ${settings.place}`
      });
      // "Fade" lays the background color over the photo to make it calmer
      return MB.fill(layer, picture, el("div", { class: "background-picture", style: `background-color:${settings.color};opacity:${settings.fade / 100}` }));
    }
    if (pattern?.draw) {
      const svg = pattern.draw(isDark(settings.color) ? "#ffffff" : "#000000", shrink < 1 ? 3 : 1);
      Object.assign(picture.style, {
        backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, "%27")}")`,
        backgroundSize: pattern.tile ? `${(pattern.tile * settings.size * shrink) / 100}px` : pattern.low ? `${settings.size}% auto` : "cover",
        backgroundRepeat: pattern.tile ? "repeat" : pattern.low ? "repeat-x" : "no-repeat",
        backgroundPosition: pattern.low ? "center bottom" : "center",
        opacity: settings.strength / 100
      });
      return MB.fill(layer, picture);
    }
    return MB.fill(layer);
  };

  // Makes a photo smaller before saving it. Browser storage is small (about 5 MB),
  // and phone photos are often bigger than that on their own.
  const preparePhoto = async (file) => {
    if (!file.type.startsWith("image/")) throw new Error("Choose a picture file, such as a JPG or PNG.");
    const address = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = address;
      await image.decode().catch(() => { throw new Error("This picture can't be opened. Try saving it as a JPG first."); });
      const scale = Math.min(1, 1920 / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = el("canvas", { width: Math.max(1, Math.round(image.naturalWidth * scale)), height: Math.max(1, Math.round(image.naturalHeight * scale)) });
      const brush = canvas.getContext("2d");
      brush.fillStyle = "#ffffff"; // see-through parts become white
      brush.fillRect(0, 0, canvas.width, canvas.height);
      brush.drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/jpeg", 0.8);
    } finally {
      URL.revokeObjectURL(address);
    }
  };

  MB.backgrounds = {
    normal, tidy, paint, preparePhoto,
    // Shows the saved background on the real page
    show() {
      const layer = document.getElementById("background");
      paint(layer, MB.store.data.background, MB.store.photo);
      const mountain = layer.querySelector(".mountain");
      MB.mountain.follow(mountain); // moves it while the page scrolls
      // With the mountain, pages leave open places to see it. The rules are in css/scene.css.
      document.body.dataset.scene = mountain ? "mountain" : "still";
    }
  };
})();
