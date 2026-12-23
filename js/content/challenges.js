// challenges.js = the Weekly Quick Challenges.
// The site shows a new one every Monday, in the order of this list, and starts again at the end.
// To add one, copy a block from { to }, and change the words. New ones go at the end of the list.
window.MB = window.MB || {};

// The Monday when challenge number 1 starts: year-month-day.
// To begin again at number 1, write the Monday you want here.
MB.challengeStart = "2026-12-21";

MB.challengeList = [
  {
    id: "one-word-poster",            // small letters and dashes. Don't change it later: finished work is saved under it.
    category: "graphic-design",       // a subject from js/core/catalog.js
    title: "The one-word poster",
    minutes: 30,
    goal: "Choose one word, such as courage or patience, and make people feel it. You may only use the letters.",
    steps: [
      "Choose your word and write down three things it makes you think of",
      "Sketch four small ideas on paper: big, tiny, tilted, broken, crowded, whatever fits",
      "Make the best one, on paper or in any design app",
      "Show it to someone for three seconds and ask what they felt"
    ],
    rule: "No pictures and no icons. Black, white and one color.",
    more: "Make a second poster for the opposite word, with the same letters and the same color."
  },
  {
    id: "encouragement-machine",
    category: "programming",
    kind: "python",                   // python, javascript or web: opens in the Coding Workspace. Leave it out if no code is needed.
    title: "The encouragement machine",
    minutes: 30,
    goal: "Write a program that builds a new encouraging message every time it runs.",
    steps: [
      "Fill each list with at least five entries of your own",
      "Pick one entry from each list with random.choice",
      "Put them together into one message and print it",
      "Run it ten times and fix every message that sounds strange"
    ],
    rule: "Every message has to be something you'd be glad to hear yourself.",
    more: "Ask for a name with input() and use it in the message.",
    files: {
      "main.py": "import random\n\n# Fill these lists with your own words\nstarts = [\"You've come far\"]\nendings = [\"keep climbing!\"]\n\nstart = random.choice(starts)\nprint(start)\n\n# Now pick an ending too, and print one complete message\n"
    }
  },
  {
    id: "sixty-second-teacher",
    category: "public-communication",
    title: "The 60-second teacher",
    minutes: 25,
    goal: "Teach something you know well in 60 seconds, clearly enough that a friend could try it.",
    steps: [
      "Choose something small: a knot, a recipe, a chord, a shortcut",
      "Write three key words on a card, not whole sentences",
      "Record yourself once and listen to it",
      "Change one thing and record it again"
    ],
    rule: "60 seconds at most. When the time is up, stop.",
    more: "Do it a third time without the card, and look at the camera or at a person."
  },
  {
    id: "whats-in-the-box",
    category: "animation",
    title: "What's in the box?",
    minutes: 40,
    goal: "Animate a closed box for five seconds. Nobody sees what's inside, but everybody can guess it.",
    steps: [
      "Decide what's in the box: something heavy, scared, angry or asleep",
      "Act it out with a real box or your hand, and watch how it moves",
      "Animate it with drawings, stop motion or an app",
      "Show it without a word and ask what's inside"
    ],
    rule: "The box stays closed and there's no text.",
    more: "Put two boxes next to each other that react to each other."
  },
  {
    id: "fix-a-sign",
    category: "graphic-design",
    title: "Fix a confusing sign",
    minutes: 30,
    goal: "Find a sign, notice or label that confuses people, and redesign it so everybody gets it in three seconds.",
    steps: [
      "Find one at home, at school, at church or in a shop",
      "Write down the one thing people need to know",
      "Redesign it: that one thing big, the rest small or gone",
      "Show both to someone and compare how fast they understand it"
    ],
    rule: "Use fewer words than the original.",
    more: "Make it work for somebody who can't read the language."
  },
  {
    id: "days-until",
    category: "programming",
    kind: "python",
    title: "Days until something good",
    minutes: 25,
    goal: "Write a program that tells you how many days are left until a day you're looking forward to.",
    steps: [
      "Choose a date and give it a name, such as \"camp\"",
      "Subtract today's date from it",
      "Print a full sentence, not only a number",
      "Try a date in the past and make the program say something sensible"
    ],
    rule: "It still has to be right when you run it tomorrow.",
    more: "Make a list of several days and print them all, the nearest one first.",
    files: {
      "main.py": "from datetime import date\n\ntoday = date.today()\ngood_day = date(2027, 6, 1)  # year, month, day: choose your own\n\nleft = good_day - today\nprint(left.days)\n\n# Now turn this number into a sentence\n"
    }
  },
  {
    id: "explain-it-simply",
    category: "public-communication",
    title: "Explain it to a ten-year-old",
    minutes: 25,
    goal: "Take something difficult and explain it so that a ten-year-old could tell it to someone else.",
    steps: [
      "Choose something you understand: how rain forms, what an AI does, why boats float",
      "Find an everyday thing you can compare it with",
      "Explain it out loud to a person, in under two minutes",
      "Ask them to tell it back to you, and listen for what got lost"
    ],
    rule: "If you use a technical word, you have to explain it right away.",
    more: "Explain the same thing again with a different comparison, and find out which one worked better."
  },
  {
    id: "heavy-or-light",
    category: "animation",
    title: "Heavy or light?",
    minutes: 40,
    goal: "Animate two balls that look exactly the same. One is heavy, one is light, and you can tell by how they move.",
    steps: [
      "Drop a heavy and a light ball, and watch how high and how often they bounce",
      "Draw the path of both on paper",
      "Animate them with drawings, an app or CSS",
      "Ask someone which one they'd rather have fall on their foot"
    ],
    rule: "Same size, same color. Only the movement may be different.",
    more: "Add a third ball that is made of jelly."
  }
];
