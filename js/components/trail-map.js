// trail-map.js = the map on the dashboard. The trail to the summit fills in as lessons are finished.
window.MB = window.MB || {};

MB.trailMap = ({ done, total }) => {
  const { width, height, thin, thick, route, summit } = MB.terrain.hero;
  const percent = total ? (100 * done) / total : 0;
  const box = MB.el("div", { class: "trail-map", "aria-hidden": "true" });
  // "xMidYMax slice" fills the whole box and cuts off the top first, so the start of the trail stays visible.
  // pathLength="100" lets us talk about the trail in percent, whatever its real length is
  box.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMax slice">
      <path class="contour" d="${thin}"/>
      <path class="contour contour-strong" d="${thick}"/>
      <path class="trail-ahead" d="${route}"/>
      <path class="trail-done" d="${route}" pathLength="100" stroke-dasharray="${percent} 101"/>
      <path class="summit" d="M${summit[0]} ${summit[1] - 11}l10 17h-20z"/>
      <circle class="trail-marker" r="7"/>
    </svg>`;
  // Put the marker where the finished part of the trail ends
  const trail = box.querySelector(".trail-ahead");
  const place = trail.getPointAtLength((trail.getTotalLength() * percent) / 100);
  const marker = box.querySelector(".trail-marker");
  marker.setAttribute("cx", place.x);
  marker.setAttribute("cy", place.y);
  return box;
};
