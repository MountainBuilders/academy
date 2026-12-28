// exercise-drawing.js = simple figures that show the start and the end of an exercise.
//   MB.exerciseDrawing("squat", "Bodyweight squat")
//
// A figure is made of directions, so arms and legs always keep the right length.
// Directions are degrees: 0 = to the right, 90 = down, 180 = to the left, 270 = up.
//   at      where the figure is fixed: [the part, x, y]. The part is "foot", "hip" or "shoulder".
//   torso   from the hip to the shoulder.   head = from the shoulder to the head, if it differs
//   legs    [[thigh, lower leg], [the other leg]]      arms   [[upper arm, lower arm], [the other arm]]
//   things  what else is in the picture, for example ["chair"]
window.MB = window.MB || {};

(() => {
  const { draw } = MB;
  const long = { torso: 23, thigh: 16, shin: 16, upper: 11, lower: 11, head: 12 };
  const go = ([x, y], direction, length) => [x + length * Math.cos(direction * Math.PI / 180), y + length * Math.sin(direction * Math.PI / 180)];
  const legs = (a, b) => [a, b || a], down = [90, 90];

  const pictures = {
    sit: [{ at: ["hip", 40, 64], torso: 280, legs: legs([0, 95]), arms: [[60, 0]], things: ["chair"] }, { at: ["foot", 57, 82], torso: 270, legs: legs(down), arms: [down], things: ["chair"] }],
    squat: [{ at: ["foot", 50, 82], torso: 270, legs: legs(down), arms: [down] }, { at: ["foot", 50, 82], torso: 300, legs: legs([20, 122]), arms: [[0, 0]] }],
    goblet: [{ at: ["foot", 50, 82], torso: 270, legs: legs(down), arms: [[70, 315]], things: ["weight"] }, { at: ["foot", 50, 82], torso: 295, legs: legs([20, 122]), arms: [[80, 330]], things: ["weight"] }],
    sidelift: [{ at: ["hip", 48, 77], torso: 180, head: 185, legs: [[0, 0]], arms: [[60, 330]] }, { at: ["hip", 48, 77], torso: 180, head: 185, legs: [[0, 0], [328, 328]], arms: [[60, 330]] }],
    step: [{ at: ["hip", 44, 51], torso: 280, legs: [[92, 92], [15, 85]], arms: [down], things: ["step"] }, { at: ["hip", 62, 39], torso: 270, legs: legs(down), arms: [down], things: ["step"] }],
    split: [{ at: ["hip", 50, 52], torso: 270, legs: [[62, 80], [118, 125]], arms: [down] }, { at: ["hip", 48, 62], torso: 272, legs: [[15, 90], [98, 172]], arms: [down] }],
    rearsplit: [{ at: ["hip", 52, 51], torso: 272, legs: [[75, 92], [120, 190]], arms: [down], things: ["bench"] }, { at: ["hip", 50, 61], torso: 280, legs: [[20, 95], [110, 200]], arms: [down], things: ["bench"] }],
    bridge: [{ at: ["shoulder", 24, 78], torso: 180, head: 180, legs: legs([308, 58]), arms: [[5, 0]] }, { at: ["shoulder", 24, 78], torso: 153, head: 180, legs: legs([340, 82]), arms: [[5, 0]] }],
    onebridge: [{ at: ["shoulder", 24, 78], torso: 180, head: 180, legs: [[308, 58], [308, 0]], arms: [[5, 0]] }, { at: ["shoulder", 24, 78], torso: 153, head: 180, legs: [[340, 82], [330, 330]], arms: [[5, 0]] }],
    hinge: [{ at: ["foot", 50, 82], torso: 270, legs: legs(down), arms: [down] }, { at: ["foot", 50, 82], torso: 338, legs: legs([68, 98]), arms: [down] }],
    hingeweight: [{ at: ["foot", 50, 82], torso: 270, legs: legs(down), arms: [[85, 85]], things: ["weight"] }, { at: ["foot", 50, 82], torso: 335, legs: legs([66, 98]), arms: [[95, 95]], things: ["weight"] }],
    onehinge: [{ at: ["foot", 50, 82], torso: 270, legs: [down, [80, 120]], arms: [down] }, { at: ["foot", 50, 82], torso: 345, legs: [[80, 92], [170, 170]], arms: [down] }],
    wallpush: [{ at: ["foot", 32, 82], torso: 283, legs: legs([103, 103]), arms: [[0, 0]], things: ["wall"] }, { at: ["foot", 32, 82], torso: 295, legs: legs([115, 115]), arms: [[70, 325]], things: ["wall"] }],
    press: [{ at: ["foot", 46, 82], torso: 270, legs: legs(down), arms: [[130, 340]] }, { at: ["foot", 46, 82], torso: 270, legs: legs(down), arms: [[2, 0]] }],
    inclinepush: [{ at: ["foot", 14, 82], torso: 320, legs: legs([140, 140]), arms: [down], things: ["table"] }, { at: ["foot", 14, 82], torso: 332, legs: legs([152, 152]), arms: [[185, 50]], things: ["table"] }],
    pushup: [{ at: ["foot", 14, 80], torso: 338, legs: legs([158, 158]), arms: [down] }, { at: ["foot", 14, 80], torso: 351, legs: legs([171, 171]), arms: [[200, 55]] }],
    floorpress: [{ at: ["hip", 52, 78], torso: 180, head: 180, legs: legs([308, 58]), arms: [[350, 270]], things: ["weight"] }, { at: ["hip", 52, 78], torso: 180, head: 180, legs: legs([308, 58]), arms: [[270, 270]], things: ["weight"] }],
    overhead: [{ at: ["foot", 50, 86], torso: 270, legs: legs(down), arms: [[60, 285]], things: ["weight"] }, { at: ["foot", 50, 86], torso: 270, legs: legs(down), arms: [[280, 272]], things: ["weight"] }],
    sitpull: [{ at: ["hip", 32, 78], torso: 275, legs: legs([0, 0]), arms: [[35, 20]], things: ["band"] }, { at: ["hip", 32, 78], torso: 268, legs: legs([0, 0]), arms: [[135, 15]], things: ["band"] }],
    floorangel: [{ at: ["hip", 48, 78], torso: 0, legs: legs([180, 180]), arms: [[350, 350]] }, { at: ["hip", 48, 78], torso: 358, legs: legs([180, 180]), arms: [[195, 185]] }],
    row: [{ at: ["foot", 44, 82], torso: 335, legs: legs([66, 98]), arms: [down], things: ["weight"] }, { at: ["foot", 44, 82], torso: 335, legs: legs([66, 98]), arms: [[185, 85]], things: ["weight"] }],
    pullup: [{ at: ["hip", 50, 58], torso: 270, legs: legs([90, 130]), arms: [[275, 268]], things: ["bar"] }, { at: ["hip", 50, 46], torso: 270, legs: legs([90, 130]), arms: [[20, 238]], things: ["bar"] }],
    deadbug: [{ at: ["hip", 54, 78], torso: 180, head: 180, legs: legs([270, 0]), arms: [[270, 270]] }, { at: ["hip", 54, 78], torso: 180, head: 180, legs: [[270, 0], [352, 352]], arms: [[270, 270], [200, 190]] }],
    birddog: [{ at: ["hip", 40, 63], torso: 356, legs: legs([90, 180]), arms: [down] }, { at: ["hip", 40, 63], torso: 356, legs: [[90, 180], [180, 180]], arms: [down, [350, 350]] }],
    kneeplank: [{ at: ["hip", 46, 75], torso: 345, legs: legs([163, 205]), arms: [[90, 0]] }],
    plank: [{ at: ["foot", 12, 80], torso: 348, legs: legs([168, 168]), arms: [[90, 0]] }],
    sideplank: [{ at: ["foot", 12, 80], torso: 345, legs: legs([165, 165]), arms: [[88, 10], [270, 270]] }],
    shouldertap: [{ at: ["foot", 14, 80], torso: 338, legs: legs([158, 158]), arms: [down] }, { at: ["foot", 14, 80], torso: 338, legs: legs([158, 158]), arms: [down, [70, 290]] }],
    carry: [{ at: ["hip", 48, 50], torso: 270, legs: [[72, 98], [108, 118]], arms: [down], things: ["weight"] }],
    oneleg: [{ at: ["foot", 50, 82], torso: 270, legs: [down, [35, 125]], arms: [[60, 20]] }],
    jump: [{ at: ["foot", 50, 82], torso: 305, legs: legs([30, 122]), arms: [[130, 130]] }, { at: ["foot", 50, 74], torso: 270, legs: legs([90, 95]), arms: [[285, 285]] }],
    halfkneel: [{ at: ["hip", 48, 64], torso: 272, legs: [[5, 88], [98, 180]], arms: [[70, 20]] }],
    hamstring: [{ at: ["foot", 38, 82], torso: 320, legs: [down, [32, 32]], arms: [[70, 30]], things: ["lowstep"] }],
    cat: [{ at: ["hip", 40, 63], torso: 356, legs: legs([90, 180]), arms: [down], things: ["roundback"] }, { at: ["hip", 40, 63], torso: 356, head: 325, legs: legs([90, 180]), arms: [down], things: ["hollowback"] }],
    figurefour: [{ at: ["hip", 40, 64], torso: 300, legs: [[0, 90], [340, 60]], arms: [[60, 20]], things: ["chair"] }],
    ankle: [{ at: ["hip", 44, 53], torso: 278, legs: [[45, 100], [105, 118]], arms: [[345, 345]], things: ["wall"] }],
    doorway: [{ at: ["foot", 52, 82], torso: 275, legs: [[70, 95], [110, 110]], arms: [[180, 270]], things: ["post"] }],
    march: [{ at: ["foot", 50, 82], torso: 272, legs: [down, [15, 95]], arms: [[120, 40], [50, 330]] }],
    walk: [{ at: ["hip", 48, 50], torso: 275, legs: [[65, 95], [110, 125]], arms: [[60, 40], [120, 90]] }]
  };

  const line = (points, more = {}) => draw("path", { d: `M${points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L")}`, ...more });
  const things = {
    chair: () => [line([[30, 68], [52, 68]]), line([[32, 68], [32, 82]]), line([[50, 68], [50, 82]]), line([[30, 68], [30, 44]])],
    step: () => [line([[56, 82], [56, 71], [78, 71], [78, 82]])], lowstep: () => [line([[62, 82], [62, 72], [80, 72], [80, 82]])], bench: () => [line([[18, 70], [36, 70]]), line([[20, 70], [20, 82]]), line([[34, 70], [34, 82]])],
    wall: () => [line([[68, 8], [68, 82]])], post: () => [line([[41, 4], [41, 82]])], table: () => [line([[50, 69], [84, 69]]), line([[82, 69], [82, 82]]), line([[54, 69], [54, 82]])], bar: () => [line([[38, 13], [70, 13]])],
    weight: ({ hand: [x, y] }) => [draw("rect", { x: x - 6, y: y - 2.5, width: 12, height: 5, rx: 1.5, class: "ex-solid" })],
    band: ({ hand, foot }) => [line([hand, foot], { "stroke-dasharray": "3 2.500" })],
    roundback: ({ hip, shoulder }) => [draw("path", { d: `M${hip} Q${(hip[0] + shoulder[0]) / 2},${hip[1] - 15} ${shoulder}` })], hollowback: ({ hip, shoulder }) => [draw("path", { d: `M${hip} Q${(hip[0] + shoulder[0]) / 2},${hip[1] + 9} ${shoulder}` })]
  };

  const figure = (pose) => {
    const [part, x, y] = pose.at, [thigh, shin] = pose.legs[0];
    let hip = [x, y];
    if (part === "foot") hip = go(go(hip, shin + 180, long.shin), thigh + 180, long.thigh);
    if (part === "shoulder") hip = go(hip, pose.torso + 180, long.torso);
    const shoulder = go(hip, pose.torso, long.torso), head = go(shoulder, pose.head ?? pose.torso, long.head);
    const leg = ([a, b]) => { const knee = go(hip, a, long.thigh); return [hip, knee, go(knee, b, long.shin)]; }, arm = ([a, b]) => { const elbow = go(shoulder, a, long.upper); return [shoulder, elbow, go(elbow, b, long.lower)]; };
    const first = leg(pose.legs[0]), hand = arm(pose.arms[0])[2], curved = pose.things?.some((name) => /back$/.test(name));
    const where = { hip, shoulder, hand, foot: first[2] };
    return [
      draw("g", { class: "ex-things" }, line([[4, 84], [96, 84]]), (pose.things || []).filter((name) => !/back$|weight/.test(name)).flatMap((name) => things[name](where))),
      draw("g", { class: "ex-far" }, pose.legs[1] && pose.legs[1] !== pose.legs[0] && line(leg(pose.legs[1])), pose.arms[1] && line(arm(pose.arms[1]))),
      draw("g", { class: "ex-body" }, !curved && line([hip, shoulder]), curved && pose.things.flatMap((name) => things[name](where)), line(first), line([shoulder, go(shoulder, pose.head ?? pose.torso, long.head - 5)]), line(arm(pose.arms[0])), draw("circle", { cx: head[0], cy: head[1], r: 5.5, class: "ex-solid" }), pose.things?.includes("weight") && things.weight(where))
    ];
  };

  MB.exerciseDrawing = (name, title) => {
    const poses = pictures[name];
    if (!poses) return null;
    const wide = poses.length * 100;
    return draw("svg", { viewBox: `0 -4 ${wide} 94`, class: "ex-drawing", style: `max-width: ${poses.length * 190}px`, role: "img", "aria-label": `${title}: ${poses.length > 1 ? "start and end position" : "the position"}` },
      poses.map((pose, i) => draw("g", { transform: `translate(${i * 100} 0)` }, figure(pose))), poses.length > 1 && draw("path", { class: "ex-arrow", d: "M96,40 h8 m-3,-3 l3,3 l-3,3" }));
  };
  MB.exerciseDrawing.names = Object.keys(pictures);
})();
