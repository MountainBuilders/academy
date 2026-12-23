// mountain.js = the mountain behind the pages.
// At the top of a page you stand at the summit, above the clouds. While you scroll down, the
// mountain rises, the clouds pass by, and the forest and the base camp come up from below.
// The drawings are in js/content/mountain-art.js. This file gives them colors and moves them.
window.MB = window.MB || {};

(() => {
  const NAVY = "#0b2a40", WHITE = "#ffffff", GOLD = "#d8b25a";

  // ---------- COLORS ----------
  // mix("#000000", "#ffffff", 0.25) goes a quarter of the way from the first color to the second.
  // Everything is mixed from the background color, so the mountain always matches it.
  const mix = (from, to, amount) => `#${[1, 3, 5].map((at) => {
    const [a, b] = [from, to].map((color) => parseInt(color.slice(at, at + 2), 16));
    return Math.round(a + (b - a) * amount).toString(16).padStart(2, "0");
  }).join("")}`;

  // ---------- THE LAYERS, FROM THE BACK TO THE FRONT ----------
  // from, to = where the upper edge of a layer is at the top and at the bottom of the page.
  //            0 is the upper edge of the screen and 1 is the lower edge.
  // Things that are close move a lot, things far away move a little. That makes it look deep.
  // grow = the size at the top of the page. At the bottom, every layer has its full size.
  // phone = other places for from and to on phones, where less of the mountain is free to see.
  const layers = [
    { name: "far", from: 0.61, to: 0.36 },
    { name: "cloud-0", from: 0.68, to: -0.8 },
    { name: "peak", from: 0.24, to: -0.01, grow: 0.76, phone: { from: 0.11, to: 0.04 } },
    { name: "cloud-1", from: 0.72, to: -0.75 },
    { name: "hills", from: 1.05, to: 0.37 },
    { name: "cloud-2", from: 0.77, to: -1.1 },
    { name: "forest", from: 1.4, to: 0.49 },
    { name: "camp", from: 1.75, to: 0.4 }
  ];
  const UNITS = 1180; // this many steps of a drawing are as high as the screen

  // ---------- DRAWING ----------
  let count = 0; // colors and cut-outs inside a drawing need a name nobody else uses

  const pictures = (sky, id) => {
    const art = MB.mountainArt;
    const paths = (shapes, colors) => shapes.map((shape, i) => `<path d="${shape}" fill="${colors[i]}"/>`).join("");
    const haze = mix(sky, WHITE, 0.3);

    // Rock and snow share the same light and shadow shapes. The cut-out "snow" decides which one you see.
    const rocky = ({ width, height, shape, snow, tones }, name, rockColors, snowColors, mist) => {
      const all = `M0 0H${width}V${height}H0Z`;
      return [width, height, `<defs>
        <clipPath id="${id}-${name}"><path d="${shape}"/></clipPath><clipPath id="${id}-${name}-snow"><path d="${snow}"/></clipPath>
        <linearGradient id="${id}-${name}-mist" x2="0" y2="1"><stop offset=".42" stop-color="${haze}" stop-opacity="0"/><stop offset="1" stop-color="${haze}" stop-opacity="${mist}"/></linearGradient></defs>
        <g clip-path="url(#${id}-${name})">${paths([all, ...tones], rockColors)}
        <g clip-path="url(#${id}-${name}-snow)">${paths([all, ...tones], snowColors)}</g><path d="${all}" fill="url(#${id}-${name}-mist)"/></g>
        <path d="M0 ${height - 2}H${width}v900H0Z" fill="${haze}"/>`]; // below the picture, the haze simply goes on
    };

    const cloud = (i, color) => [art.clouds.width, art.clouds.height, `<defs><linearGradient id="${id}-cloud-${i}" gradientUnits="userSpaceOnUse" x2="0" y1="${40 + 100 * i}" y2="${560 + 60 * i}">
      <stop offset="0" stop-color="${color}"/><stop offset=".3" stop-color="${color}" stop-opacity=".9"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
      <path d="${art.clouds.shapes[i]}" fill="url(#${id}-cloud-${i})"/>`];

    // Two tents and a flag. Gold is only a small accent, like on the rest of the site.
    const tent = (place) => `<g transform="${place}"><path d="M0-168 188-150 268 8H96Z" fill="${mix(WHITE, sky, 0.42)}"/><path d="M0-168 96 8H-104Z" fill="${mix(WHITE, sky, 0.06)}"/><path d="M0-108 36 8H-32Z" fill="${GOLD}"/></g>`;
    const { ground, shape } = art.camp, middle = art.camp.width / 2;
    const campDrawing = `<path d="${shape}" fill="${mix(sky, NAVY, 0.93)}"/>${tent(`translate(${middle - 190} ${ground})`)}${tent(`translate(${middle + 370} ${ground + 4}) scale(-.7 .7)`)}
      <path d="M${middle + 118} ${ground + 8}v-262h7v262z" fill="${WHITE}"/><path d="M${middle + 125} ${ground - 254}l92 27-92 27z" fill="${GOLD}"/>`;

    return {
      far: rocky(art.far, "far", [mix(sky, NAVY, 0.1), mix(sky, WHITE, 0.16), mix(sky, WHITE, 0.3)], [mix(sky, WHITE, 0.4), mix(sky, WHITE, 0.55), mix(sky, WHITE, 0.72)], 1),
      peak: rocky(art.peak, "peak",
        [mix(sky, NAVY, 0.74), mix(sky, NAVY, 0.46), mix(sky, NAVY, 0.16), mix(sky, WHITE, 0.2), mix(sky, WHITE, 0.42)],
        [mix(mix(WHITE, sky, 0.44), NAVY, 0.08), mix(WHITE, sky, 0.26), mix(WHITE, sky, 0.14), mix(WHITE, sky, 0.06), WHITE], 0.75),
      "cloud-0": cloud(0, mix(WHITE, sky, 0.44)),
      "cloud-1": cloud(1, mix(WHITE, sky, 0.28)),
      "cloud-2": cloud(2, mix(WHITE, sky, 0.13)),
      hills: [art.hills.width, art.hills.height, paths(art.hills.shapes, [mix(sky, NAVY, 0.34), mix(sky, NAVY, 0.5)])],
      forest: [art.forest.width, art.forest.height, paths(art.forest.shapes, [mix(sky, NAVY, 0.65), mix(sky, NAVY, 0.79)])],
      camp: [art.camp.width, art.camp.height, campDrawing]
    };
  };

  // Builds the whole scene in one color. It works in any box: the real page or a small preview.
  const draw = (sky) => {
    const drawn = pictures(sky, `mountain-${++count}`);
    const scene = MB.el("div", { class: "mountain" });
    scene.style.background = `linear-gradient(${mix(sky, NAVY, 0.52)}, ${mix(sky, NAVY, 0.26)} 30%, ${sky} 58%, ${mix(sky, WHITE, 0.34)} 88%)`;
    for (const { name, from, grow = 1 } of layers) {
      const [width, height, inside] = drawn[name];
      const layer = MB.el("div", { class: `mountain-layer mountain-${name}` });
      Object.assign(layer.style, { top: `${from * 100}%`, height: `${(100 * height) / UNITS}%`, aspectRatio: `${width} / ${height}`, transform: `translateX(-50%) scale(${grow})` });
      layer.innerHTML = `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMin slice">${inside}</svg>`;
      scene.append(layer);
    }
    return scene;
  };

  // ---------- MOVING ----------
  // "goal" is how far the page is scrolled: 0 at the top, 1 at the bottom. "now" runs after it and gets
  // a bit closer in every frame. That's why the mountain glides, even when the mouse wheel jumps.
  const SOFTNESS = 170; // bigger = the mountain follows more slowly (in milliseconds)
  // Some people get dizzy from movement and switch it off in their phone or computer. The mountain
  // follows that, until the student chooses something else on the dashboard or in Settings.
  const lessMovement = matchMedia("(prefers-reduced-motion: reduce)");
  const mayMove = () => { const { movement } = MB.store.data.settings; return movement ? movement === "on" : !lessMovement.matches; };
  const isPhone = matchMedia("(max-width: 720px)"); // the same width as in css/scene.css
  let scene = null, now = 0, goal = 0, frame = 0, before = 0;

  const place = () => {
    const high = scene.clientHeight;
    layers.forEach(({ grow = 1, phone, ...wide }, i) => {
      const { from, to } = isPhone.matches && phone ? phone : wide;
      scene.children[i].style.top = `${from * 100}%`;
      scene.children[i].style.transform = `translate3d(-50%, ${((to - from) * now * high).toFixed(2)}px, 0) scale(${(grow + (1 - grow) * now).toFixed(4)})`;
    });
  };

  const glide = (time) => {
    const passed = Math.min(50, time - before); // after a pause, don't jump
    before = time;
    now += (goal - now) * (1 - Math.exp(-passed / SOFTNESS));
    const arrived = Math.abs(goal - now) < 0.0004;
    if (arrived) now = goal;
    place();
    frame = arrived ? 0 : requestAnimationFrame(glide); // stops when nothing moves, which saves battery
  };

  const look = () => {
    if (!scene || !mayMove()) return;
    const rest = document.documentElement.scrollHeight - innerHeight; // how far this page can be scrolled
    // On a short page you only walk a part of the way down, so the mountain never races
    goal = Math.min(1, Math.max(0, scrollY / Math.max(rest, innerHeight * 1.5)));
    if (!frame && goal !== now) { before = performance.now(); frame = requestAnimationFrame(glide); }
  };

  addEventListener("scroll", look, { passive: true });
  addEventListener("resize", () => { if (scene) { place(); look(); } });
  new ResizeObserver(look).observe(document.getElementById("page")); // a page got longer or shorter

  MB.mountain = {
    draw, mayMove,
    // Moves this scene while the page scrolls. Without a scene, nothing moves anymore.
    follow(next) {
      cancelAnimationFrame(frame);
      frame = 0;
      scene = next || null;
      if (!scene) return;
      look();
      cancelAnimationFrame(frame);
      frame = 0;
      now = mayMove() ? goal : 0; // start in the right place at once
      place();
    }
  };
})();
