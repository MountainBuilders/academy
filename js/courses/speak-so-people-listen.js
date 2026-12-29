// speak-so-people-listen.js = a course about short talks, videos and presentations.
// What every part of a lesson means is explained in README.md, under "Add a course".
// speaking: true shows how long a text takes when it is spoken (130 words per minute).
(() => {
  MB.addCourse({
    id: "speak-so-people-listen",
    category: "public-communication",
    title: "Speak So People Listen",
    summary: "Prepare a short talk or video that people remember. You find your message, write a strong opening, control your pace and practice with real listeners.",
    level: "Beginner",
    objectives: [
      "Put your message into one clear sentence",
      "Open with something people want to follow, and end on purpose",
      "Work out how many words fit into your time",
      "Use pauses, and slow down when you're nervous",
      "Answer questions, including those you can't answer"
    ],
    modules: [
      {
        title: "Prepare",
        lessons: [
          // ------------------------------------------------------------ LESSON 1
          {
            id: "one-message",
            title: "One message",
            goal: "Say in one sentence what people should remember.",
            minutes: 25,
            words: ["message", "topic", "talk", "speech", "outline", "plan", "audience", "listeners", "presentation"],
            explain: [
              "After a talk, people remember one or two things. Decide beforehand which ones, or chance will decide for you.",
              "A topic is not a message yet. *Recycling* is a topic. *Our school should collect bottles, because the deposit would pay for the class trip* is a **message**. It is a full sentence, and somebody could disagree with it.",
              "Think about your listeners before you write anything. What do they already know? What do they care about? What should they think or do afterwards?",
              "Build everything around the message: an opening, two or three points that support it, and an ending. If a point doesn't support it, leave it out, even if it is your favorite.",
              "Say the message near the beginning and again at the end. In between, people forget it faster than you expect."
            ],
            demo: {
              before: {
                title: "A topic",
                text: [
                  "**Title:** Sleep",
                  "- What is sleep?\n- The phases of sleep\n- Animals and sleep\n- Dreams\n- Sleep at school age",
                  "Everything here is about sleep. But what should I do now? After five points, nobody knows what the talk wanted from them."
                ]
              },
              after: {
                title: "A message",
                text: [
                  "**Message:** Put your phone in another room tonight, and you'll sleep longer.",
                  "- How much sleep we need, and how much we get\n- What the phone beside the bed does to us\n- Three things that make it easier to leave it outside",
                  "Each point answers the question that the one before it raises. Animals and dreams are gone."
                ]
              },
              notes: [
                "The message names an action and a reason.",
                "Dreams are a good topic for another talk. Here they would only take time away from the point.",
                "You can check every sentence you write: does it help somebody put the phone in another room?"
              ]
            },
            practice: {
              text: "Turn the topic *climbing* into a plan for a 2-minute talk. Write your own answer first. If you have a hobby you know better, take that.",
              steps: [
                { task: "Who is listening? Choose a real group.", answer: "For example: my class. Most of them have never climbed, and some are afraid of heights." },
                { task: "What should they do or think afterwards?", answer: "For example: they should come to the beginners' evening on Thursday." },
                { task: "Write the message in one sentence, with a reason.", answer: "For example: *Come climbing on Thursday, because being a little afraid is exactly what makes it fun.*" },
                { task: "Find three points that support it. Imagine a listener who asks: why should I believe that?", answer: "For example: 1. I was afraid too, and this is what my first evening was like. 2. The rope holds you, and two people check it. 3. After 20 minutes, most beginners don't want to come down." },
                { task: "Read your points again. Which one could you leave out without anybody noticing?", answer: "If there is one, cut it. In two minutes, two strong points are better than four short ones." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Plan a 2-minute talk or video about something you care about. Write down:",
                "- who listens\n- what they should do or think afterwards\n- your message in one full sentence\n- two or three points that support it\n- one thing you know about the topic and leave out on purpose"
              ],
              minWords: 60,
              checklist: [
                "My message is a full sentence, and somebody could disagree with it",
                "I named a real group of listeners",
                "Every point gives a reason to believe the message",
                "I left something out that I like but that doesn't help",
                "I can say the message from memory"
              ],
              hints: [
                "No topic yet? Think of something you have explained to a friend more than once, or something that bothers you at school.",
                "Write *because* into your message. What comes after it often gives you the first point."
              ],
              sample: [
                "**Listeners:** the parents of our football team.\n**Afterwards:** two of them offer to drive to away games.\n**Message:** If two more parents drive, every child can play in every away game.",
                "1. In spring, four children stayed at home three times because there was no seat for them.\n2. It is one Saturday a month, and we send the dates two months ahead.\n3. Parents who already drive say that they know the team much better now.",
                "**Left out:** how the season went and who scored the most goals. I'd love to talk about it, but it doesn't bring us a driver."
              ]
            },
            quiz: [
              {
                ask: "Which of these is a message?",
                options: [
                  { text: "The history of our town", why: "That is a topic. What about its history should people remember?" },
                  { text: "Our old mill should become a library, because we have no place to study", right: true, why: "It is a full sentence with a reason, and somebody could disagree." },
                  { text: "Libraries", why: "That is one word. Nobody knows what you want to say about them." }
                ]
              },
              {
                ask: "You found a funny story that has little to do with your message. What do you do with it?",
                options: [
                  { text: "Use it as the opening, because people like to laugh", why: "They would laugh and then wonder what it was for." },
                  { text: "Leave it out", right: true, why: "Keep it for another talk. Time is short, and everything should lead to the message." },
                  { text: "Put it at the end as a surprise", why: "The end is what people remember best. It should be your message." }
                ]
              },
              {
                ask: "Why think about the listeners first?",
                options: [
                  { text: "It decides which reasons will convince them", right: true, why: "Parents, classmates and teachers care about different things, even when the message is the same." },
                  { text: "So you can tell them what they already know", why: "The opposite is true: then you know what you can leave out." },
                  { text: "It isn't necessary if the topic is good", why: "A good topic can still miss people if it isn't clear what it has to do with them." }
                ]
              }
            ],
            project: {
              title: "A two-minute talk",
              brief: ["Prepare a talk of two minutes with one message, and give it to at least one person. A video message is fine too."],
              steps: [
                "Take the plan from your exercise, or make a new one.",
                "Write one keyword card for the opening, one for each point and one for the ending.",
                "Say the whole talk aloud once, without stopping, even if it's bumpy.",
                "Measure the time. Cut a point if it takes longer than two minutes.",
                "Practice it three times, standing up.",
                "Give the talk. Then ask your listener: what was my message?",
                "Compare the answer with your sentence. If they are different, write down why."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 2
          {
            id: "openings",
            title: "Open and close well",
            goal: "Win attention in the first seconds and end on purpose.",
            minutes: 30,
            words: ["opening", "ending", "start", "begin", "close", "attention", "hook", "introduction", "first sentence", "talk", "presentation"],
            explain: [
              "In the first seconds, everybody is quiet and looks at you. *Hello, my name is Sam, and today I'm going to talk about sleep* uses up this moment without giving people a reason to listen.",
              "These openings give them one:",
              "- a short scene: *Last night at 2 am, I was watching a video about otters.*\n- a question they can really answer: *Who had their phone in bed last night?*\n- a number that surprises them, with its source\n- an object they can see",
              "Get from there to your message in a few sentences. An opening that has nothing to do with the topic only confuses people.",
              "The ending needs just as much care. Say the message again in fresh words, tell people what they can do now, and stop. *So, yeah, that's it* takes the strength out of everything before it.",
              "Learn your first and your last sentence by heart. The first one carries you through the most nervous moment, and the last one tells you when to stop."
            ],
            demo: {
              before: {
                title: "Uses up the moment",
                text: [
                  "> Hi, um, I'm Sam. So, today I want to talk about sleep. It's a really interesting topic, I think. First I'll say something about how much sleep we need, then about phones, and then I'll give some tips.",
                  "More than fifteen seconds are gone. We know the order of the talk, but nothing about sleep."
                ]
              },
              after: {
                title: "Gives a reason to listen",
                text: [
                  "> Last night at 2 am, I was watching a video about otters. I had a math test today. *(pause)* The otters didn't help. Many of us sleep less than we need, and one reason often lies right beside the bed: the phone. I want to show you how one small change got me an hour more sleep.",
                  "This takes about 25 seconds. We have a picture in our heads, we know the topic, and we want to hear about the change."
                ]
              },
              notes: [
                "The scene is small and true. It doesn't need to be dramatic.",
                "The pause gives people time to smile.",
                "The last sentence promises something, so people wait for it.",
                "Sam's name is missing. If nobody knows you, say your name after the first sentences."
              ]
            },
            practice: {
              text: "Improve this opening together: *Hello, I'm Rana, and my presentation is about bees.* Her message is: *Plant one flower pot for bees on your balcony.*",
              steps: [
                { task: "Write an opening with a question that everybody can answer by raising a hand.", answer: "For example: *Who has eaten an apple this week? Bees helped to make it.* Now the bees have something to do with every person in the room." },
                { task: "Write an opening with a short scene. Where are you, and what happens?", answer: "For example: *It's Tuesday, I'm eating breakfast on the balcony, and a bee lands on my jam. It sits there for a whole minute, because there is nothing else for it on our street.*" },
                { task: "Lead from the scene to the message, in one or two sentences.", answer: "For example: *That was the day I bought a flower pot. I'd like each of you to do the same, and I'll show you that it costs less than a pizza.*" },
                { task: "Now the ending. Come back to your scene and say what people can do.", answer: "For example: *This morning there were five bees on my balcony, and none of them wanted my jam. The seeds are on the table by the door. Take one bag each.*" },
                { task: "Read the opening and the ending aloud, one right after the other. Do they belong to the same talk?", answer: "They should. If the ending answers the opening, listeners feel that the talk is complete." }
              ]
            },
            exercise: {
              kind: "written",
              speaking: true,
              task: [
                "Write the first 20 to 30 seconds of your talk, word for word, and then the last two sentences. Use [the talk from lesson 1](#/lesson/speak-so-people-listen/one-message/6) or a new one.",
                "Read it aloud before you finish. Written sentences are often too long to speak."
              ],
              minWords: 50,
              checklist: [
                "The first sentence isn't my name or \"today I'm going to talk about\"",
                "I get to my message within a few sentences",
                "If I use a number, I say where it comes from",
                "The ending says what people can do now",
                "I read it aloud, and no sentence made me run out of breath"
              ],
              hints: [
                "Think of the moment when the topic first mattered to you. Where were you, and what did you see? That can be your first sentence.",
                "Write the ending first: what should people do tomorrow? Then look for an opening that leads there."
              ],
              sample: [
                "**Opening:** In my jacket I have a list of four names. *(take it out)* These four children stayed at home three times this spring. They weren't sick. There was no seat in a car for them. I'm Ivo, I train the team, and I need two of you on one Saturday a month.",
                "**Ending:** If two more parents drive, I can throw this list away. The dates are here at the front, and a pen is right beside them."
              ]
            },
            quiz: [
              {
                ask: "Which opening makes people curious?",
                options: [
                  { text: "Good morning, I'm Lee, and I'll be talking about our recycling project today", why: "Polite, but it gives nobody a reason to listen yet." },
                  { text: "This bag holds everything our class threw away yesterday. Guess how many bottles are in it", right: true, why: "People see something, want to know the answer, and are already in the topic." },
                  { text: "Sorry, I'm not very good at presentations", why: "Now everybody is looking for mistakes. Leave out the apology." }
                ]
              },
              {
                ask: "What should happen in the last sentence?",
                options: [
                  { text: "It repeats the message or says what to do now", right: true, why: "This is what people take home with them." },
                  { text: "It adds one more point you had forgotten", why: "Then people leave with something that has no explanation." },
                  { text: "It says that you have run out of time", why: "That is about you. Keep the last sentence for your listeners." }
                ]
              },
              {
                ask: "Why learn the first sentence by heart?",
                options: [
                  { text: "You're most nervous at the beginning, and then you don't have to search for words", right: true, why: "Once the first sentence is out, the second is much easier." },
                  { text: "You should learn the whole talk by heart", why: "That often sounds recited, and one forgotten word can throw you off. Keywords are enough for the middle." },
                  { text: "It makes the talk shorter", why: "It doesn't change the length. It changes how safely you begin." }
                ]
              }
            ],
            project: {
              title: "Three openings, one winner",
              brief: ["Record three different openings for the same talk and let other people choose."],
              steps: [
                "Choose a talk with a clear message.",
                "Write a scene, a question and a surprising number or object. Check the number in a reliable source.",
                "Record all three with your phone, each no longer than 30 seconds.",
                "Listen once without looking at the picture. Where do you sound bored or rushed?",
                "Play them to three people and ask: which talk do you want to hear more of?",
                "Take the winner and rewrite its weakest sentence.",
                "Record it again. Keep both versions, so you can hear the difference."
              ]
            }
          }
        ]
      },
      {
        title: "Deliver",
        lessons: [
          // ------------------------------------------------------------ LESSON 3
          {
            id: "pace",
            title: "Pace and pauses",
            goal: "Work out how many words fit, and leave room to breathe.",
            minutes: 30,
            words: ["pace", "speed", "pause", "slow", "fast", "minutes", "wpm", "voice", "loud", "long"],
            explain: [
              "Nervous people often talk faster, and they don't notice it. Listeners hear your words for the first time, so they need more time than you do.",
              "Speaking speed is measured in **words per minute**. For a talk, 120 to 150 is comfortable for most listeners. To find your own speed, divide the number of words by the minutes.",
              "Turn it around and you know how long your text may be: minutes × words per minute = words. For 3 minutes at 130 words per minute, that is 390 words.",
              "Pauses are part of the talk. Stop for a second before something important, and for two seconds after it. For you it feels endless. For your listeners it is just long enough to think.",
              "Speak to the person in the last row. You'll get louder without shouting, and you'll lift your head from your notes."
            ],
            demo: {
              text: [
                "Read both versions aloud. In the second one, wait one second at each `|` and two at `||`, and stress the words in bold.",
                "> Every day we throw away 40 bottles, that's 200 a week, and each one brings 25 cents, so in one school year we lose about 2,000 dollars, and that's more than our class trip costs.",
                "> Every day | we throw away **40 bottles**. || That is 200 a week. | And each one | brings **25 cents**. || In one school year, | we lose about **2,000 dollars**. || Our class trip | costs less."
              ],
              notes: [
                "The first version is one long sentence. By the time you reach the end, the numbers have mixed.",
                "In the second version, each number has its own moment.",
                "\"Our class trip costs less\" is only five words long. Short sentences after a pause stay in people's heads.",
                "The sum is right: 200 bottles × 0.25 = 50 dollars a week, and a school year has about 40 weeks."
              ]
            },
            practice: {
              text: [
                "Find out how fast you speak. You need a stopwatch. This text has exactly 65 words:",
                "> I used to think that good speakers are born that way. Then I heard a recording of my first talk. I spoke so fast that I couldn't understand myself. So I practiced with a stopwatch and a pencil. I marked every place where I wanted to breathe. Two weeks later, my grandmother heard the talk, and for the first time she laughed at the joke."
              ],
              steps: [
                { task: "Read the text aloud at your normal speed and measure the time. What does 30 seconds mean?", answer: "65 words in half a minute are 130 words per minute. That is a good speed for a talk. If you needed 22 seconds, you spoke about 177 words per minute, which is too fast for most listeners." },
                { task: "Mark three places for a pause. Which words need time to sink in?", answer: "For example after *that way*, after *myself* and just before *she laughed at the joke*." },
                { task: "Read it again with the pauses. Is it slower, and does it sound slow?", answer: "It takes a few seconds longer. Record it and listen: the pauses sound much shorter than they feel." },
                { task: "Your talk may last 4 minutes, and you speak 125 words per minute. How long may the text be?", answer: "4 × 125 = 500 words. Plan 450, because pauses and laughter take time as well." }
              ]
            },
            exercise: {
              kind: "numbers",
              task: "You're preparing a 5-minute talk for a school event. Work out whether your text fits.",
              fields: [
                { label: "In a test, you read 240 words in 90 seconds. How many words per minute is that?", unit: "words per minute", answer: 160, help: "90 seconds are 1.5 minutes. Divide the words by the minutes." },
                { label: "That's too fast. At 130 words per minute, how long does a text of 390 words take?", unit: "minutes", answer: 3, help: "Divide the words by the words per minute." },
                { label: "In your 5-minute talk you plan 4 pauses of 3 seconds each. How many seconds are left for speaking?", unit: "seconds", answer: 288, help: "5 minutes are 300 seconds. Take away all the pauses." },
                { label: "How many words fit into this time at 125 words per minute?", unit: "words", answer: 600, help: "Turn the seconds into minutes first: divide by 60. Then multiply by 125." },
                { label: "Your text has 720 words. How many do you have to cut?", unit: "words", answer: 120, help: "Compare your text with the number of words that fit." }
              ],
              hints: [
                "Words per minute = words ÷ minutes. Always turn seconds into minutes first.",
                "Four pauses of three seconds are 12 seconds.",
                "288 seconds are 4.8 minutes."
              ],
              solution: "1. 90 seconds = 1.5 minutes, and 240 ÷ 1.5 = 160 words per minute.\n2. 390 ÷ 130 = 3 minutes.\n3. 300 − (4 × 3) = 288 seconds.\n4. 288 ÷ 60 = 4.8 minutes, and 4.8 × 125 = 600 words.\n5. 720 − 600 = 120 words to cut."
            },
            quiz: [
              {
                ask: "Your talk is a minute too long. What is the best way to fix it?",
                options: [
                  { text: "Speak faster", why: "Then people understand less of everything." },
                  { text: "Leave out the pauses", why: "The pauses are the moments in which people think about what you said." },
                  { text: "Cut a point", right: true, why: "Two points people understand are worth more than three they can't follow." }
                ]
              },
              {
                ask: "When does a pause work best?",
                options: [
                  { text: "Right after an important sentence", right: true, why: "People need a moment to take it in. If you go on at once, the next sentence covers it." },
                  { text: "In the middle of a word group, whenever you run out of air", why: "That sounds like an accident. Breathe where a thought ends." },
                  { text: "Never, because people think you forgot your text", why: "A pause of two seconds looks calm, especially if you look at your listeners." }
                ]
              },
              {
                ask: "How can you find out whether you speak too fast?",
                options: [
                  { text: "Record yourself and count the words per minute", right: true, why: "While you're speaking, you can't judge it. The recording can't be fooled." },
                  { text: "Trust your feeling", why: "Nervous speakers feel slow, although they are fast." },
                  { text: "Ask yourself whether you were nervous", why: "Almost everybody is. The number tells you what it did to your speed." }
                ]
              }
            ],
            project: {
              title: "Record, listen, improve",
              brief: ["Take a talk of about two minutes and record it on five days. You'll hear yourself get calmer, and you have the numbers to prove it."],
              steps: [
                "Count the words of your text and mark the pauses.",
                "Record it on day one, and write down the time and the words per minute.",
                "Listen and write down one thing you like and one you want to change.",
                "On days two to four, work on that one thing only. Record it again each day.",
                "On day five, record it standing up, for a real listener.",
                "Compare the first and the last recording: the speed, the pauses, the filler words such as *um* and *like*."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 4
          {
            id: "nerves",
            title: "Nerves and questions",
            goal: "Stay steady, and answer honestly.",
            minutes: 30,
            words: ["nervous", "nerves", "fear", "afraid", "questions", "answer", "breathe", "notes", "blank", "calm", "stage", "talk", "presentation", "forget"],
            explain: [
              "Almost everybody is nervous before a talk. A fast heart and sweaty hands mean that your body is getting ready. For most people it gets better after the first minute.",
              "These things help beforehand: practice aloud and standing up, at least three times. Arrive early and test the microphone, the screen and your pictures. Then breathe out slowly a few times before you start.",
              "Write keywords on your cards, no full sentences. If you read aloud, you lose sight of your listeners.",
              "If you lose your place, stop, look at your card, and say your last point again. It feels long to you, but most people don't even notice.",
              "When somebody asks a question, listen to the end. Repeat it in a few words, so everybody has heard it. Then answer in two or three sentences.",
              "If you don't know the answer, say so, and say how you'll find out. One invented answer can make people doubt everything else."
            ],
            demo: {
              text: "After Sam's talk about sleep, somebody asks: *Does the light of the screen really keep us awake, or is it the videos?* Sam isn't sure.",
              before: {
                title: "Invents something",
                text: [
                  "> Yes, definitely, it's the light, there are lots of studies about that. Basically, the light tells your brain that it's daytime, that's completely proven. Next question?",
                  "It sounds confident. But if one person in the room knows more about it, Sam has lost everybody's trust."
                ]
              },
              after: {
                title: "Says what is known",
                text: [
                  "> You're asking whether it's the light or the videos. I don't know which one matters more. I do know what happened to me: without the phone I fell asleep earlier. I'll look it up and tell you on Thursday.",
                  "The question is repeated, the answer is honest, and there is a clear next step."
                ]
              },
              notes: [
                "Repeating the question gives you a few seconds to think.",
                "Sam separates what is known from what isn't.",
                "The promise has a day. Keep it, even if nobody asks again."
              ]
            },
            practice: {
              text: "What would you do? Say your answer aloud before you open ours.",
              steps: [
                { task: "Ten minutes before your talk, your hands are shaking.", answer: "Hold your cards with both hands, stand with both feet on the ground, and breathe out for longer than you breathe in, five times. Then say your first sentence once in a low voice." },
                { task: "In the middle of the talk, your mind goes blank.", answer: "Stop and look at your card. You can say: *Let me repeat the most important point.* While you repeat it, the next one usually comes back." },
                { task: "Your video doesn't start.", answer: "Try it once, then tell people in two sentences what they would have seen, and go on. A talk that only works with the video isn't finished." },
                { task: "Somebody says: *I think that's nonsense.*", answer: "Stay friendly and ask: *Which part do you see differently?* Often you'll get a real question, and that one you can answer." },
                { task: "Somebody asks something that would take ten minutes to explain.", answer: "Give the short answer and offer the long one: *The short answer is yes. Come to me afterwards and I'll show you the details.*" }
              ]
            },
            exercise: {
              kind: "written",
              speaking: true,
              task: [
                "Take your talk from this course. Write down three questions listeners could ask: an easy one, a critical one, and one you can't answer.",
                "Answer each of them in two or three sentences, the way you would say it aloud."
              ],
              minWords: 80,
              checklist: [
                "One question is critical, and I didn't make it easy for myself",
                "Each answer has two or three sentences",
                "In the third answer I say that I don't know, and how I'll find out",
                "I stay friendly in all three",
                "I said the answers aloud"
              ],
              hints: [
                "For the critical question, think of somebody who disagrees with you. What would they ask first?",
                "For the third question, look for something you don't know yourself, such as a cost, a rule or a number. Then say where you'll look it up, and by when."
              ],
              sample: [
                "**Easy: What does it cost to drive to an away game?** You're asking about the cost. Most games are less than 30 kilometers away, so it's a few dollars for gas. The club pays that back.",
                "**Critical: Why don't you simply rent a bus?** That's a fair question. A bus costs about 400 dollars per trip, and we play eight away games. We would have to double the fee for every child.",
                "**I can't answer: Who pays if there is an accident on the way?** I don't know exactly how the club's insurance works. I'll call them tomorrow and write to all parents by Friday. Until then, please don't sign up if this matters to you."
              ]
            },
            quiz: [
              {
                ask: "Your heart is racing before your talk. What does that tell you?",
                options: [
                  { text: "Your body is getting ready", right: true, why: "Almost everybody feels it, including people who speak often. It usually fades after the first minute." },
                  { text: "You aren't prepared", why: "Well-prepared people feel it too. If you practiced aloud three times, you're ready." },
                  { text: "You should cancel the talk", why: "Then the next one gets even harder. Start with your first sentence, which you know by heart." }
                ]
              },
              {
                ask: "Somebody asks a question, and you don't know the answer. What do you say?",
                options: [
                  { text: "Something that sounds likely", why: "If it's wrong, people will doubt the rest of your talk as well." },
                  { text: "I don't know. I'll find out and tell you by Friday", right: true, why: "It is honest, and people see that you take the question seriously." },
                  { text: "That's not my topic", why: "It sounds as if the question was stupid. A few friendly words cost nothing." }
                ]
              },
              {
                ask: "What belongs on your cards?",
                options: [
                  { text: "The whole talk, word for word", why: "You would read it aloud and lose sight of your listeners." },
                  { text: "Keywords, numbers and the first and last sentence", right: true, why: "One look is enough to find your place again." },
                  { text: "Nothing, because good speakers don't need notes", why: "Many good speakers use them. They give you security, and nobody minds." }
                ]
              }
            ],
            project: {
              title: "Speak in front of real people",
              brief: ["Give a talk of three to five minutes in front of at least three people, and take questions afterwards. Your family, your class or a video call with friends all count."],
              steps: [
                "Set a date and tell the people you invite. A real date helps you to start.",
                "Prepare the talk with everything from this course: message, opening, pace, ending.",
                "Write down five questions people might ask, and practice the answers.",
                "Practice aloud three times. The last time, wear the clothes and shoes you'll wear that day.",
                "Give the talk and record it, if everybody agrees.",
                "Ask each listener for one thing that worked and one thing to change.",
                "Watch the recording a day later and write down your goal for the next talk."
              ]
            }
          }
        ]
      }
    ]
  });
})();
