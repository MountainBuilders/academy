// config.js = the few settings the person running the site may want to change.

// MB is one shared box ("Mountain Builders") that holds everything we make, so our
// names never clash with names from the browser. Every file starts with this line.
window.MB = window.MB || {};

MB.config = {
  name: "Mountain Builders Academy",

  // The address of the site. It is written on the pictures and in the messages students share.
  // If you get your own domain, change it here.
  site: "https://mountainbuilders.github.io/academy/",

  // The color behind the panels on every page. To try another one, change the number
  // in "background" and refresh the page. A color that a student picks in the
  // Background Editor still wins over this one.
  background: 5,
  backgroundChoices: {
    0: "#ffffff",  // white (the original)
    1: "#b9dcff",  // light sky
    2: "#7cc0ff",  // sky
    3: "#3b9bff",  // bright blue
    4: "#1f5fe0",  // royal blue
    5: "#1b7fa6",  // ocean
    6: "#6f95b8",  // steel blue
    7: "#12305e",  // navy
    8: "#0b1b38",  // midnight
    9: "#00b4f0",  // electric blue
    10: "#8fa8ff", // periwinkle
    11: "#0a3fa8", // cobalt
    12: "#a8e4f0", // ice blue
    13: "#e9e1d1", // warm sand
    14: "#2f7a59"  // mountain green
  },

  // The photo in "Meet the founder" at the bottom of the dashboard.
  // Save the photo in the images folder and write its place here: "images/founder.jpg"
  // While this is empty, the section shows only the words.
  founderPhoto: "images/founder.jpg",

  // ---------- WHY WE BUILD (on the dashboard) ----------
  mission: "Build the future with God's Word, while promoting skills.",
  values: ["Christian faith", "Skills", "Teamwork and responsibility", "Creativity", "Action over talk"],
  // The Bible verse. This one is only a suggestion, so choose the one that fits you best and change both lines.
  // Three others, all from the King James Version:
  //   "Except the LORD build the house, they labour in vain that build it."       Psalm 127:1
  //   "And whatsoever ye do, do it heartily, as to the Lord, and not unto men."   Colossians 3:23
  //   "I will lift up mine eyes unto the hills, from whence cometh my help."      Psalm 121:1
  verse: {
    words: "And they said, Let us rise up and build. So they strengthened their hands for this good work.",
    place: "Nehemiah 2:18 (KJV)"
  },

  // ---------- YOUR EMAIL ----------
  // Students write to this address to join, to send a certificate, a showcase project or lesson feedback.
  // Everybody who visits the site can see it.
  email: "mountainbuilderss@gmail.com",
  // When somebody asks you to delete their data, the site promises an answer after this many days at the latest.
  // Many privacy laws say one month. What you have to do then is in DELETE-DATA.md.
  deleteDays: 30,

  // ---------- YOUR SOCIAL MEDIA ----------
  // Shown in the menu, below "Meet the founder" and on the Join page: [icon, name, link].
  // To remove one, delete its line. The icons are in js/core/icons.js.
  socials: [
    ["discord", "Discord", "https://discord.gg/73nPTsWdVD"],
    ["youtube", "YouTube", "https://www.youtube.com/@MountainBuilders-x3i"],
    ["instagram", "Instagram", "https://www.instagram.com/themountainbuilder/"]
  ],

  // ---------- YOUR LINKS (you don't need them) ----------
  // While a link is empty, the site uses your email address. Paste a link between the quotes to use that instead.
  links: {
    // Where people join Mountain Builders, for example your Discord or Facebook group
    join: "",
    // A form for "Was this lesson helpful?". In Google Forms: make three questions, open the menu,
    // choose "Get pre-filled link", type {lesson}, {helpful} and {note} as the answers, and copy the link.
    // The site then fills in the lesson and the answer by itself.
    feedback: "",
    // A form where students send in a project for the Showcase
    showcase: ""
  },

  // ---------- ACCOUNTS (the backend) ----------
  // While these four are empty, accounts are switched off and the site works as before.
  // ACCOUNTS.md explains, step by step, where to find them in Firebase.
  // They aren't passwords: they only say which project this is, and every visitor's browser needs them.
  // What protects the students' work are the rules in firestore.rules.
  accounts: {
    firebase: { apiKey: "AIzaSyBSpwmn-METERUYSHGBBwM4JzwunIeLaBQ", authDomain: "mountain-builders.firebaseapp.com", projectId: "mountain-builders", appId: "1:848378174173:web:cc773c6ceaa8c868a2d934" },
    minimumAge: 15, // for accounts, joining and emails. Younger students can use the site without an account. Never go below 13: US law (COPPA) has strict rules for that.
    // true = adults may save a copy of their Health and Fitness answers in their account, if they ask for it.
    // Publish the newest firestore.rules in the Firebase console BEFORE you switch this on (ACCOUNTS.md, "Health answers").
    healthCopy: false,
    sdk: "https://www.gstatic.com/firebasejs/12.14.0/" // where Firebase's own code comes from
  },

  // Where the real AI helper lives. "/api" means "on the same address as this site".
  // It only answers when the site is started with server/start-with-ai.bat (see README.md).
  // Until then the chat uses the built-in practice helper and says so.
  aiAddress: "/api",

  // Where Python comes from. It is a full copy of Python made for browsers, called Pyodide.
  // About 6 MB, downloaded the first time someone runs Python. The browser keeps nearly all of it.
  pythonAddress: "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/",

  // A program that runs longer than this many seconds is stopped (it is probably stuck in a loop)
  pythonSeconds: 20,
  javascriptSeconds: 10,

  // The most text one run may print before it is stopped
  printLimit: 60000
};
