// government.js = High School Social Studies, class 3. How to write a class: see the top of js/courses/high-school.js
// Stay neutral here: explain how the system works and what both sides say, and never recommend a party or a candidate.
(() => {
  MB.schoolClass("high-school-social-studies", {
    id: "government", title: "US Government and Civics", project: "gov-participate",
    text: "How the Constitution works, what your rights are, how a law is made and how you can take part.",
    skills: ["Explaining checks and balances", "Knowing your rights and their limits", "Following a bill until it's a law", "Taking part in your community"],
    resources: [["OpenStax American Government 4e", "https://openstax.org/details/books/american-government-4e", "a complete free textbook"], ["Constitution Annotated", "https://constitution.congress.gov/", "the full text of the Constitution, explained by the Library of Congress"]]
  }, [
    {
      id: "gov-constitution", title: "The Constitution", goal: "Explain why power in the US is divided, and how.", words: "constitution, separation of powers, checks and balances, federalism, legislative, executive, judicial, amendment, veto, judicial review",
      explain: [
        "The people who wrote the Constitution in 1787 were afraid of two things: a king with too much power, and a state too weak to act. Their answer was to divide power, twice.",
        "**1. Separation of powers: three branches**",
        "| Branch | Who | Job |\n|---|---|---|\n| Legislative | Congress: 435 in the House, 100 in the Senate | makes laws |\n| Executive | President, departments | carries them out |\n| Judicial | Supreme Court and other federal courts | interprets them |",
        "**Checks and balances:** each branch can stop the others. The president can **veto** a law. Congress can override the veto with two thirds in both houses. The Senate confirms judges. Courts can declare a law unconstitutional (**judicial review**, since *Marbury v. Madison*, 1803). The House can **impeach** a president, and the Senate decides.",
        "**2. Federalism:** power is shared between Washington and the states. Money and war belong to the federal government. Schools, most crimes and marriage belong to the states. Taxes and roads belong to both. If laws collide, valid federal law wins (**supremacy clause**).",
        "**Changing it is hard on purpose:** an amendment needs two thirds of both houses and three quarters of the states, so 38 of 50. In more than 230 years, that has worked 27 times."
      ],
      why: "When you hear \"The president should just...\" or \"The court can't...\", you'll know who is really allowed to decide.",
      example: ["**A president wants to spend money on something Congress didn't approve. Is that allowed?**", "Article I, Section 9: money may only be taken from the Treasury by law. So **Congress** holds the purse.", "The president can ask Congress, look for existing laws that allow it, or try to convince the public.", "If the president does it anyway, somebody affected can sue, and a **court** decides.", "Three branches, one question. That's how it's meant to be, and why it's slow."],
      notes: ["Slowness isn't only a mistake of the system. It was built in as protection."],
      practice: [["Who makes federal laws?", "Congress. The president signs them or vetoes them."], ["Which branch can declare a law unconstitutional?", "The judicial branch."], ["Who decides on the schools in your town?", "Mainly the state and the local school board."]],
      numbers: { task: "Calculate with the rules of the Constitution, if everybody votes.", fields: [["Votes in the House for a simple majority", "votes", 218, "More than half of 435"], ["Votes in the House to override a veto", "votes", 290, "Two thirds of 435"], ["Votes in the Senate to override a veto", "votes", 67, "Two thirds of 100, rounded up"], ["States needed for an amendment", "states", 38, "Three quarters of 50, rounded up"], ["Electoral votes needed to become president, out of 538", "votes", 270, "More than half"]], hints: ["If the result isn't a whole number, round up."], solution: "`435 / 2 = 217.5`, so 218. `290`. `66.7`, so 67. `37.5`, so 38. `269 + 1 = 270`." },
      quiz: [
        ["What are checks and balances?", "Each branch can limit the others || So nobody gets too much power.", "The budget of the government || It sounds like a bank, but it's about power.", "The number of parties || Parties aren't mentioned in the Constitution."],
        ["What is federalism?", "Sharing power between the nation and the states || Two levels, each with its own jobs.", "Rule by a single leader || That would be the opposite.", "A party || The Federalists were one, but the word means the system."],
        ["The president vetoes a bill. Is it dead?", "Not if two thirds of both houses vote for it again || That's rare.", "Yes, always || Congress can override.", "No, it becomes law after a month || Only a new vote helps."]
      ],
      exam: [
        ["How many senators does each state have?", "2", ["1", "It depends on the population", "10"], "In the House, the population counts."],
        ["Who confirms the judges of the Supreme Court?", "The Senate", ["The House", "The governors", "The voters"], "The president nominates them."],
        ["Which power belongs only to the federal government?", "Printing money", ["Running schools", "Collecting taxes", "Building roads"], "States may not make their own."]
      ],
      build: ["Who decides?", "Make a chart of your real life.", ["Write down ten things in your day that a rule decides: speed limit, school hours, food labels, minimum wage and so on", "Find out for each: town, state or federal? Which branch?", "Look up the names of the people responsible for three of them", "Draw a chart with three levels and three branches", "Mark the one you'd like to change"]]
    },
    {
      id: "gov-rights", title: "Your rights and their limits", goal: "Apply the Bill of Rights to real cases.", words: "bill of rights, first amendment, free speech, religion, due process, miranda, search and seizure, equal protection, tinker v des moines, right to counsel",
      explain: [
        "The **Bill of Rights** (1791) protects people from the **government**. It doesn't bind private people or companies. A website may delete your comment. The city may not, just because it dislikes your opinion.",
        "| Amendment | Protects |\n|---|---|\n| 1st | religion, speech, press, assembly, petition |\n| 2nd | keeping and bearing arms |\n| 4th | against unreasonable searches |\n| 5th | silence, due process, no second trial for the same thing |\n| 6th | a lawyer, a jury, a speedy trial |\n| 8th | against cruel and unusual punishment |\n| 10th | what isn't given to the federal government belongs to the states or the people |\n| 14th | equal protection, also against the states |",
        "**Freedom of religion has two sides:** the government may not set up a religion or prefer one, and it may not forbid you to practice yours. A student may pray at school. The school may not make anyone do so.",
        "**No right is without limits.** Speech doesn't cover real threats, inciting immediate violence, or damaging lies about people (defamation). But hateful or stupid opinions are mostly protected. Courts weigh right against right.",
        "**At school:** in *Tinker v. Des Moines* (1969), students were allowed to wear black armbands against the war. They don't lose their rights at the school gate, but the school may step in if lessons are seriously disturbed. It may search a bag with a reasonable suspicion.",
        "**With the police:** stay calm and polite. You may remain silent and ask for a lawyer. You may say no to a search without a warrant, but don't resist physically. Argue later, in court. Laws differ by state, and this is no legal advice."
      ],
      why: "Rights you don't know don't protect you. And if you only defend them for people you like, soon nobody has them.",
      example: ["**Case: a city forbids a small church to hand out flyers in the park. A sports club is allowed to.**", "**Which right?** 1st Amendment: speech and religion.", "**Who acts?** The city, so the government. The Constitution applies.", "**Is there a good reason?** A rule for everybody, such as \"not after 10 p.m.\", would be fine. But treating a group differently because of what it says is almost never allowed.", "**Result:** the church would probably win. The same would be true for a mosque or a club of atheists."],
      notes: ["Test yourself: would I decide the same way if my opponents were affected?"],
      practice: [["A company fires a worker because of a rude post about a customer. Does the 1st Amendment help?", "Usually not. The company isn't the government. Other laws may apply."], ["What does \"plead the Fifth\" mean?", "To refuse to testify against yourself."], ["May a public school force students to say the Pledge of Allegiance?", "No, since *West Virginia v. Barnette* in 1943."]],
      write: { task: ["**The case:** a student wears a T-shirt with a political message that annoys many. There were loud arguments at lunch, but lessons went on. The principal forbids the shirt.", "Decide as a judge in at least 90 words. Use *Tinker*."], min: 90,
        check: ["I name the right and who acts", "I explain the rule of Tinker", "I apply it to the facts", "I take the principal's reason seriously", "My verdict doesn't depend on which message it is"], hints: ["Were lessons seriously disturbed?", "Would your verdict stay the same with the opposite message?"],
        sample: "The student wins. A public school is part of the government, so the First Amendment applies. In Tinker v. Des Moines, the Supreme Court said that students keep their freedom of speech at school, unless it seriously disturbs the lessons or the rights of others. Here, there were arguments at lunch, but the lessons went on. Annoyance alone isn't enough. If it were, the school could forbid every opinion that somebody dislikes. The principal wanted to keep the peace, and that's a good goal. She could talk to both sides, send people who shout out of the room, or forbid all shirts with writing, whatever they say. If fights had broken out, or if the shirt had threatened somebody, I'd decide differently. I don't mention the message on purpose, because my verdict has to be the same for the opposite one." },
      quiz: [
        ["A social network deletes your post. Is that a violation of the 1st Amendment?", "No, it binds the government || A company may set its own rules.", "Yes, speech is speech || It matters who limits it.", "Only if you have many followers || The number doesn't matter."],
        ["Which speech is not protected?", "A real threat to hurt someone || Freedom ends there.", "An opinion most people hate || Exactly that needs protection.", "Criticism of the president || The core of free speech."],
        ["What did *Miranda v. Arizona* bring?", "Police must tell arrested people their rights before questioning || \"You have the right to remain silent...\"", "The right to vote at 18 || That's the 26th Amendment.", "Free lawyers for everyone in every case || *Gideon* gave that to the poor in serious criminal cases."]
      ],
      exam: [
        ["Which amendment protects against unreasonable searches?", "The 4th", ["The 1st", "The 6th", "The 10th"], "Normally, police need a warrant."],
        ["What does \"due process\" mean?", "The government has to follow fair rules before it takes life, liberty or property", ["A trial has to be fast", "Everybody must pay taxes", "Laws may never change"], "It's in the 5th and the 14th Amendment."],
        ["What did *Tinker v. Des Moines* decide?", "Students keep freedom of speech at school, within limits", ["Schools may ban all opinions", "Prayer is required", "Schools must be separated by race"], "As long as lessons aren't seriously disturbed."]
      ],
      build: ["The class court", "Play a case with three people or more.", ["Choose a case about rights, a real one or an invented one", "Two sides collect arguments for half an hour", "Each speaks for three minutes, then answers questions", "The judge writes a decision with reasons", "Swap sides and do it again. What changed in your thinking?"]]
    },
    {
      id: "gov-laws", title: "How laws, elections and parties work", goal: "Follow a bill to the end and explain how a president is elected.", words: "bill, congress, committee, filibuster, election, electoral college, primary, political party, lobbying, gerrymandering, media, budget",
      explain: [
        "**How a bill becomes a law:**",
        "1. A member of Congress introduces it.\n2. A **committee** examines it. Most bills end here.\n3. The House debates and votes.\n4. The Senate does the same. A **filibuster** can block most bills there unless 60 senators end the debate.\n5. If the versions differ, both have to agree on one text.\n6. The president signs it or vetoes it.",
        "**Electing a president:** in the **primaries**, the parties choose their candidates. In November, people vote. But they elect **electors**: each state has as many as it has seats in Congress. In 48 states, the winner takes all of them. **270** of 538 win. So a candidate can win with fewer votes in total, as in 2000 and 2016.",
        "**Supporters** of the Electoral College say it makes candidates care about the states, not only about large cities. **Critics** say that every vote should count the same.",
        "**Parties** aren't in the Constitution. Because in most races only the first place wins, two large ones are left. Roughly: Republicans trust markets and states more, Democrats rely more on the federal government for balance. Within both, opinions differ a lot.",
        "**Lobbying** is the attempt to influence lawmakers. Everyone may do it: oil companies, churches, unions, students. **Gerrymandering** means drawing voting districts so that one party profits. Both parties have done it.",
        "**The money:** most of the federal budget goes to Social Security, health, defense and interest on the debt."
      ],
      why: "Most bills die quietly in a committee. Whoever knows this calls before that, not afterward.",
      example: ["**Why gerrymandering works: 50 voters, 5 districts, 30 for Blue, 20 for Red**", "**Fair:** 3 districts for Blue, 2 for Red.", "**Drawn for Blue:** 6 Blue and 4 Red in each district. Blue wins **all 5**.", "**Drawn for Red:** two districts with 9 Blue and 1 Red, and three with 4 Blue and 6 Red. Red wins **3 of 5**, although it has fewer voters.", "Nobody changed a single vote. Only the lines moved."],
      notes: ["Ask of every report about polls: how many were asked, and how were they chosen? You know that from Statistics."],
      practice: [["How many electors has a state with 8 seats in the House?", "8 + 2 senators = 10"], ["Where do most bills end?", "In a committee."], ["What are primaries for?", "The parties choose their candidates."]],
      numbers: { task: "Calculate.", fields: [["Electors of a state with 27 representatives", "electors", 29, "Plus two senators"], ["Senators needed to end a filibuster", "senators", 60, "Out of 100"], ["Turnout: 156 of 240 million who may vote", "%", 65, "156 / 240"], ["A state has 16 electors, and a candidate wins it by 51% to 49%. Electors for the winner", "electors", 16, "Winner takes all"], ["Blue wins 1 district with 90%, loses 4 with 45% each (all the same size). Share of all votes for Blue", "%", 54, "(90 + 4 · 45) / 5"]], hints: ["The last one: the average of five districts."], solution: "`27 + 2 = 29`. 60. `65%`. 16. `270 / 5 = 54%`: more votes, but only one of five seats." },
      quiz: [
        ["Can someone become president with fewer votes than the opponent?", "Yes, through the Electoral College || Most recently in 2016.", "No, never || It has happened five times.", "Only if Congress agrees || Normally the electors decide."],
        ["What is lobbying?", "Trying to influence lawmakers || Legal for everybody, with rules.", "Bribery || That's a crime.", "Counting votes || That's the job of election officials."],
        ["Why are there two large parties in the US?", "Because in most elections only the first place wins || Small parties get no seats.", "The Constitution says so || It doesn't mention parties.", "Other parties are forbidden || They exist, but rarely win."]
      ],
      exam: [
        ["What happens to a bill after the House and the Senate pass the same text?", "It goes to the president", ["It goes to the Supreme Court", "It's a law at once", "The states vote on it"], "To sign or veto."],
        (r, num) => { const h = r.int(1, 50); return num(`A state has ${h} member${h > 1 ? "s" : ""} in the House. How many electors does it have?`, h + 2, [h, 2 * h + 5, h + 10], `${h} + 2 senators = ${h + 2}.`); },
        ["What is gerrymandering?", "Drawing voting districts for the advantage of a party", ["Buying votes", "A long speech in the Senate", "Counting votes twice"], "Named after Governor Gerry, whose district looked like a salamander."]
      ],
      build: ["Follow a real bill", "Watch a bill in Congress or in your state.", ["Look for a bill that matters to you on congress.gov or on the website of your state", "Read the summary and explain it in five sentences", "Find out where it is now, and who wrote it", "Collect the best argument for it and the best one against it", "Look again in a month and add what happened"]]
    },
    {
      id: "gov-participate", title: "Taking part", goal: "Know how you can influence things before you can vote, and how to disagree well.", words: "citizenship, voting, local government, city council, jury, petition, naturalization, democracy, civil discourse, school board, volunteer",
      explain: [
        "Democracy isn't only a day in November. It's a habit.",
        "**Close to home:** the city council decides on roads, police and parks, the school board on schools, the county on much of the rest. In many local elections, only one in four or fewer people vote. Your voice weighs most here.",
        "**Who may vote?** Citizens from 18. You have to register in most states, and deadlines differ. In some states, you can sign up in advance at 16 or 17. Your official state or county website tells you the rules.",
        "**Duties:** obey laws, pay taxes, serve on a jury. Men have to register with the Selective Service at 18. **Becoming a citizen** usually takes a green card, five years, a test in English and civics, and an oath.",
        "**What you can do before 18:** speak at a meeting, write letters, collect signatures, volunteer, help as an election worker (in many states from 16), start a group.",
        "**Other systems:** in a **parliamentary** democracy such as Britain or Germany, parliament elects the head of government. In an **autocracy**, one person or group rules without free elections. You recognize a democracy by fair elections, independent courts, a free press and by the losers accepting that they lost.",
        "**Disagree without despising:** ask before you answer. Repeat what you heard. Look for what you share. Attack the idea, not the person. Jesus' command to love your neighbor doesn't say \"unless they vote differently\"."
      ],
      why: "Decisions are made by those who show up. In a small town, ten polite people at a meeting can change the result.",
      example: ["**What works better with a member of the city council?**", "**A:** *You politicians don't care about us!!!*", "**B:** *My name is Lena, and I live on Oak Street. In the last year, three cyclists were hit at the crossing by the school. Please put a crosswalk with a light on the agenda for May. I've attached 60 signatures and a photo. May I speak for two minutes?*", "B says who, where, what happened, what should be done and when. It can be answered with yes."],
      notes: ["One concrete request beats ten complaints."],
      practice: [["Who decides on a new bike lane in your town?", "Usually the city council or the county."], ["Name two things you can do for your town before you're 18.", "For example speak at a meeting and volunteer."], ["What is a jury?", "Citizens who decide in a trial whether something is proven."]],
      write: { task: "Write a speech of two minutes (at least 120 words) for the city council or the school board about something you really want to change. End with a clear request.", min: 120,
        check: ["I say who I am and why it concerns me", "One problem, with at least one fact", "A solution that this board can really decide on", "I say what it costs, or who'd help", "I take one objection seriously", "The last sentence is a request that can be answered with yes"], hints: ["Does the board decide on it? Check first.", "Say it out loud with a timer."],
        sample: "Good evening. My name is Marcus, I'm sixteen, and I live on Pine Street. I'm here because of our library. It closes at five. My mother gets home at six, and I share a room with two brothers. For me and for many others, the library is the only quiet place to study, and it closes just when we need it. I counted for two weeks: on average, eleven students were still working there when the lights went out. I'm asking you to keep it open until eight on two evenings a week. I know that money is short. The director told me that it would take about six extra hours of staff per week. Our church and the parents' club have offered volunteers who would help, together with one employee. You may worry that nobody will come. So let's test it for three months and count. If there are fewer than ten people on average, close it again, and I'll come here and thank you anyway. Will you put this test on the agenda for your next meeting? Thank you." },
      quiz: [
        ["Where does a single vote usually weigh most?", "In local elections || Few take part, and the results are close.", "In the presidential election || Millions vote.", "Nowhere || Some local elections were decided by a coin toss after a tie."],
        ["How do you recognize a working democracy?", "The losers accept the result || Together with fair elections, courts and a free press.", "Everybody has the same opinion || Then something would be wrong.", "The same party always wins || That's a warning sign."],
        ["What helps most in an argument?", "Repeating what the other person means before you answer || Then they feel heard and listen better.", "Speaking louder || It closes ears.", "Listing their mistakes || They'll defend themselves instead of thinking."]
      ],
      exam: [
        ["From which age may citizens vote in federal elections?", "18", ["16", "21", "25"], "Since the 26th Amendment in 1971."],
        ["Who elects the head of government in a parliamentary system?", "The parliament", ["The courts", "The king alone", "Electors of the states"], "As in Britain or Germany."],
        ["Who usually decides on local schools?", "The school board", ["The Supreme Court", "The Senate", "The army"], "Within the laws of the state."]
      ],
      build: ["Change one thing", "This is the class project. Bring one real change into your community, or honestly try to.", ["Go to a meeting of the city council or school board, or watch one online, and take notes", "Choose a problem that this board can decide on", "Collect facts and talk to three people who are affected, and one who disagrees", "Find out who decides, by which rules, and when", "Write a proposal of one page with cost and benefit", "Bring it forward: by letter, in a talk or in a speech. Take an adult with you if you're under 18", "Write a report: what happened, what did you learn about power, and what's the next step? A no is also a result"]]
    }
  ]);
})();
