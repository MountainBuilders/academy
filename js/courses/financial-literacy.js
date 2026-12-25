// financial-literacy.js = the course "Financial Literacy". It's a big course: every level has its own file in js/courses/financial-literacy/.
// The numbers that change every year, such as tax rates, are in js/content/money-facts.js.
// The final project (a complete financial plan) is in js/content/course-extras.js.
(() => {
  MB.addCourse({
    id: "financial-literacy",
    category: "personal-finance",
    title: "Financial Literacy",
    summary: "From your first budget to a complete financial plan. In eight levels you learn to earn, save, borrow, protect and invest money, and to run your own finances the way a professional would.",
    level: "From zero to advanced",
    levels: true, // the modules are levels: each one has a level project and its own certificate
    objectives: [
      "Know at any time what you own, owe, earn and spend",
      "Read a paycheck and understand your taxes",
      "Build savings that carry you through bad months",
      "Use credit without paying more than you have to, and get out of debt with a plan",
      "Protect yourself with the right insurance and recognize scams",
      "Invest for the long run in a simple way with low costs",
      "Calculate big decisions such as a car, a home or a degree before you sign"
    ],
    modules: [] // filled by the files level-1.js to level-8.js
  });
})();
