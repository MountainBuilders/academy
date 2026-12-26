// cs50-videos.js = videos from CS50, the computer science course of Harvard University.
// They show up in three places: in our lessons (step 1), next to our courses, and on the page #/cs50.
//
// MAY WE DO THIS? Yes, as long as these six things stay true (looked up on 2026-12-25, but not by a lawyer):
// 1. The videos play in YouTube's own player. Never download them and never upload them again.
//    YouTube allows this for every video whose owner allows it: https://www.youtube.com/t/terms
// 2. We say who made them. CS50 shares its courses under the license CC BY-NC-SA 4.0:
//    https://cs50.harvard.edu/x/license/  "BY" means: name the makers and link to the license.
// 3. We don't earn money with them. That is the "NC" in the license (non-commercial). So pages with these
//    videos never show ads of ours. Before this site earns money in any other way, ask CS50 or take the videos out.
//    (YouTube can show its own ads in its player. We can't switch them off, and we get nothing from them.)
// 4. Nobody may think that Harvard or CS50 works with us. So: no logos, and the page says it clearly.
// 5. The privacy page names YouTube and links to its rules (js/pages/privacy.js).
// 6. The site isn't made for children under 13. If that ever changes, YouTube has to be told first:
//    https://support.google.com/youtube/answer/171780
//
// HOW TO READ A VIDEO: [title, code, length]. The code is the end of its YouTube address:
//    https://www.youtube.com/watch?v=ylhcZZ7O3Tk   has the code   ylhcZZ7O3Tk
// If a video disappears from YouTube, delete its line here. index.html#/check finds typing mistakes.
window.MB = window.MB || {};

MB.cs50 = {
  // ---------- WHICH LESSON SHOWS WHICH VIDEO ----------
  // The name of a lesson is the same as in its address:  #/lesson/python-foundations/loops
  // A lecture is long, so "from" and "to" pick the part that fits (hours:minutes:seconds). Such a part needs its own title.
  lessons: {
    "python-foundations/variables": [{ code: "ylhcZZ7O3Tk" }],
    "python-foundations/input-and-types": [
      { code: "JP7ITIXGpHk", from: "12:19", to: "19:54", title: "Ask a question with input()" },
      { code: "JP7ITIXGpHk", from: "59:21", to: "1:14:31", title: "Turn an answer into a number with int()" }],
    "python-foundations/decisions": [{ code: "vGr1tvjqWs0" }, { code: "51BNn5Ojupw" }],
    "python-foundations/loops": [{ code: "CYobbeiGgp8" }, { code: "iTRBRXOMzeM" }],
    "python-foundations/lists-and-dictionaries": [{ code: "xdpABsJZQYU" }, { code: "yPyFlO8G6rw" }],
    "python-foundations/functions": [{ code: "lGS6O47debI" }, { code: "AetGXMcNU3M" }],

    "first-web-page/html": [{ code: "YK78KhMf7bs" }],
    "first-web-page/css": [{ code: "Ub3FKU21ubk" }],
    "first-web-page/layout": [{ code: "zFZrkCIc2Oc", from: "1:24:59", to: "1:38:21", title: "Pages that fit every screen: media queries, flexbox and grid" }],
    "first-web-page/javascript": [{ code: "Z93IaNfavZw" }, { code: "LKWJpgvfH3U" }],

    "ai-basics/what-ai-can-do": [
      { code: "-9bo8HlSxwQ", from: "17:29", to: "19:27", title: "Where you already use AI" },
      { code: "-9bo8HlSxwQ", title: "The whole lecture about AI" }],
    "ai-basics/how-chatbots-work": [{ code: "-9bo8HlSxwQ", from: "38:23", to: "46:36", title: "Neural networks and language models" }],
    "ai-basics/prompts": [{ code: "-9bo8HlSxwQ", from: "7:57", to: "10:55", title: "What prompt engineering is" }],
    "ai-basics/code-with-ai": [{ code: "-9bo8HlSxwQ", from: "11:02", to: "17:28", title: "Programming with an AI in the editor" }],

    "electronics/transistors": [{ code: "UuIEbpQms8o", from: "17:43", to: "21:13", title: "How switches become numbers" }],
    "electronics/arduino-cpp": [{ code: "Fc9htmvVZ9U", title: "Data types in C" }, { code: "1wsaV5nVC7g", title: "Conditional statements in C" }, { code: "WgX8e_O7eG8", title: "Loops in C" }],
    "electronics/i2c-spi": [{ code: "u_atXp-NF6w" }],
    "electronics/embedded-systems": [{ code: "6mbFO0ZLMW8", from: "17:31", to: "42:28", title: "The processor and the memory of a normal computer" }],
    "electronics/iot-systems": [{ code: "04GztBlVo_s" }, { code: "4axL8Gfw2nI" }],

    "content-production/clean-audio": [{ code: "kccUxGDsMAQ", from: "0:14", to: "5:03", title: "How sound becomes a file" }],
    "content-production/edit-images": [{ code: "kccUxGDsMAQ", from: "13:28", to: "30:19", title: "Pixels, PNG and JPEG" }],
    "content-production/sound-captions-export": [{ code: "kccUxGDsMAQ", from: "30:19", to: "36:47", title: "How video files stay small" }],

    "financial-literacy/scams": [
      { code: "kUovJpWqEMk", from: "47:32", to: "55:21", title: "How attackers trick people: social engineering and phishing" },
      { code: "kUovJpWqEMk", from: "56:55", to: "1:07:53", title: "Let a password manager remember your passwords" }]
  },

  // ---------- "MORE TO WATCH" ON THE PAGES OF OUR COURSES ----------
  // our course: [the CS50 courses that fit]
  more: { "python-foundations": ["python", "x"], "first-web-page": ["web"], "ai-basics": ["ai"], "electronics": ["technology", "x"], "business-basics": ["business"] },

  // ---------- ALL COURSES AND VIDEOS ----------
  // subject = where it belongs on this site (js/core/catalog.js). first = what you should know before.
  // weeks: [week, title of the lecture, code, length, [short videos of that week]]. CS50 counts many courses from week 0.
  courses: [
    {
      id: "scratch", subject: "programming", name: "CS50 Scratch", title: "Introduction to Programming with Scratch",
      teachers: ["Brian Yu", "David J. Malan"], link: "https://cs50.harvard.edu/scratch/",
      text: "Make your first programs by dragging blocks together. You don't have to type any code.",
      first: "Nothing. This is the easiest start.",
      intro: ["SDsFt2d5Hbw", "1:42"],
      weeks: [
        ["Week 1", "Sprites", "3pIdX9__-OI", "23:44"],
        ["Week 2", "Functions", "M5ngdlBeUrM", "33:43"],
        ["Week 3", "Events", "7P4QR2o3pME", "29:47"],
        ["Week 4", "Values", "4psGe3sOAwo", "30:30"],
        ["Week 5", "Conditions", "0GLECNrj_T4", "28:09"],
        ["Week 6", "Loops", "LTlVuFgBXSE", "27:32"],
        ["Week 7", "Variables", "PWdijfqVvqs", "32:02"],
        ["Week 8", "Abstraction", "D1WjtbQj8sM", "24:37"],
        ["Week 9", "Building from Scratch", "cTAE_e9A65U", "33:58"]
      ]
    },
    {
      id: "python", subject: "programming", name: "CS50 Python", title: "Introduction to Programming with Python",
      teachers: ["David J. Malan"], link: "https://cs50.harvard.edu/python/",
      text: "Python from the first line to files, tests and classes.",
      first: "Nothing. You can start without any experience.",
      intro: ["OvKCESUCWII", "4:17"],
      weeks: [
        ["Week 0", "Functions, Variables", "JP7ITIXGpHk", "1:45:38", [
          ["Visual Studio Code for CS50", "Oi1lvJS4uS8", "17:33"],
          ["Functions", "lGS6O47debI", "6:20"],
          ["Variables", "ylhcZZ7O3Tk", "7:30"],
          ["Return Values", "AetGXMcNU3M", "6:56"],
          ["Side Effects", "a002hwAqLDw", "6:52"]
        ]],
        ["Week 1", "Conditionals", "_b6NgY_pMdw", "56:08", [
          ["Conditionals", "vGr1tvjqWs0", "11:35"],
          ["Boolean Expressions", "51BNn5Ojupw", "11:18"]
        ]],
        ["Week 2", "Loops", "-7xg8pGcP6w", "1:20:47", [
          ["Dictionaries", "yPyFlO8G6rw", "19:28"],
          ["Dictionary Methods", "3zJoCpvKhx4", "9:41"],
          ["For Loops", "iTRBRXOMzeM", "8:56"],
          ["Lists", "xdpABsJZQYU", "9:27"],
          ["List and Dictionary Comprehension", "AK3HbkbgiQA", "11:10"],
          ["List Methods", "sBaB1bcOgVE", "5:27"],
          ["String Methods", "f4_ZPwvKF5g", "6:59"],
          ["String Slicing", "COWxTAPkr_k", "6:21"],
          ["Tuples", "v9n6wYBq4HI", "7:58"],
          ["While Loops", "CYobbeiGgp8", "6:47"]
        ]],
        ["Week 3", "Exceptions", "LW7g1169v7w", "44:36", [
          ["Debugging", "2hsn7AxXKmg", "18:19"],
          ["Handling Exceptions", "wjWMOYLNK_E", "10:26"],
          ["Raising Exceptions", "BltXeMM96DA", "5:55"]
        ]],
        ["Week 4", "Libraries", "MztLZWibctI", "1:17:29", [
          ["API Calls", "cyURNr9LZdM", "13:03"],
          ["Creating Modules and Packages", "imrloYMePL0", "8:55"],
          ["random", "yec-UUauUV8", "10:20"],
          ["Style", "nbkWuDrl3UI", "11:35"]
        ]],
        ["Week 5", "Unit Tests", "tIrcxwLqzjQ", "50:54", [
          ["pytest", "6cnpRCUWhMY", "14:59"]
        ]],
        ["Week 6", "File I/O", "KD-Yoel6EVQ", "1:32:25", [
          ["Pillow", "9m1FCOHIIcA", "7:52"],
          ["Reading and Writing CSVs", "VRbkyEFCqZo", "20:01"],
          ["Reading and Writing Files", "0bCWJjW7SgA", "9:30"]
        ]],
        ["Week 7", "Regular Expressions", "hy3sd9MOAcc", "2:05:00", [
          ["Patterns", "h_kGwBANynQ", "14:57"],
          ["Capture Groups", "LsW1lL6-ELU", "9:31"]
        ]],
        ["Week 8", "Object-Oriented Programming", "e4fwY9ZsxPw", "2:47:42", [
          ["Classes", "PuxM0hR32GA", "7:46"],
          ["Class Methods and Class Variables", "ol7Ca8n2xa8", "12:17"],
          ["Instance Variables", "qEYdRDvqmcQ", "6:03"],
          ["Instance Methods", "klHr7F_xIig", "9:35"]
        ]],
        ["Week 9", "Et Cetera", "6pgodt1mezg", "2:29:04", [
          ["Recursion", "h3Kii3q2ZVU", "10:57"]
        ]]
      ]
    },
    {
      id: "x", subject: "programming", name: "CS50x", title: "Introduction to Computer Science",
      teachers: ["David J. Malan"], link: "https://cs50.harvard.edu/x/",
      text: "How computers and programs really work: Scratch, C, Python, databases and websites.",
      first: "Nothing, but plan a lot of time. Two thirds of the students had never taken a computer science course before.",
      intro: ["HJP0a6vKvlo", "1:44"],
      weeks: [
        ["Week 0", "Scratch", "UuIEbpQms8o", "2:00:53"],
        ["Week 1", "C", "SlqjA04_dpk", "2:30:18", [
          ["Data Types", "Fc9htmvVZ9U", "13:42"],
          ["Operators", "f1xZf4iJDWE", "12:21"],
          ["Conditional Statements", "1wsaV5nVC7g", "9:14"],
          ["Loops", "WgX8e_O7eG8", "9:23"],
          ["Command Line", "BnJ013X02b8", "17:52"],
          ["Magic Numbers", "vK_naJkrtjc", "7:28"]
        ]],
        ["Week 2", "Arrays", "h5Gc1n8ZuU8", "2:25:35", [
          ["Functions", "n1glFqt3g38", "20:25"],
          ["Variables and Scope", "GiFbdVGjF9I", "7:42"],
          ["Debugging ('Step through')", "---HbbANxDQ", "3:00"],
          ["Debugging ('Step into')", "tk3cl8hyfqM", "3:52"],
          ["Arrays", "K1yC1xshF40", "14:02"],
          ["Command Line Arguments", "AI6Ccfno6Pk", "7:51"]
        ]],
        ["Week 3", "Algorithms", "6Svu_ae5ebk", "1:59:36", [
          ["Linear Search", "TwsgCHYmbbA", "2:51"],
          ["Binary Search", "T98PIp4omUA", "9:32"],
          ["Bubble Sort", "RT-hUXUWQ2I", "5:55"],
          ["Selection Sort", "3hH8kTHFw2A", "4:01"],
          ["Call Stacks", "aCPkszeKRa4", "7:40"],
          ["Recursion", "mz6tAJMVmfM", "13:50"],
          ["Merge Sort", "Ns7tGNbtvV4", "10:28"]
        ]],
        ["Week 4", "Memory", "db0H0U13YsA", "2:19:55", [
          ["Hexadecimal", "u_atXp-NF6w", "9:29"],
          ["Pointers", "XISnO2YhnsY", "29:18"],
          ["Defining Custom Types", "96M4q0OnMfY", "3:33"],
          ["Dynamic Memory Allocation", "xa4ugmMDhiE", "14:12"],
          ["File Pointers", "bOF-SpEAYgk", "18:22"]
        ]],
        ["Week 5", "Data Structures", "PmAI76OGE_E", "2:03:50", [
          ["Structures", "E4lb2gkyXr8", "7:26"],
          ["Singly-Linked Lists", "zQI3FyWm144", "23:23"],
          ["Doubly-Linked Lists", "FHMPswJDCvU", "9:52"],
          ["Stacks", "hVsNqhEthOk", "14:20"],
          ["Queues", "3TmUv1uS92s", "15:51"],
          ["Hash Tables", "nvzVHwrrub0", "18:47"],
          ["Tries", "MC-iQHFdEDI", "16:24"],
          ["Data Structures", "3uGchQbk7g8", "8:53"]
        ]],
        ["Week 6", "Python", "Rl0ludWTLxs", "2:29:32", [
          ["Python", "mgBpcQRDtl0", "39:01"]
        ]],
        ["Week 7", "SQL", "oqRU2So6Z2Y", "2:15:33", [
          ["SQL", "AywtnUjQ6X4", "23:19"]
        ]],
        ["Extra", "Artificial Intelligence", "-9bo8HlSxwQ", "47:49"],
        ["Week 8", "HTML, CSS, JavaScript", "yYst7puZXjw", "2:22:12", [
          ["Internet Primer", "04GztBlVo_s", "19:48"],
          ["IP", "A1g9SokDJSU", "15:35"],
          ["TCP", "GP7uvI_6uas", "9:32"],
          ["HTTP", "4axL8Gfw2nI", "15:03"],
          ["HTML", "YK78KhMf7bs", "21:35"],
          ["CSS", "Ub3FKU21ubk", "13:40"],
          ["JavaScript", "Z93IaNfavZw", "18:07"],
          ["DOM", "LKWJpgvfH3U", "20:35"]
        ]],
        ["Week 9", "Flask", "am7POvSZ4GE", "2:26:36", [
          ["Flask", "X0dwkDh8kwA", "17:19"],
          ["AJAX", "dQcBs4S-wEQ", "13:32"]
        ]],
        ["Week 10", "The End", "ApQTgFkf8TU", "52:05"]
      ]
    },
    {
      id: "technology", subject: "electronics", name: "CS50 Technology", title: "Understanding Technology",
      teachers: ["David J. Malan"], link: "https://cs50.harvard.edu/technology/",
      text: "What's inside a computer, how the internet works, and what to do when something breaks.",
      first: "Nothing. It's made for people who don't see themselves as computer people.",
      note: "It was recorded in 2017, and CS50 ended this course in 2024. The ideas still help, but devices and programs have changed.",
      weeks: [
        ["Week 1", "Hardware", "6mbFO0ZLMW8", "59:04"],
        ["Week 2", "Internet", "n_KghQP86Sw", "51:50"],
        ["Week 3", "Multimedia", "kccUxGDsMAQ", "39:08"],
        ["Week 4", "Security", "QQmFyybzon0", "1:06:42"],
        ["Week 5", "Web Development", "U6hkOAnFJxM", "1:09:47"],
        ["Week 6", "Programming", "qDbsiVWA2Ag", "1:08:44"]
      ]
    },
    {
      id: "cybersecurity", subject: "programming", name: "CS50 Cybersecurity", title: "Introduction to Cybersecurity",
      teachers: ["David J. Malan"], link: "https://cs50.harvard.edu/cybersecurity/",
      text: "Protect your accounts, your data, your devices and your privacy, at home and at work.",
      first: "Nothing. It's made for people with and without technical knowledge.",
      intro: ["kmJlnUfMd7I", "2:22"],
      weeks: [
        ["Week 0", "Securing Accounts", "kUovJpWqEMk", "1:13:07"],
        ["Week 1", "Securing Data", "X3DVaMnl5n8", "1:55:22"],
        ["Week 2", "Securing Systems", "9phdZjF8qOk", "1:17:09"],
        ["Week 3", "Securing Software", "5rsKrTh3fAo", "1:57:27"],
        ["Week 4", "Preserving Privacy", "6IeqJtudKnk", "1:18:13"]
      ]
    },
    {
      id: "web", subject: "web-development", name: "CS50 Web", title: "Web Programming with Python and JavaScript",
      teachers: ["Brian Yu", "David J. Malan"], link: "https://cs50.harvard.edu/web/",
      text: "Build web apps with Python, JavaScript and databases.",
      first: "CS50x, or experience with any programming language.",
      intro: ["Nn7EX3zkGUo", "2:13"],
      weeks: [
        ["Week 0", "HTML and CSS", "zFZrkCIc2Oc", "2:03:32"],
        ["Week 1", "Git", "NcoBAfJ6l2Q", "53:16"],
        ["Week 2", "Python", "EOLPQdVj5Ac", "1:07:42"],
        ["Week 3", "Django", "w8q0C-C1js4", "1:39:05"],
        ["Week 4", "SQL, Models, and Migrations", "YzP164YANAU", "1:54:07"],
        ["Week 5", "JavaScript", "x5trGVMKTdY", "1:51:26"],
        ["Week 6", "User Interfaces", "jrBhi8wbzPw", "1:40:15"],
        ["Week 7", "Testing, CI/CD", "WbRDkJ4lPdY", "1:33:59"],
        ["Week 8", "Scalability and Security", "6PWTxRGh_dk", "1:27:46"]
      ]
    },
    {
      id: "mobile", subject: "web-development", name: "CS50 Mobile", title: "Mobile App Development with React Native",
      teachers: ["Jordan Hayashi", "David J. Malan"], link: "https://cs50.harvard.edu/mobile/",
      text: "Make apps for phones with JavaScript and React Native.",
      first: "CS50x or something similar, good knowledge of HTML and CSS, and some JavaScript.",
      note: "It was recorded in 2018, and CS50 ended this course in 2020. The ideas still help, but React Native has changed a lot since then.",
      intro: ["_P7wHN_kOv4", "0:52"],
      weeks: [
        ["Week 0", "Overview, JavaScript", "X52b-8y2Hf4", "1:27:10"],
        ["Week 1", "JavaScript, ES6", "3Ay2lS6tm4M", "1:47:46"],
        ["Week 2", "React, Props, State", "7O43VDOlQ_o", "1:37:29"],
        ["Week 3", "React Native", "Gk6RF5k3C2M", "1:38:07"],
        ["Week 4", "Lists, User Input", "-E1tQPQSAxc", "1:44:54"],
        ["Week 5", "User Input, Debugging", "sv71JMZEpYY", "1:33:07"],
        ["Week 6", "Navigation", "QHorNUuEXc0", "1:25:45"],
        ["Week 7", "Data", "jWwOTg35COs", "1:39:33"],
        ["Week 8", "Expo Components", "01FuE1RnajY", "1:46:56"],
        ["Week 9", "Redux", "_zT8K6R_P7I", "1:49:03"],
        ["Week 10", "Async Redux, Tools", "T0elp5K9lLg", "1:45:58"],
        ["Week 11", "Performance", "39W5Llg2orM", "1:43:59"],
        ["Week 12", "Deploying, Testing", "VUV00jJ45nU", "1:40:18"]
      ]
    },
    {
      id: "ai", subject: "artificial-intelligence", name: "CS50 AI", title: "Introduction to Artificial Intelligence with Python",
      teachers: ["Brian Yu", "David J. Malan"], link: "https://cs50.harvard.edu/ai/",
      text: "The ideas behind AI, from search and probability to neural networks and language. You program them in Python.",
      first: "CS50x, or about a year of experience with Python.",
      intro: ["_Kv4OFblJBU", "1:53"],
      weeks: [
        ["Week 0", "Search", "WbzNRTTrX0g", "1:49:30"],
        ["Week 1", "Knowledge", "HWQLez87vqM", "1:47:44"],
        ["Week 2", "Uncertainty", "D8RRq3TbtHU", "1:54:30"],
        ["Week 3", "Optimization", "qK46ET1xk2A", "1:44:45"],
        ["Week 4", "Learning", "-g0iJjnO2_w", "1:45:49"],
        ["Week 5", "Neural Networks", "J1QD9hLDEDY", "1:41:20"],
        ["Week 6", "Language", "QAZc9xsQNjQ", "1:05:22"]
      ]
    },
    {
      id: "sql", subject: "programming", name: "CS50 SQL", title: "Introduction to Databases with SQL",
      teachers: ["Carter Zenke", "David J. Malan"], link: "https://cs50.harvard.edu/sql/",
      text: "Store information in tables, connect the tables and ask them questions.",
      intro: ["wdzA1Z8tKek", "1:46"],
      weeks: [
        ["Week 0", "Querying", "vHYeChEf2lA", "1:19:14"],
        ["Week 1", "Relating", "_2t18Hy9Z0Y", "1:41:40"],
        ["Week 2", "Designing", "QzRW6bfv3Fo", "1:21:24"],
        ["Week 3", "Writing", "BD08USRd2M8", "1:43:10"],
        ["Week 4", "Viewing", "jZwGVuA8PMI", "1:22:26"],
        ["Week 5", "Optimizing", "qa5-mKVSQHQ", "1:28:53"],
        ["Week 6", "Scaling", "jXbXGkgT2Xg", "2:09:29"]
      ]
    },
    {
      id: "r", subject: "programming", name: "CS50 R", title: "Introduction to Programming with R",
      teachers: ["Carter Zenke", "David J. Malan"], link: "https://cs50.harvard.edu/r/",
      text: "R is a language for data. Clean it, calculate with it and turn it into charts.",
      intro: ["DR7hGCOdaRM", "1:42"],
      weeks: [
        ["Week 1", "Representing Data", "QkqotQEwvxc", "1:39:22", [
          ["Data Frames", "bu4syntlV48", "11:05"],
          ["R Console", "YoBeqjuWqpc", "12:32"],
          ["Vectors", "SfFpG5Zf3S4", "8:34"]
        ]],
        ["Week 2", "Transforming Data", "zBS0Vnq6JcA", "1:38:25", [
          ["Lists", "8VUQJflB1IA", "8:54"],
          ["Matrices and Arrays", "gGabj0j2JTA", "17:22"]
        ]],
        ["Week 3", "Applying Functions", "i0h8vp3A9j8", "1:11:39"],
        ["Week 4", "Tidying Data", "wIPyom1ozW0", "1:12:14"],
        ["Week 5", "Visualizing Data", "ej187bgCIPw", "1:15:32", [
          ["R Markdown", "5ihQtqWELPc", "15:58"]
        ]],
        ["Week 6", "Testing Programs", "T4SktHZ17IU", "57:28"],
        ["Week 7", "Packaging Programs", "0q6jwG4ZPYc", "51:45"]
      ]
    },
    {
      id: "2d", subject: "programming", name: "CS50 2D", title: "Introduction to 2D Game Development",
      teachers: ["Colton Ogden", "David J. Malan"], link: "https://cs50.harvard.edu/2d/",
      text: "Program games like Pong, Flappy Bird and Super Mario Bros. in the language Lua.",
      first: "CS50x, or experience with any programming language.",
      intro: ["4oaN94oOdTM", "1:25"],
      weeks: [
        ["Week 0", "Pong", "MY2y3dDwgMk", "2:33:37"],
        ["Week 1", "Flappy Bird", "2rboPz0plD8", "2:01:09"],
        ["Week 2", "Breakout", "TgZBoMRKSzk", "2:22:53"],
        ["Week 3", "Match 3", "Qxh0KheWftU", "1:54:59"],
        ["Week 4", "Super Mario Bros.", "wjzaqNwZrPM", "1:38:29"],
        ["Week 5", "Legend of Zelda", "iwjilbptPFM", "2:05:04"],
        ["Week 6", "Angry Birds", "Wh5cDuJFHz8", "1:15:59"],
        ["Week 7", "Pokémon", "pdBhw2QirRI", "1:30:03"]
      ]
    },
    {
      id: "business", subject: "business", name: "CS50 Business", title: "Computer Science for Business",
      teachers: ["David J. Malan"], link: "https://cs50.harvard.edu/business/",
      text: "Understand the technology behind a business, so you can make better decisions about it.",
      first: "Nothing technical. It's made for managers, founders and other people who decide.",
      intro: ["tT9VMlXRkwE", "1:36"],
      weeks: [
        ["Week 0", "Interpreting Information", "pWPHa4FL264", "1:07:04"],
        ["Week 1", "Analyzing Algorithms", "fFzWME39Mag", "1:21:30"],
        ["Week 2", "Designing Data Structures", "-kKf1U6KuGk", "1:19:54"],
        ["Week 3", "Practicing Programming", "_UE0BW-2dYk", "2:52:14"],
        ["Week 4", "Approaching Artificial Intelligence", "pFq5szYIWQk", "49:31"],
        ["Week 5", "Implementing the Internet", "pjDtNVZXRHo", "1:17:01"],
        ["Week 6", "Weaving the Web", "O3jwILfJXkY", "2:01:13"],
        ["Week 7", "Deploying Databases", "OZE2t3-M0ps", "1:32:43"],
        ["Week 8", "Securing Systems", "9KoYnFuHYL8", "1:02:40"]
      ]
    },
    {
      id: "law", subject: "business", name: "CS50 for Lawyers", title: "Computer Science for Lawyers",
      teachers: ["Doug Lloyd", "David J. Malan"], link: "https://cs50.harvard.edu/law/",
      text: "The technology that lawyers meet in their cases: programs, the internet, encryption and security.",
      note: "It was recorded in 2019.",
      intro: ["nrB1aMKgjvU", "1:30"],
      weeks: [
        ["Week 1", "Computational Thinking", "0OpqkCs871o", "54:50"],
        ["Week 2", "Programming Languages", "KCYiwhBel9U", "1:25:29"],
        ["Week 3", "Algorithms, Data Structures", "FnPn6RH-75M", "1:18:07"],
        ["Week 4", "Cryptography", "G9jJ9ge7UeE", "1:27:35"],
        ["Week 5", "Cybersecurity I", "3CjkDQUu3Ow", "1:05:32"],
        ["Week 6", "Internet Technologies, Cloud Computing", "1bOQnBINfNs", "1:14:21"],
        ["Week 7", "Web Development", "VFxdfTQSCXo", "1:23:03"],
        ["Week 8", "Database Design", "7Jlbmg6b2UI", "1:10:40"],
        ["Week 9", "Cybersecurity II", "KrCMU9hhD54", "1:31:37"],
        ["Week 10", "Challenges at the Intersection of Law and Technology", "a9mzwAljhnE", "1:35:05"]
      ]
    }
  ]
};
