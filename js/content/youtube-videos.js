// youtube-videos.js = good videos by other people, one or two for each lesson. They are shown below step 1.
// Your own videos have their own file (lesson-videos.js), and so do the ones from Harvard (cs50-videos.js).
// A lesson that isn't in this list has a video from CS50.
//
// MAY WE DO THIS? Yes, as long as these things stay true (looked up on 2026-12-25, but not by a lawyer):
// 1. The videos play in YouTube's own player, with nothing on top of it. Never download them, never upload them again.
//    YouTube's terms say: "You may also show YouTube videos through the embeddable YouTube player." Everybody who
//    uploads a video agrees to that, and can switch it off for their own video: https://www.youtube.com/t/terms
// 2. Only take a video from the channel of the person or company who made it. Never take a copy by somebody else.
// 3. Every video shows who made it. No logos, and nothing that sounds as if the makers worked with us.
// 4. We don't earn money with them: no ads of ours on these pages, and the lessons cost nothing. Khan Academy and
//    TED-Ed allow it only that way. Before this site earns money in any way, ask the makers or take the videos out.
//    (YouTube can show its own ads in its player. We can't switch them off, and we get nothing from them.)
//    Khan Academy also wants a sentence with a link next to its videos. js/components/more-videos.js writes it.
//    https://support.khanacademy.org/hc/en-us/articles/202263034
//    https://help.ted.com/hc/en-us/articles/360005308974
// 5. No TED and TEDx talks. TED wants its own player for them and asks course sites to get a license first:
//    https://www.ted.com/about/our-organization/our-policies-terms/ted-talks-usage-policy
//    (TED-Ed, the short animations, is something else and allowed, see number 4.)
// 6. No videos "made for kids". YouTube has extra rules for those. A sign for them: their comments are switched off.
//
// HOW TO READ A VIDEO: [title, code, length, who made it]. The code is the end of its YouTube address:
//    https://www.youtube.com/watch?v=LPZh9BOjkQs   has the code   LPZh9BOjkQs
//
// HOW TO CHANGE ONE: put in the new title, code, length and maker, save, open the lesson and press play.
// If it says "Video unavailable", the maker doesn't allow it on other websites, or it's gone. Then choose another one.
// (On a test address on your own computer, such as 127.0.0.1, YouTube refuses a few videos that work on the real site.)
// index.html#/check finds lessons without a video and typing mistakes.
window.MB = window.MB || {};

// The part before the slash is the course, the part behind it is the lesson, as in the address:  #/lesson/ai-basics/prompts
MB.youtubeVideos = {
  "ai-basics/what-ai-can-do": [["Why Large Language Models Hallucinate", "cfqtFvWOfg0", "9:38", "IBM Technology"]],
  "ai-basics/how-chatbots-work": [["Large Language Models explained briefly", "LPZh9BOjkQs", "7:58", "3Blue1Brown"]],
  "ai-basics/safe-and-honest": [["ChatGPT Privacy: What Not to Share and When to Double-Check", "dfAZbuAQxi8", "1:41", "OpenAI"]],
  "ai-basics/prompts": [["What Is the 5-Step Prompt Framework and How Does It Work?", "lp-Ft3Ex5_k", "7:21", "Grow with Google"]],
  "ai-basics/follow-ups": [["Improve AI Output Through Iteration", "WsJDWifHVVo", "6:02", "Grow with Google"]],
  "ai-basics/seven-building-blocks": [["Master the Perfect ChatGPT Prompt Formula", "jC4v5AS4RIM", "8:30", "Jeff Su"]],
  "ai-basics/twelve-tips": [["Google's 9 Hour AI Prompt Engineering Course In 20 Minutes", "p09yRj47kNM", "20:17", "Tina Huang"]],
  "ai-basics/improve-any-prompt": [["Prompting 101", "ysPbXH0LpIE", "24:53", "Anthropic"]],
  "ai-basics/find-what-you-missed": [["Mastering Reverse Prompting", "2eE-yo8dFR4", "6:02", "Christopher Penn"]],
  "ai-basics/prompt-systems": [["Use AI as a Creative or Expert Partner", "RG-uvv8xqNk", "21:25", "Grow with Google"]],
  "ai-basics/creative-thinking": [["How to Master AI Powered Creativity in Just 13 Minutes", "wv779vmyPVY", "13:20", "EO, with Jeremy Utley"]],
  "ai-basics/learn-with-ai": [["Math problems with GPT-4o", "_nSmkyDNulk", "3:12", "OpenAI"]],
  "ai-basics/research-and-check": [["Check Yourself with Lateral Reading", "GoQG6Tin-1E", "13:52", "CrashCourse"]],
  "ai-basics/everyday-work": [["The 5 Step Playbook for 10x Your AI Productivity", "yMOmmnjy3sE", "24:43", "EO, with Jeremy Utley"]],
  "ai-basics/solve-a-problem": [["How to Use the 5 Whys Method", "sRr9Zic3_T8", "5:48", "Online PM Courses, Mike Clayton"]],
  "ai-basics/automation": [["4 Types of AI Agent Loops: From Human-Led to Autonomous", "4LINhsEZEDI", "9:08", "IBM Technology"]],
  "ai-basics/ai-project": [["How to Scope Your First AI Agent (So You Actually Finish It)", "gnVx8PuCS7c", "4:28", "Profound"]],

  "animation-basics/timing": [["Timing (12 Principles of Animation)", "BarOk2p38LQ", "2:43", "Alan Becker Tutorials"]],
  "animation-basics/easing": [["Slow In & Slow Out (12 Principles of Animation)", "fQBFsTqbKhY", "2:09", "Alan Becker Tutorials"]],
  "animation-basics/anticipation": [
    ["Anticipation (12 Principles of Animation)", "F8OtE60T8yU", "2:36", "Alan Becker Tutorials"],
    ["Follow Through & Overlapping Action (12 Principles of Animation)", "4OxphYV8W3E", "2:33", "Alan Becker Tutorials"]],
  "animation-basics/storyboard": [["Intro to Storyboarding", "RQsvhq28sOI", "8:23", "RocketJump Film School"]],

  "design-fundamentals/hierarchy": [["Design principles: Visual hierarchy", "qZWDJqY27bw", "6:57", "Webflow"]],
  "design-fundamentals/contrast": [["Beginning Graphic Design: Color", "_2LLXnUdUIc", "6:32", "LearnFree"]],
  "design-fundamentals/alignment": [["Beginning Graphic Design: Layout & Composition", "a5KYlHNKQB8", "5:15", "LearnFree"]],
  "design-fundamentals/type": [["Beginning Graphic Design: Typography", "sByzHoiYFX0", "6:24", "LearnFree"]],

  "speak-so-people-listen/one-message": [["Speech Purpose & Central Idea", "jsOxyci_CNM", "5:59", "COMMpadres Media"]],
  "speak-so-people-listen/openings": [["How to Start a Speech", "w82a1FT5o88", "8:47", "Conor Neill"]],
  "speak-so-people-listen/pace": [["Public Speaking Tip: The Power of the Pause", "LTwykVk4Lmw", "3:43", "Brian Tracy"]],
  "speak-so-people-listen/nerves": [["The science of stage fright (and how to overcome it)", "K93fMnFKwfI", "4:08", "TED-Ed"]],

  "business-basics/problem": [["How to Get and Evaluate Startup Ideas", "Th8JoIan4dg", "32:22", "Y Combinator"]],
  "business-basics/customers": [["How To Talk To Users", "z1iF1c8w5Lg", "17:31", "Y Combinator"]],
  "business-basics/profit": [["How Do You Price a Product or Service? Costs and Markup", "-rqfL2guJ3s", "3:14", "Xero"]],
  "business-basics/break-even": [
    ["Calculating the Break Even Point", "Nw2IioaF6Lc", "7:14", "Edspira"],
    ["How to Pitch Your Startup", "17XZGUX_9iM", "27:47", "Y Combinator"]],

  "content-production/cut-with-a-reason": [["Cuts & Transitions 101", "OAH0MoAv2CI", "11:41", "RocketJump Film School"]],
  "content-production/sound-captions-export": [
    ["Mixing audio levels and Best Practices", "TFfn9reGSew", "7:36", "LensProToGo"],
    ["How to Create and Edit Captions and Subtitles in YouTube", "RrlBcbPrrnA", "6:12", "Howfinity"]],
  "content-production/edit-images": [["Adobe Photoshop: Layer Masks Explained in 7 Minutes", "fE1_nHllIp8", "7:00", "Adobe Live, with Jesús Ramirez"]],
  "content-production/clean-audio": [["5 Steps to Improve Your Voiceover in Audacity", "Rj7sbBng-T8", "6:09", "Serge Morgotch"]],
  "content-production/edit-text": [["How Do You Revise and Edit Your Writing?", "V_FwtvsUXA0", "2:27", "Purdue OWL"]],

  "financial-literacy/money-purpose": [["The SMART way to reach your financial goals", "_X7g44_G4xc", "1:45", "Bread Financial"]],
  "financial-literacy/net-worth": [["What is net worth?", "CZehGcN4Stg", "5:51", "Khan Academy"]],
  "financial-literacy/cash-flow": [["Budget example", "qQLLDPAEzT0", "5:45", "Khan Academy"]],
  "financial-literacy/budget": [["You Aren't Using These Sneaky Budget Tricks", "2yWDKDm-ZD8", "11:07", "Two Cents (PBS)"]],
  "financial-literacy/paycheck": [["How to Read Your Paycheck", "EnnKvKB32aM", "3:49", "Get Schooled"]],
  "financial-literacy/tax-brackets": [["How tax brackets actually work", "VJhsjUPDulw", "2:48", "Vox"]],
  "financial-literacy/tax-return": [
    ["What are tax forms? (Part 1)", "boklbFhF8l8", "4:53", "Khan Academy"],
    ["Real world: A Taxing Time", "ZB7jJCdfQX8", "6:32", "Khan Academy"]],
  "financial-literacy/job-offers": [["What is total compensation?", "yCiu2Y3Foow", "2:55", "Khan Academy"]],
  "financial-literacy/bank-accounts": [["Managing your bank account", "lRajjjXJVL8", "4:35", "Khan Academy"]],
  "financial-literacy/compound-interest": [["Compound interest introduction", "Rm6UdfRs3gw", "6:38", "Khan Academy"]],
  "financial-literacy/emergency-fund": [["Why You NEED an Emergency Fund!", "vftjBTjFlzI", "7:05", "Two Cents (PBS)"]],
  "financial-literacy/saving-goals": [["Sinking Funds Explained: What They Are and How They Work", "AYVdIEQ2WPA", "4:48", "Clever Girl Finance"]],
  "financial-literacy/credit-score": [["What Goes Into Your Credit Score?", "ozbGWLtZdoY", "4:54", "Two Cents (PBS)"]],
  "financial-literacy/credit-cards": [["Minimum Payments on Credit Cards", "X-0w2i46flg", "1:20", "Federal Trade Commission"]],
  "financial-literacy/loans": [
    ["Annual Percentage Rate (APR) and effective APR", "RuPMsK0mQC8", "7:12", "Khan Academy"],
    ["Real world: Predatory lending", "FOrLCuOJpDg", "7:08", "Khan Academy"]],
  "financial-literacy/debt-plan": [["Snowball vs. Avalanche: Which Debt-Payoff Strategy Is Best?", "kNQAXUeDS6c", "3:26", "The Wealthy Barber"]],
  "financial-literacy/insurance-basics": [["Health Insurance Explained: The YouToons Have It Covered", "-58VD3z7ZiQ", "5:24", "KFF"]],
  "financial-literacy/insurance-plan": [["Real world: Insurance and You", "SKM7SdAQ3lg", "6:54", "Khan Academy"]],
  "financial-literacy/smart-buying": [["5 sneaky ways stores get you to spend more", "a_4eFB8pPwI", "6:22", "TED-Ed"]],
  "financial-literacy/investing-basics": [
    ["Saving and investing", "jhvCc5tKAno", "2:38", "Khan Academy"],
    ["How does the stock market work?", "p7HKvqRI_Bo", "4:30", "TED-Ed"]],
  "financial-literacy/index-funds": [
    ["Index Funds Explained", "ipuv-SrBz1U", "3:52", "TD Direct Investing"],
    ["Fees: How Investments Cost You", "SQGddlVn8iI", "8:20", "The Plain Bagel"]],
  "financial-literacy/retirement-accounts": [["How retirement accounts are taxed", "PTHVBC9vEuI", "3:02", "Principal Financial Group"]],
  "financial-literacy/speculation": [["Investing STILL Won't Make You Rich (Probably)", "H5jPJQ5cVGU", "14:43", "The Plain Bagel"]],
  "financial-literacy/investing-plan": [["Investing: 5 Steps for Getting Started", "T1cqSZUviiQ", "8:49", "The Plain Bagel"]],
  "financial-literacy/car": [["The Real Cost of a New Car: Use This Tool Before You Buy", "4AJ1hGWpbb8", "5:32", "Clark Howard"]],
  "financial-literacy/home": [["Renting versus buying a home", "JNL6f1xkie4", "11:38", "Khan Academy"]],
  "financial-literacy/education": [["Education as an investment", "SAjZj3ZwebA", "6:15", "Khan Academy"]],
  "financial-literacy/money-together": [["Should You Combine Finances?", "mhzBy-xAE6c", "6:03", "Two Cents (PBS)"]],
  "financial-literacy/money-system": [["5 Effective Ways to Automate Your Finances", "SNGG3Cf7NzQ", "18:16", "Lissa Lumutenga, CFP®"]],
  "financial-literacy/monthly-close": [["What I Do With My Budget at the End of the Month", "Me8n0fhZq2M", "9:59", "Kelly Anne Smith"]],
  "financial-literacy/stress-test": [["Are You Ready for a Recession?", "oFAmQW3bx-Y", "8:16", "Two Cents (PBS)"]],
  "financial-literacy/future-and-advisors": [["How to Choose a Trusted Financial Advisor", "B6uapagTtZw", "6:24", "The Money Guy Show"]],

  "electronics/circuit": [["How Electricity Works", "mc979OhitAg", "10:11", "The Engineering Mindset"]],
  "electronics/volts-amps-ohms": [["Ohm's Law Explained", "HsLLq6Rm5tU", "10:00", "The Engineering Mindset"]],
  "electronics/power-ac-dc": [["Difference between AC and DC Current Explained", "vN9aR2wKv0U", "4:23", "AddOhms"]],
  "electronics/read-schematics": [["Collin's Lab: Schematics", "9cps7Q_IrX0", "6:10", "Make:"]],
  "electronics/parts-and-bench": [["A simple guide to electronic components", "6Maq5IyHSuc", "38:06", "bigclivedotcom"]],
  "electronics/engineering-loop": [["STEMonstrations: Engineering Design Process", "IbbxjA5e2hw", "5:45", "NASA"]],
  "electronics/resistors": [["How Resistors Work", "DYcLFHgVCn0", "28:23", "The Engineering Mindset"]],
  "electronics/diodes-leds": [["Diodes Explained", "Fwj_d3uO5g8", "11:32", "The Engineering Mindset"]],
  "electronics/capacitors": [["Capacitors Explained", "X4EUwTwZ110", "8:42", "The Engineering Mindset"]],
  "electronics/switches-coils-relays": [["How Relays Work", "n594CkrP6xE", "14:02", "The Engineering Mindset"]],
  "electronics/transistors": [["Transistor (BJT) as a Switch", "WRm2oUw4owE", "6:05", "GreatScott!"]],
  "electronics/sensors": [["How to Use a Photoresistor (Light Sensor) with Arduino", "XwJQJnY6iUs", "7:23", "Science Buddies"]],
  "electronics/ics-datasheets": [["How To Read A Datasheet", "v2d5H5k_SAc", "11:15", "DigiKey, with Becky Stern"]],
  "electronics/series-parallel": [["Series and Parallel Circuits", "x2EuYqj_0Uk", "8:05", "Bozeman Science"]],
  "electronics/kirchhoff": [["Electric Circuits: The Loop and Junction Rule", "BVWo6_CQXXg", "13:23", "Dot Physics"]],
  "electronics/circuit-analysis": [["Thevenin's Theorem", "zTDgziJC-q8", "9:23", "The Organic Chemistry Tutor"]],
  "electronics/breadboard": [["How to Use a Breadboard", "6WReFkfrUIk", "12:21", "Science Buddies"]],
  "electronics/multimeter": [["How to Use a Multimeter", "SLkPtmnglOI", "10:33", "SparkFun Electronics"]],
  "electronics/simulation": [["Introduction to the Falstad Circuit Simulator", "sioKYVB12sw", "12:39", "Tim Helland"]],
  "electronics/design-a-circuit": [["Worst Case, Monte Carlo and Gaussian circuit analysis with LTspice", "NdGqboW2VcY", "9:54", "FesZ Electronics"]],
  "electronics/first-microcontroller": [["You can learn Arduino in 15 minutes", "nL34zDTPkcs", "16:34", "Afrotechmods"]],
  "electronics/digital-inputs": [["How to Use a Button with an Arduino", "yBgMJssXqHY", "20:57", "Science Buddies"]],
  "electronics/analog-pwm": [["What is PWM? Pulse Width Modulation tutorial", "YmPziPfaByw", "3:07", "Afrotechmods"]],
  "electronics/read-sensors": [["How To Make a Temperature Sensor With the Arduino and a Thermistor", "-_XkGju35MI", "6:36", "Circuit Basics"]],
  "electronics/drive-loads": [["Transistor (MOSFET) as a Switch", "o4_NeqlJgOs", "6:22", "GreatScott!"]],
  "electronics/no-delay": [
    ["Walk away from delay: Arduino tutorial on using millis", "H03AZYivxCQ", "3:47", "talofer99"],
    ["How to Use Millis to Master Arduino Multi-tasking", "_WSDLt24XQ0", "50:17", "Rachel De Barros"]],
  "electronics/power-regulation": [["Voltage regulator tutorial & USB gadget charger circuit", "GSzVs7_aW-Y", "6:28", "Afrotechmods"]],
  "electronics/signals-filters": [["Passive RC low pass filter tutorial", "OBM5T5_kgdI", "8:33", "Afrotechmods"]],
  "electronics/uart": [["Understanding UART", "sTHckUyxwp8", "6:11", "Rohde & Schwarz"]],
  "electronics/i2c-spi": [["How I2C Communication Works and How To Use It with Arduino", "6IAkYpmA1DQ", "9:57", "How To Mechatronics"]],
  "electronics/protection": [["How to protect circuits from reversed voltage polarity", "IrB-FPcv1Dc", "6:46", "Afrotechmods"]],
  "electronics/soldering": [["Soldering Tutorial for Beginners: Five Easy Steps", "Qps9woUGkvI", "3:57", "oneTesla"]],
  "electronics/hardware-debugging": [["How to Debug a Circuit", "9GLaU-BCEQM", "5:33", "Science Buddies"]],
  "electronics/pcb-design": [["From Idea to Schematic to PCB: How to do it easily", "35YuILUlfGs", "11:05", "GreatScott!"]],
  "electronics/motors-drivers": [["Arduino DC Motor Control Tutorial: L298N, H-Bridge and PWM", "I7IFsQ4tQU8", "9:59", "How To Mechatronics"]],
  "electronics/robot-sensors": [["Ultrasonic Sensor HC-SR04 and Arduino Tutorial", "ZejQOX69K5M", "5:16", "How To Mechatronics"]],
  "electronics/control-loops": [["What Is PID Control?", "wkfEZmsQqiA", "11:42", "MATLAB"]],
  "electronics/embedded-programming": [
    ["Principle of a Finite State Machine", "vrUJrG6xzr4", "2:56", "Sylvester Solutions"],
    ["Arduino Traffic Light: From Code to Control", "4W3QuX5cOK8", "5:43", "Re:Engineered"]],
  "electronics/automation": [["Automatic Plant Watering with Arduino", "ojhrVsBs0nM", "8:26", "Science Buddies"]],
  "electronics/integrate-robot": [["Obstacle Avoiding Robot Car Using An Arduino", "nUas-A0THDo", "10:40", "Michael Klements"]],
  "electronics/system-architecture": [["What Is Systems Engineering?", "pSfZutP9H-U", "15:36", "MATLAB"]],
  "electronics/embedded-systems": [["AVR Insights: AVR Memories", "ZeY6BKqIZGk", "2:20", "Microchip Technology"]],
  "electronics/battery-devices": [["Low Power Arduino! Deep Sleep Tutorial", "urLSDi7SD8M", "24:14", "Kevin Darrah"]],
  "electronics/wireless": [["WiFi vs Zigbee vs LoRa: Which Wireless Tech is Best for You?", "ezXUi0qg_K4", "10:56", "Gabor Makes"]],
  "electronics/iot-systems": [["What is MQTT and How It Works", "EIxdz-2rhLs", "4:05", "Rui Santos"]],
  "electronics/pcb-architecture": [["Ground Balance, PCB Design Best Practices, and Common Pitfalls", "DcninUyq0Pw", "13:08", "Sierra Circuits, with Rick Hartley"]],
  "electronics/prototyping": [["EVT DVT PVT Explained: How Many Units to Build and What to Prove", "xhTppltlP7Y", "6:23", "LA New Product Development Team"]],
  "electronics/reliability-testing": [["What Is Failure Mode and Effects Analysis (FMEA)?", "WXqsNNrFMY8", "5:51", "MATLAB"]],

  "elevator-mechanics/numbers": [
    ["Introduction to order of operations", "ClYdw4d4OmA", "9:40", "Khan Academy"],
    ["Adding and Subtracting Integers Using a Simple Method", "jVvvUiExjes", "12:54", "The Organic Chemistry Tutor"]],
  "elevator-mechanics/fractions-decimals": [["Adding and Subtracting Fractions with Unlike Denominators", "mzHNameg1zE", "6:08", "Mashup Math"]],
  "elevator-mechanics/percent-ratio": [["Percent of a number: 3 easy methods", "6t3BXCzCyCA", "8:32", "MooMooMath and Science"]],
  "elevator-mechanics/equations": [["Multi-Step Equations", "p9KxtRgfVvs", "10:48", "TabletClass Math"]],
  "elevator-mechanics/formulas": [["Literal Equations: Solving for a Variable", "GgCk-1C-EQI", "4:55", "Mario's Math Tutoring"]],
  "elevator-mechanics/powers": [["Exponent Rules and Scientific Notation", "kmNFw-HZAng", "23:27", "Marisa May"]],
  "elevator-mechanics/systems-functions": [["Solving Systems of Equations by Elimination and Substitution", "oKqtgz2eo-Y", "10:27", "The Organic Chemistry Tutor"]],
  "elevator-mechanics/geometry": [["Volume and Surface Area of a Cylinder", "aEpkAtf2L54", "11:14", "The Organic Chemistry Tutor"]],
  "elevator-mechanics/trigonometry": [["Basic Trigonometry: Sin Cos Tan", "bSM7RNSbWhM", "12:25", "NancyPi"]],
  "elevator-mechanics/applied-math": [["How to Read an Inch Ruler or Tape Measure", "RQOBkOJQFwE", "6:19", "WeldNotes"]],
  "elevator-mechanics/physics": [["Kinetic Energy, Work, and Power", "hY6Tn_dwUGU", "7:49", "The Physics Universe"]],
  "elevator-mechanics/levers-pulleys": [
    ["Understanding Pulleys", "su1SxFrGGaU", "7:18", "iPREP"],
    ["Hydraulics Basics: How a Hydraulic System Actually Works", "AvbwbwA5cns", "3:14", "e - MIND"]],
  "elevator-mechanics/gears-torque": [["Never be confused by gear ratios again", "txQs3x-UN34", "8:06", "driving 4 answers"]],
  "elevator-mechanics/motors": [["Induction Motor Explained", "EWZkFX48vu0", "4:42", "Engineering Explained"]],
  "elevator-mechanics/mechanical-reasoning": [["Mechanical Aptitude Tests: Questions and Answers", "RPvwCpaChUA", "8:37", "CareerVidz"]],
  "elevator-mechanics/tools-measuring": [["Exploring Basic Hand Tools", "5b5UaXjFBZs", "13:08", "Wm.T.Spaeder"]],
  "elevator-mechanics/electricity": [["How Electricity Works", "mc979OhitAg", "10:11", "The Engineering Mindset"]],
  "elevator-mechanics/ohms-law": [["Ohm's Law Explained", "HsLLq6Rm5tU", "10:00", "The Engineering Mindset"]],
  "elevator-mechanics/series-parallel": [["Series and Parallel Circuits", "x2EuYqj_0Uk", "8:05", "Bozeman Science"]],
  "elevator-mechanics/combination-circuits": [["How to Combine Resistors with both Series and Parallel", "mKV4xE9OhUw", "8:39", "Dan the Tutor"]],
  "elevator-mechanics/electrical-components": [
    ["How Relays Work", "n594CkrP6xE", "14:02", "The Engineering Mindset"],
    ["What is a Contactor?", "08ozhRb7HEU", "9:47", "RealPars"]],
  "elevator-mechanics/electrical-drawings": [["How to Read Electrical Diagrams", "GHhcyH99inE", "10:54", "Upmation"]],
  "elevator-mechanics/electronics-basics": [
    ["Diodes Explained", "Fwj_d3uO5g8", "11:32", "The Engineering Mindset"],
    ["Transistor (BJT) as a Switch", "WRm2oUw4owE", "6:05", "GreatScott!"]],
  "elevator-mechanics/sensors": [["Inductive, Capacitive and Photoelectric Sensors Explained", "j2wKUtIiz_I", "4:22", "Engineering Easy"]],
  "elevator-mechanics/control-electronics": [["Understanding Logic Gates", "INEtYZqtjTo", "7:28", "Spanning Tree"]],
  "elevator-mechanics/electronic-troubleshooting": [["How to Use a Multimeter", "SLkPtmnglOI", "10:33", "SparkFun Electronics"]],
  "elevator-mechanics/automation": [["Industrial Automation Control Systems 101", "ofvYvwBkGyY", "9:32", "RealPars"]],
  "elevator-mechanics/plc": [
    ["What is Ladder Logic?", "Q4g2o4nTJqI", "1:30", "RealPars"],
    ["Ladder Logic Tutorial for Beginners: Basic PLC Instructions", "v5rTUwdDmqw", "5:57", "PLC Academy"]],
  "elevator-mechanics/control-logic": [
    ["Principle of a Finite State Machine", "vrUJrG6xzr4", "2:56", "Sylvester Solutions"],
    ["PLC Ladder Logic Latching Circuit for Beginners", "O6J20A_3bdI", "4:39", "Shane Welcher SR"]],
  "elevator-mechanics/programming": [["How to Write a While Loop and If Statement in Python", "km7S2yxl1Ac", "12:29", "Joe Lapsansky"]],
  "elevator-mechanics/elevator-types": [
    ["How Does an Elevator Work?", "rKp4pe92ljg", "11:33", "Jared Owen"],
    ["Types of Elevators: Hydraulic, Traction, and MRL Explained", "X8sKAAjP714", "24:17", "Young Architect"]],
  "elevator-mechanics/hoistway-car": [["What Is an Elevator Shaft? Structure, Components, Pit, Overhead", "fJ2_Oh4r-GQ", "5:49", "EKCNE"]],
  "elevator-mechanics/doors-signals": [["Elevator Door Operator", "VGaqNfzvf4A", "1:28", "SAFE ELEVATOR"]],
  "elevator-mechanics/elevator-control": [["The Science Behind Elevators", "xOayymoIl8U", "4:31", "Spanning Tree"]],
  "elevator-mechanics/elevator-safety": [["What Is an Overspeed Governor?", "yEnuCG3IOHA", "7:25", "VISUAL ELEVATORS"]],
  "elevator-mechanics/codes-safety": [
    ["The Six Steps of a Lockout Tagout Procedure", "llakj9-maBE", "3:21", "XO Safety"],
    ["Construction Safety: Focus Four", "9jlZEQuVTAM", "3:23", "Tri-North Builders"]],
  "elevator-mechanics/blueprints": [
    ["Plans, Elevations, Sections and Details", "GiAhzL2BSKA", "6:09", "Compass&Square"],
    ["Understanding Engineering Drawings", "ht9GwXQMgpo", "22:34", "The Efficient Engineer"]],
  "elevator-mechanics/documentation": [["How Good Documentation Will Make You a Better Technician", "WPi0_fu-Hhg", "18:39", "HumbleMechanic"]],
  "elevator-mechanics/diagnostic-thinking": [["5 Whys: a simple method for root cause analysis", "JLDKPj1TG1k", "4:00", "iProcess Consulting"]],
  "elevator-mechanics/fault-recognition": [["Vibration Analysis for Beginners", "BPMjYJ_HoWk", "9:10", "ADASH"]],
  "elevator-mechanics/technical-problem-solving": [["Electrical Troubleshooting Basics", "zdrUX6_LGmE", "5:22", "RSP Supply"]],
  "elevator-mechanics/aptitude-math-mechanical": [["Mechanical Pulleys, Gears and Levers: Simple Examples", "ohLbU-zscc8", "4:34", "Fire Recruitment Australia"]],
  "elevator-mechanics/aptitude-reading-space": [
    ["Top 10 Tips for the SAT Reading Section", "fSJ28iZ9AwI", "7:25", "Magoosh"],
    ["7 Spatial Reasoning Test Questions, Answers and Tips", "FiMKdjEifUU", "11:01", "CareerVidz"]],
  "elevator-mechanics/application": [
    ["Learning by Doing: NEIEP and the Apprentice-Mechanic Partnership", "zbWXrCHU7Sc", "1:52", "ElevatorInfo"],
    ["STAR Interview Method Explained", "dWK26jZgsM8", "8:56", "EPM"]],
  "elevator-mechanics/readiness": [["Retrieval Practice: Spaced Repetition", "nuqWGfcBd6s", "5:41", "AAMC"]]
};

// A sentence below the videos of a whole course. Leave a course out if it doesn't need one.
MB.youtubeNotes = {
  "ai-basics": "AI tools change fast, so buttons and names in a video can look different today.",
  "financial-literacy": "A video can be a few years old or come from another country. For tax rates and limits, use the numbers in the lesson.",
  "electronics": "Some videos show wall power. Only watch that, and never copy it. In this course you work with batteries and USB.",
  "elevator-mechanics": "Some videos show wall power, machines or elevator equipment from the inside. Only watch that, and never copy it. That work is for trained people with a license."
};
