// partners.js = the ads on the site. Everything is OFF until you change "on" to true.
// The word "ads" isn't in any file name on purpose: ad blockers would block the file.
//
// To see where ads will go without switching them on, open the site with ?spaces in the address:
//   https://mountainbuilders.github.io/academy/?spaces
window.MB = window.MB || {};

MB.partners = {
  on: false,

  // ---------- 1. YOUR OWN SPONSORS (the easy way) ----------
  // A shop, church or person pays you directly, or you promote your own videos. No tracking and no cookies.
  // With more than one sponsor, they take turns, a different one every day.
  // Only show things that are right for young students. An example to copy:
  //   { name: "Rosa's Bakery", text: "Fresh bread every morning.", link: "https://example.com", image: "images/rosa.jpg", imageText: "A loaf of bread" }
  // image and imageText can be left out. Save pictures in the images folder.
  sponsors: [
  ],

  // ---------- 2. GOOGLE ADSENSE ----------
  // Only used where there is no sponsor. Google has to accept your site first (see "Ads" in README.md).
  // client looks like "ca-pub-1234567890123456", and slot is the number of one ad unit: "1234567890".
  google: { client: "", slot: "" },

  // ---------- WHERE ----------
  // true = an ad may be here. Exercises, the code workspace, the chat and certificates never have ads.
  // Pages with videos by other people never have ads either. Some makers share them only as long as nobody earns money
  // with them, so read the top of js/content/youtube-videos.js and cs50-videos.js before you switch ads on.
  places: {
    dashboard: true, // below "Why we build"
    courses: true,   // at the end of the course lists
    lesson: true     // at the end of the last step of a lesson
  }
};
