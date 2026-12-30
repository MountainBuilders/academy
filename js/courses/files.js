// files.js = which files belong to which course. The order here is the order on the Courses page.
// To add a course: put its file in this folder and add a line here. The name on the left is the id of the course.
// A big course has one file for the whole course, and then one for each level, in order.
// Afterwards open index.html#/check. It tells you when outline.js has to be made again.
window.MB = window.MB || {};

MB.courseList = {
  "python-foundations": ["python-foundations.js"],
  "ai-basics": ["ai-basics.js"],
  "first-web-page": ["first-web-page.js"],
  "animation-basics": ["animation-basics.js"],
  "design-fundamentals": ["design-fundamentals.js"],
  "speak-so-people-listen": ["speak-so-people-listen.js"],
  "business-basics": ["business-basics.js"],
  "content-production": ["content-production.js"],
  "financial-literacy": ["financial-literacy.js", "financial-literacy/level-1.js", "financial-literacy/level-2.js", "financial-literacy/level-3.js", "financial-literacy/level-4.js", "financial-literacy/level-5.js", "financial-literacy/level-6.js", "financial-literacy/level-7.js", "financial-literacy/level-8.js"],
  "electronics": ["electronics.js", "electronics/level-1.js", "electronics/level-2.js", "electronics/level-3.js", "electronics/level-4.js", "electronics/level-5.js", "electronics/level-6.js", "electronics/level-7.js"],
  "elevator-mechanics": ["elevator-mechanics.js", "elevator-mechanics/level-1.js", "elevator-mechanics/level-2.js", "elevator-mechanics/level-3.js", "elevator-mechanics/level-4.js", "elevator-mechanics/level-5.js", "elevator-mechanics/level-6.js", "elevator-mechanics/level-7.js", "elevator-mechanics/level-8.js", "elevator-mechanics/level-9.js"],
  "high-school-math": ["high-school.js", "high-school/algebra-1.js", "high-school/geometry.js", "high-school/algebra-2.js", "high-school/precalculus.js", "high-school/statistics.js", "high-school/calculus.js"],
  "high-school-science": ["high-school.js", "high-school/biology.js", "high-school/chemistry.js", "high-school/physics.js", "high-school/earth-science.js"],
  "high-school-english": ["high-school.js", "high-school/english-9.js", "high-school/english-10.js", "high-school/english-11.js", "high-school/english-12.js"],
  "high-school-social-studies": ["high-school.js", "high-school/world-history.js", "high-school/us-history.js", "high-school/government.js", "high-school/economics.js", "high-school/geography.js"]
};
