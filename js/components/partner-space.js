// partner-space.js = one place for an ad. The settings are in js/content/partners.js.
//   MB.partnerSpace("lesson")  gives the ad, or null while there is nothing to show.
window.MB = window.MB || {};

(() => {
  const { el } = MB;
  const isWeb = (address) => /^https?:\/\/\S+\.\S+/.test(address || "");

  // Both numbers must look right, otherwise Google is never contacted
  const googleReady = () => /^ca-pub-\d{10,20}$/.test(MB.partners.google.client) && /^\d{6,12}$/.test(MB.partners.google.slot);
  MB.usesGoogleAds = () => MB.partners.on && googleReady();

  // Every ad says that it is one, so nobody mistakes it for a lesson
  const space = (label, inside) => el("aside", { class: "partner-space", "aria-label": label }, el("p", { class: "partner-label" }, label), inside);

  const sponsorCard = ({ name, text, link, image, imageText }) => el("a", { class: "partner-card", href: link, target: "_blank", rel: "sponsored noopener" },
    image && el("img", { src: image, alt: imageText || "", loading: "lazy" }),
    el("span", { class: "partner-words" }, el("strong", null, name), text && el("span", null, text)));

  // ---------- GOOGLE ----------
  let loaded = false;
  const googleAd = () => {
    const { client, slot } = MB.partners.google;
    window.adsbygoogle = window.adsbygoogle || [];
    // Many students are young, so we ask for ads that aren't based on what a person did before
    window.adsbygoogle.requestNonPersonalizedAds = 1;
    if (!loaded) {
      loaded = true;
      const script = el("script", { src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`, crossorigin: "anonymous" });
      script.async = true;
      document.head.append(script);
    }
    const box = el("ins", { class: "adsbygoogle", style: "display:block", "data-ad-client": client, "data-ad-slot": slot, "data-ad-format": "auto", "data-full-width-responsive": "true" });
    // Google measures the place, so the ad has to be on the page before we ask for it
    requestAnimationFrame(() => { if (box.isConnected && box.offsetWidth) window.adsbygoogle.push({}); });
    return box;
  };

  MB.partnerSpace = (place) => {
    const { on, sponsors, places } = MB.partners;
    if (!places[place]) return null;
    if (new URLSearchParams(location.search).has("spaces")) return space("Advertisement", el("div", { class: "partner-empty" }, "An ad can go here. Visitors don't see this box."));
    if (!on) return null;
    const ready = sponsors.filter((one) => one.name && isWeb(one.link));
    if (ready.length) {
      const day = Math.floor(Date.now() / 86400000); // changes once a day
      return space("Sponsor", sponsorCard(ready[(day + Object.keys(places).indexOf(place)) % ready.length]));
    }
    // Google only works on a real web address, not on a page opened with a double-click
    // Google saves cookies, so its ads also wait for a yes. Visitors from Europe need Google's own question on top of ours.
    return MB.consent.allowed && googleReady() && location.protocol === "https:" ? space("Advertisement", googleAd()) : null;
  };
})();
