// content-production.js = the course "Editing and Digital Content Production".
// It teaches the decisions behind editing, so it works with any program.
// What each part of a lesson means is explained in README.md.
(() => {
  MB.addCourse({
    id: "content-production",
    category: "content-production",
    title: "Editing and Digital Content Production",
    summary: "Turn raw video, pictures, sound and text into something people watch to the end. You learn the decisions behind editing, so they work in every program.",
    level: "Beginner to intermediate",
    objectives: [
      "Cut a video so that every second has a reason",
      "Balance speech, music and captions, and export in the right size",
      "Edit pictures without destroying the original",
      "Clean up a recording without making it sound strange",
      "Edit a text in three rounds, from big to small"
    ],
    tool: { title: "Find an editing tool", text: "CapCut, Descript, Runway, Canva and others, with what they're good at and what they may read on your device.", href: "#/tools/directory", label: "Open the tools directory" },
    // Three modules have only one lesson, so they are one part together. The numbers are places in "modules", counted from 0.
    parts: [{ title: "Video", modules: [0] }, { title: "Pictures, sound and words", modules: [1, 2, 3] }],
    modules: [
      {
        title: "Video",
        level: "Beginner",
        lessons: [
          // ------------------------------------------------------------ LESSON 1
          {
            id: "cut-with-a-reason",
            title: "Cut with a reason",
            goal: "Decide what stays, what goes and how fast it moves.",
            minutes: 35,
            words: ["cut", "video", "editing", "pacing", "transition", "story", "rough", "timeline", "capcut", "davinci", "premiere", "jump", "clip"],
            explain: [
              "Editing is choosing. A program shows you clips on a **timeline** and lets you cut them. Which moment stays is your decision, and it's the same in CapCut, DaVinci Resolve or Premiere Pro.",
              "Before you cut, finish this sentence: *After watching, people should know / feel / do ...* Every clip has to help with that. A beautiful shot that doesn't help goes out.",
              "Work from big to small:",
              "1. **Watch everything** and note good moments with their times.\n2. **Rough cut:** put the moments in order. Ignore details.\n3. **Fine cut:** shorten beginnings and ends, fix the rhythm.\n4. **Finish:** sound, color, captions, export.",
              "**Pacing** is how fast new information arrives. Fast cuts give energy, long shots give calm. If everything is fast, nothing feels fast, so change the speed on purpose.",
              "**Cut on a reason:** a movement starts, a sentence ends, a look goes somewhere. The viewer then follows the movement and doesn't notice the cut.",
              "**Transitions** have meanings. A plain cut says *and then*. A fade to black says *some time passed*. A spinning star says *I found the effects menu*. More than nine of ten transitions can be plain cuts.",
              "When people speak, the picture and the sound don't have to change together. If you hear the next person a moment before you see them, a talk flows much better."
            ],
            demo: {
              before: {
                title: "First version: 60 seconds",
                text: ["| Time | What we see |\n|---|---|\n| 0:00 | Logo, spinning |\n| 0:08 | \"Hi guys, so, um, today ...\" |\n| 0:20 | Walking to the workshop |\n| 0:35 | Explaining the materials |\n| 0:50 | The finished birdhouse, 3 seconds |\n| 0:53 | \"Please subscribe\" |"]
              },
              after: {
                title: "Second version: 38 seconds",
                text: ["| Time | What we see |\n|---|---|\n| 0:00 | A bird lands on the finished house |\n| 0:03 | \"This took one plank and 40 minutes.\" |\n| 0:07 | The plank, then the saw starts |\n| 0:12 | Four steps, cut on each movement |\n| 0:28 | The last nail, a pause of two seconds |\n| 0:32 | The bird again, longer this time |"]
              },
              notes: [
                "The best picture moved from the end to the beginning. Now there's a reason to keep watching.",
                "The walk is gone. Nobody will miss it, because it didn't help with the birdhouse.",
                "The cuts follow movements: the saw starts, the hammer hits.",
                "After many fast steps comes a pause. It makes the ending feel important."
              ]
            },
            practice: {
              text: "You filmed a friend baking bread: 14 minutes of material. The video should be one minute long and make people want to try it. Edit it on paper.",
              steps: [
                { task: "Write the sentence: *After watching, people should ...*", answer: "For example: *After watching, people should think: I can do that this weekend.* Now you know that it has to look easy, not perfect." },
                { task: "You have: mixing (4 min), kneading (5 min), waiting (2 min), the oven (2 min), cutting the bread (1 min). What comes first in the video?", answer: "The knife cutting through the crust, with its sound. It's the most tempting moment, and it promises the result." },
                { task: "Kneading takes 5 minutes. How do you show that in 6 seconds?", answer: "With three or four short shots: sticky dough, dough in the middle, smooth dough. The viewer fills in the time." },
                { task: "Your friend says: *You need 500 grams of flour, no wait, sorry, 400.* What do you do?", answer: "Cut out the wrong number, so only *400* stays. Listen afterwards: the sentence must sound natural, and it must still be true." },
                { task: "Where would you use something other than a plain cut?", answer: "Perhaps a short fade while the dough rests, because time passes there. Everywhere else, plain cuts." },
                { task: "The whole video has the same speed. Where do you slow down?", answer: "At the end: one long, quiet shot of the first bite. Everything before it was quick, so this moment stands out." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Take a video of your own (at least three minutes of raw material) or this example: *Your team repairs an old bicycle for a neighbor. You have 20 minutes: the rusty bike, taking it apart, a broken screw, laughing, painting, the first ride.*",
                "Write an edit plan for a video of about 60 seconds. Include the goal sentence, a list with times, what you leave out and why, and two places where the speed changes."
              ],
              minWords: 120,
              checklist: [
                "The goal sentence says what viewers should know, feel or do",
                "The first three seconds give a reason to stay",
                "The times add up to about 60 seconds",
                "I left out at least two things and gave a reason for each",
                "The speed changes at least twice, on purpose",
                "Every transition that isn't a plain cut has a meaning"
              ],
              hints: [
                "Start with the end: what is the last picture people should remember?",
                "For each clip, ask what would be missing without it. If the answer is nothing, take it out."
              ],
              sample: [
                "**Goal:** After watching, people should feel that repairing is more fun than buying.",
                "- 0:00 to 0:03: the neighbor's face on the first ride, only the sound of the bell\n- 0:03 to 0:08: the rusty bike, one long shot, silence\n- 0:08 to 0:20: taking it apart, quick cuts on every sound of metal\n- 0:20 to 0:30: the screw breaks, everybody stops, then laughs. Slow.\n- 0:30 to 0:46: painting and putting it together, fast again\n- 0:46 to 1:00: the first ride, this time from start to finish",
                "**Left out:** the explanation of the tools, because it isn't a tutorial. The second painting day, because it looks like the first.",
                "**Speed:** the broken screw is the slow middle. The ride at the end is one single shot, because people should enjoy it.",
                "**Transitions:** only plain cuts, except for one short fade before the ride, because the paint had to dry overnight."
              ]
            },
            quiz: [
              {
                ask: "What do you decide before the first cut?",
                options: [
                  { text: "Which effects to use", why: "Effects come last, and often you don't need any." },
                  { text: "What viewers should know, feel or do afterwards", right: true, why: "This sentence tells you for every clip if it stays." },
                  { text: "Which music is popular", why: "Music supports the goal, so you need the goal first." }
                ]
              },
              {
                ask: "When is a cut hardest to notice?",
                options: [
                  { text: "When something moves, such as a hand reaching for a door", right: true, why: "The eye follows the movement from one shot into the next." },
                  { text: "When nothing happens", why: "In a still moment, every change jumps out." },
                  { text: "When you add a spinning effect", why: "An effect points at the cut." }
                ]
              },
              {
                ask: "Every shot in your video is one second long. What is likely to happen?",
                options: [
                  { text: "It feels exciting until the end", why: "Viewers get used to any speed, also to a fast one." },
                  { text: "Nothing, the length doesn't matter", why: "The length of shots is what makes the rhythm." },
                  { text: "It gets tiring, and nothing stands out", right: true, why: "Fast needs slow beside it. Give important moments more time." }
                ]
              }
            ],
            project: {
              title: "A one-minute video",
              brief: ["Make a video of about a minute that shows how something is made or repaired. Use any program. CapCut and the free version of DaVinci Resolve are enough."],
              steps: [
                "Write the goal sentence.",
                "Film at least ten shots: wide, close, hands, faces, details.",
                "Ask everybody in the picture for permission.",
                "Watch everything and note the good moments with their times.",
                "Make a rough cut in the right order.",
                "Make the fine cut: every shot starts and ends on a reason.",
                "Show it to two people without a word. When do they look away?",
                "Fix that spot and save the final version."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 2
          {
            id: "sound-captions-export",
            title: "Sound, captions and export",
            goal: "Finish a video so it can be heard, read and uploaded.",
            minutes: 40,
            words: ["sound", "music", "caption", "subtitle", "color", "export", "format", "bitrate", "resolution", "file", "size", "sync", "frame"],
            explain: [
              "People forgive a shaky picture sooner than bad sound. So finish in this order: **speech, other sounds, music, color, captions, export**.",
              "**Speech first.** Set it so you understand every word on a phone. Then add music and turn it down until you stop noticing it under the voice. Between sentences it may rise again.",
              "**Synchronizing** means that picture and sound match. If you record sound with a separate device, clap once in front of the camera. In the editor, you put the peak of the clap on the picture where the hands meet.",
              "**Color** has two jobs. *Correction* makes shots match: the same white, the same brightness. *Grading* gives a mood. Correct first. A blue tint on badly lit faces only makes blue, badly lit faces.",
              "**Captions** help people who can't hear, who watch without sound or who are learning the language. Keep them to one or two lines, long enough on the screen to read twice, with strong contrast. Automatic captions get names and numbers wrong, so read every line.",
              "**Export** means calculating the finished file. Three settings matter:",
              "- **Resolution:** the number of pixels, for example 1920 × 1080\n- **Frame rate:** pictures per second. Use the one you filmed with.\n- **Bitrate:** how much data each second may use, in megabits per second (Mbps)",
              "The size of the file follows from the bitrate: **megabits per second × seconds ÷ 8 = megabytes**. You divide by 8 because one byte has 8 bits."
            ],
            demo: {
              text: [
                "A finished video is 3 minutes long. It should go to a platform, and also into an email that allows 25 MB.",
                "**For the platform:** 1920 × 1080 with a bitrate of 10 Mbps.",
                "3 minutes are 180 seconds. 10 × 180 = 1,800 megabits. 1,800 ÷ 8 = **225 MB**. No problem for the platform, but nine times too big for the email.",
                "**For the email** we turn the calculation around. 25 MB × 8 = 200 megabits. 200 ÷ 180 seconds is about **1.1 Mbps**. At 1920 × 1080, the picture would look blocky.",
                "**The decision:** export the platform version once, and email a link to it."
              ],
              notes: [
                "Length and bitrate decide the size. A smaller resolution only helps because it looks good with a lower bitrate.",
                "Real files differ a little, because the sound needs some data and many programs change the bitrate from scene to scene.",
                "Exporting again and again from an exported file makes it worse each time. Always go back to the project in the editing program."
              ]
            },
            practice: {
              text: "Finish a two-minute interview together. It was filmed in a café, with a phone.",
              steps: [
                { task: "The voice is quiet, the coffee machine is loud, and there's music. What do you do first?", answer: "Raise the voice until it's clear on a phone. Cut out sentences where the machine covers it. The music comes at the very end, or not at all." },
                { task: "The captions say: *My name is Aria and I have sold for tea cups.* She said: *I'm Arya, and I've sold forty cups.* Which two kinds of mistakes are these?", answer: "A name and a number, the two most common ones in automatic captions. They're also the ones that matter most." },
                { task: "One shot is yellow, the next is blue. Correction or grading?", answer: "Correction. Choose something that should be white, such as a cup, and make it white in both shots." },
                { task: "Calculate: 2 minutes with 8 Mbps. How many megabytes?", answer: "120 seconds × 8 = 960 megabits. 960 ÷ 8 = 120 MB." },
                { task: "The platform shows videos upright (9:16). Your interview is wide (16:9). What happens if you only cut off the sides?", answer: "Less than a third of the picture is left, and one person may disappear. Set the frame for each shot by hand, so that the person who speaks is in it." }
              ]
            },
            exercise: {
              kind: "numbers",
              task: [
                "Your team has finished a video of **5 minutes**. Calculate the export.",
                "Use this formula: megabits per second × seconds ÷ 8 = megabytes."
              ],
              fields: [
                { label: "How many seconds long is the video?", unit: "seconds", answer: 300, help: "A minute has 60 seconds." },
                { label: "How big is the file with 8 Mbps?", unit: "MB", answer: 300, help: "Multiply 8 by the seconds, then divide by 8." },
                { label: "How big is it with 12 Mbps?", unit: "MB", answer: 450, help: "12 times the seconds, divided by 8." },
                { label: "It may be no bigger than 150 MB. What is the highest bitrate?", unit: "Mbps", answer: 4, help: "Turn the formula around: megabytes times 8, divided by the seconds." },
                { label: "You cut the video to 4 minutes and export it with 10 Mbps. How big is it?", unit: "MB", answer: 300, help: "Start with the new number of seconds." }
              ],
              hints: [
                "Always change minutes into seconds first.",
                "For the highest bitrate: 150 × 8 gives the megabits you may use in total."
              ],
              solution: "5 × 60 = **300 seconds**.\n\n8 × 300 ÷ 8 = **300 MB**.\n\n12 × 300 ÷ 8 = 3,600 ÷ 8 = **450 MB**.\n\n150 × 8 = 1,200 megabits. 1,200 ÷ 300 = **4 Mbps**.\n\n4 minutes are 240 seconds. 10 × 240 ÷ 8 = **300 MB**."
            },
            quiz: [
              {
                ask: "What do you set first?",
                options: [
                  { text: "The music, because it gives the mood", why: "Then you'd have to raise the voice against it. Start with what people must understand." },
                  { text: "The color", why: "Color matters, but nobody stays for a beautiful picture they can't understand." },
                  { text: "The speech", right: true, why: "Everything else is set around the voice." }
                ]
              },
              {
                ask: "Why do you check automatic captions yourself?",
                options: [
                  { text: "They often get names and numbers wrong", right: true, why: "Those mistakes change the meaning, and the program doesn't notice them." },
                  { text: "It isn't allowed to use them", why: "They're a good start and save time. They only need checking." },
                  { text: "They're always too short", why: "Length can be a problem, but wrong words are the bigger one." }
                ]
              },
              {
                ask: "Two videos have the same length and resolution. One file is twice as big. Why?",
                options: [
                  { text: "It has more cuts", why: "Cuts hardly change the size." },
                  { text: "It has a higher bitrate", right: true, why: "Size = bitrate × time. If the time is the same, the bitrate must be different." },
                  { text: "It has captions", why: "Text needs almost no space." }
                ]
              }
            ],
            project: {
              title: "Finish it like a professional",
              brief: ["Take a video you've already cut, such as [the one-minute video from the last lesson](#/lesson/content-production/cut-with-a-reason/6), and finish it: sound, color, captions and two exports."],
              steps: [
                "Set the speech or the most important sound first. Listen on a phone.",
                "Add music you're allowed to use and turn it down below the voice.",
                "Correct the color so that all shots match.",
                "Add captions and read every line.",
                "Calculate the file size before you export.",
                "Export a wide version and an upright one, with the frame set by hand.",
                "Watch both from start to finish on a phone, once without sound.",
                "Write down your settings, so you can use them again."
              ]
            }
          }
        ]
      },
      {
        title: "Images",
        level: "Beginner",
        lessons: [
          // ------------------------------------------------------------ LESSON 3
          {
            id: "edit-images",
            title: "Edit a picture and keep the original",
            goal: "Improve a photo in the right order, with layers and masks.",
            minutes: 40,
            words: ["image", "photo", "layer", "mask", "color", "retouch", "crop", "photoshop", "gimp", "canva", "composition", "png", "jpg", "resolution", "pixel"],
            explain: [
              "Good image editing can be undone. Work so that the original stays untouched, whether you use Photoshop, the free program GIMP or Canva.",
              "**Layers** are like sheets of clear plastic on top of each other: the photo at the bottom, a color change above it, the text on top. You can switch each one off without harming the others.",
              "A **mask** decides where a layer is visible. White shows, black hides, grey is in between. To make only the sky darker, you darken the whole layer and hide it everywhere except in the sky. Erasing would destroy those pixels. A mask only hides them.",
              "Edit in this order:",
              "1. **Composition:** crop and straighten. What is the picture about?\n2. **Light and color:** brightness, contrast, then color.\n3. **Retouching:** remove what disturbs, such as dust or a trash can.\n4. **Text and shapes.**\n5. **Export** a copy in the right format.",
              "| Format | Good for | Remember |\n|---|---|---|\n| JPG | Photos | Small file, loses a little every time you save |\n| PNG | Logos, screenshots, transparent areas | Stays sharp, bigger for photos |\n| WebP | Websites | Small, not accepted everywhere |\n| Your program's own format | Working on it later | Keeps all layers |",
              "**Resolution:** a picture for a screen needs as many pixels as it takes up there. For printing, about 300 pixels per inch look sharp. Making a small picture bigger doesn't bring back details.",
              "**Manipulation** starts where a change would mislead people. Brighter colors are fine on a poster. Removing a person from a news photo isn't. If you change what happened, say so. Change people's bodies or faces only if they agree."
            ],
            demo: {
              text: [
                "A team photo should become the cover of a poster. This is the original: a bit dark, tilted, with an exit sign above somebody's head, and lots of floor.",
                "| Step | What we do | How it can be undone |\n|---|---|---|\n| 1 | Straighten and crop: less floor, faces in the upper third | The crop only hides, it doesn't delete |\n| 2 | Brighten with an adjustment layer | Switch the layer off |\n| 3 | Mask on that layer, so the bright window stays as it was | Paint the mask white again |\n| 4 | Cover the exit sign on an empty layer above the photo | Delete the layer |\n| 5 | Title at the bottom, with a dark area behind it | It's still text and can be changed |\n| 6 | Save the project, then export a JPG | The project keeps all layers |"
              ],
              notes: [
                "The crop came first. Otherwise we'd have repaired parts nobody will ever see.",
                "Without the mask, the window would have become a white hole.",
                "The exit sign tells nothing about the team, so removing it doesn't mislead. Removing a team member would.",
                "Two files at the end: the project for later changes, the JPG for the printer."
              ]
            },
            practice: {
              text: "You get this job: *Make a video thumbnail from this photo: a girl holds a fish, there's lots of sky, her face is in the shade, and a phone number is on the boat behind her.* Go step by step.",
              steps: [
                { task: "**Composition.** The thumbnail will be as small as a stamp. How do you crop?", answer: "Close: only her face and the fish. Small pictures need one clear subject. Leave space on one side for two or three words." },
                { task: "**Light.** Her face is in the shade, the sky is bright. If you brighten everything, the sky turns white. What helps?", answer: "Brighten on an adjustment layer and use a mask, so that it only works on her face. Use a soft edge, or she'll look cut out." },
                { task: "**Retouching.** What has to go?", answer: "The phone number, because it's private. Cover it on a new layer. A dark box is honest and quick, and copying the wood of the boat looks better." },
                { task: "**Text.** You want to write *THE BIGGEST FISH I HAVE EVER CAUGHT IN MY LIFE*.", answer: "Too long for a stamp. Two or three words, such as *My biggest ever*, in thick letters with strong contrast. The title of the video says the rest." },
                { task: "A friend suggests making the fish twice as big. What do you say?", answer: "That would be a lie about what happened. Viewers notice in the video, and they won't trust the next thumbnail." },
                { task: "**Export.** Which format, and what do you keep?", answer: "JPG for the photo. Also keep the project file with its layers, in case the text changes." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Take a photo of your own that isn't perfect, or describe one you know. Edit it, or write an exact edit plan.",
                "Go through all five steps in the right order. For each change, write what you do, why, and how it could be undone. Say where you use a mask, and name one change you decided *not* to make because it would mislead."
              ],
              minWords: 130,
              checklist: [
                "The steps are in the right order, from crop to export",
                "Every change has a reason",
                "I use at least one mask and say what it hides",
                "The original can be brought back at any time",
                "I named a change that would mislead people",
                "The export format fits the purpose"
              ],
              hints: [
                "Look at the photo as small as a stamp. What do you see first? Is that what it's about?",
                "For the mask, look for a place that should stay as it is while the rest changes."
              ],
              sample: [
                "**Photo:** our dog in the garden, for a card to my grandparents. It's tilted, the dog is small, and there's a hose on the left.",
                "1. **Crop:** I straighten the fence and cut off the left third. The dog is now in the center and the hose is gone, so I don't need to retouch it. The program keeps the hidden part.\n2. **Light:** an adjustment layer makes the picture brighter. The white fur loses its details, so I use a mask that hides the change on the fur.\n3. **Retouching:** a leaf sticks to the lens. I cover it on an empty layer.\n4. **Text:** *Greetings from Bruno* at the bottom, dark on the bright grass.\n5. **Export:** the printer wants 6 × 4 inches. At 300 pixels per inch that's 1800 × 1200. JPG for the printer, plus the project file with all layers.",
                "**What I don't do:** Bruno has a bandage on his paw. I could remove it, but my grandparents would think that he's well again. It stays."
              ]
            },
            quiz: [
              {
                ask: "Why is a mask better than the eraser?",
                options: [
                  { text: "It's faster", why: "It often takes a bit longer. The advantage is a different one." },
                  { text: "It only hides, so you can bring everything back", right: true, why: "Paint the mask white again and the picture is as before." },
                  { text: "It makes the file smaller", why: "Masks and layers make the project file bigger." }
                ]
              },
              {
                ask: "Your logo needs a transparent background. Which format do you choose?",
                options: [
                  { text: "JPG", why: "JPG has no transparent areas. You'd get a white box around the logo." },
                  { text: "It doesn't matter", why: "The format decides if transparency is possible at all." },
                  { text: "PNG", right: true, why: "It keeps transparent areas and sharp edges." }
                ]
              },
              {
                ask: "Why do you crop first?",
                options: [
                  { text: "You don't waste work on parts that will be cut off", right: true, why: "It also makes clear what the picture is about, and that guides all other steps." },
                  { text: "Cropping doesn't work later", why: "It does, but some of your work would have been for nothing." },
                  { text: "Colors get better by cropping", why: "The colors stay the same. That's the next step." }
                ]
              }
            ],
            project: {
              title: "Before and after",
              brief: ["Edit three pictures for a real purpose: a poster, a thumbnail or a page. Show each one before and after, and explain your decisions."],
              steps: [
                "Choose three photos you took or may use.",
                "Write down for each one what it's for and what people should see first.",
                "Make a copy and leave the original alone.",
                "Go through crop, light and color, retouching, text and export.",
                "Use a mask at least once.",
                "Look at the result in its final size, on a phone or on paper.",
                "Put before and after side by side and write two sentences about each picture."
              ]
            }
          }
        ]
      },
      {
        title: "Sound",
        level: "Intermediate",
        lessons: [
          // ------------------------------------------------------------ LESSON 4
          {
            id: "clean-audio",
            title: "Record and clean up sound",
            goal: "Get a clear voice, first with the microphone and then with the editor.",
            minutes: 35,
            words: ["audio", "sound", "microphone", "noise", "recording", "audacity", "audition", "podcast", "equalizer", "compressor", "volume", "clipping", "echo", "decibel"],
            explain: [
              "The cheapest way to get good sound is to record it well. Moving the microphone closer helps more than any program, because the voice gets louder and the room doesn't.",
              "**Before you record:** choose a small room with soft things in it, switch off fans, hold the microphone about a hand's width away and a little to the side of your mouth. Record ten seconds of silence. You'll need them later.",
              "**Watch the level.** Loudness is shown in decibels (dB), and 0 is the ceiling. If the voice hits it, the sound is cut off and crackles. This is called **clipping**, and it can't really be repaired. Aim for peaks between -12 and -6 dB.",
              "**Clean up in this order.** It works in Audacity (free), Audition and most other programs:",
              "1. **Cut** mistakes and long pauses.\n2. **Noise reduction:** the program learns the hum from your ten seconds of silence and lowers it. Use only a little.\n3. **Equalizer (EQ):** changes high and low sounds separately. Lowering the very low ones removes rumble.\n4. **Compressor:** makes loud parts quieter, so the difference gets smaller and everything can be louder.\n5. **Set the final volume** and export.",
              "Why this order? The compressor lifts quiet things too, also the noise. So the noise has to go first.",
              "**Clarity comes before beauty.** Too much noise reduction sounds as if somebody were speaking under water. A little hum is better than a damaged voice.",
              "Editing a voice means responsibility. Cutting out *um* is fine. Cutting out *not* changes what somebody said. Copying somebody's voice with AI needs their permission."
            ],
            demo: {
              text: [
                "A recording for a podcast: an interview in a kitchen. The refrigerator hums, one voice is loud, the other is quiet.",
                "| Problem | First idea | Better |\n|---|---|---|\n| The refrigerator hums | Strong noise reduction | Light noise reduction with a piece of silence as the example. Next time: switch it off, and put the car keys inside so you don't forget to switch it on again. |\n| One voice is too quiet | Make everything louder | Raise only this voice, then compress both a little |\n| A deep rumble when a truck passes | Cut the whole sentence | Lower the very low sounds with the EQ |\n| The laughter crackles | Turn it down | That's clipping. Turning it down makes it quiet, and it still crackles. Use another moment. |"
              ],
              notes: [
                "Two of the four problems could have been avoided before the recording.",
                "Every repair costs a little quality. Four small repairs often sound better than one strong one.",
                "Listen on headphones *and* on a phone. Headphones show the noise, the phone shows if you still understand the words."
              ]
            },
            practice: {
              text: "Your team records a two-person talk in a classroom. Decide together.",
              steps: [
                { task: "The room is large and empty, and it echoes. You can't change the room. What can you do?", answer: "Move the microphones closer to the mouths, sit in a corner with jackets and curtains, and avoid the middle of the room. Echo is very hard to remove later." },
                { task: "In the test, the level jumps to 0 dB when somebody laughs. What now?", answer: "Lower the recording level until laughter stays below about -6 dB. A quiet recording can be raised. A clipped one is lost." },
                { task: "What do you record before the talk starts?", answer: "Ten seconds of silence, so that the program can learn the noise of the room. And one clap, if a camera is running too." },
                { task: "Put these in order: compressor, final volume, cutting, EQ, noise reduction.", answer: "Cutting, noise reduction, EQ, compressor, final volume." },
                { task: "After noise reduction, the voice sounds metallic. What do you do?", answer: "Undo it and use a weaker setting. It's fine if a little noise stays." },
                { task: "Your guest said: *I don't think it was their fault, but I was angry.* Somebody suggests keeping only *I was angry*. Is that all right?", answer: "No. It takes away what the guest thinks about the fault. If the full sentence is too long, use another part, or ask the guest." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Record one minute of speech in two places: once badly on purpose (far away, noisy room) and once as well as you can. If you can't record, work with this description: *a phone on a table three feet away, an open window with traffic, one very loud laugh.*",
                "Write a report: what you hear in each version, the causes, what you'd change before recording, and your clean-up steps in the right order, with a reason for each."
              ],
              minWords: 120,
              checklist: [
                "I described the problems with exact words, not only \"bad\"",
                "Each problem has a cause",
                "I separated what must be solved before recording from what can be repaired",
                "The clean-up steps are in the right order with reasons",
                "I said which problem can't be repaired"
              ],
              hints: [
                "Listen three times: once only to the voice, once only to the background, once only for sudden sounds.",
                "To find a cause, change one thing and record again. What got better?"
              ],
              sample: [
                "**Version 1** (phone on the table, window open): my voice sounds far away and hollow. Cars pass by with a deep rumble. When I laugh, it crackles.",
                "**Version 2** (closet with clothes, phone a hand's width from my mouth): the voice is close and dry. There's a soft hiss, and sometimes I hear my breath.",
                "**Causes:** hollow comes from the distance and the bare walls. The rumble comes from the street. The crackling is clipping, because the laugh was too loud for the level.",
                "**Before recording:** closer, window shut, lower level, ten seconds of silence.",
                "**Cleaning up version 2:** 1. I cut the start and two long pauses, so I don't work on parts I won't use. 2. Light noise reduction against the hiss, before the compressor would lift it. 3. EQ: fewer very low sounds. 4. Some compression, because I get quieter at the end of sentences. 5. Final volume.",
                "**Can't be repaired:** the crackling laugh in version 1. I'd record it again."
              ]
            },
            quiz: [
              {
                ask: "What improves a voice recording the most?",
                options: [
                  { text: "An expensive program", why: "It can't bring back what the microphone didn't pick up well." },
                  { text: "Moving the microphone closer", right: true, why: "The voice gets louder compared with the room and the noise. It costs nothing." },
                  { text: "Speaking as loudly as possible", why: "Then it may clip, and the voice sounds strained." }
                ]
              },
              {
                ask: "Why does noise reduction come before the compressor?",
                options: [
                  { text: "The compressor would make the noise louder", right: true, why: "It lifts quiet parts, and the noise is one of them." },
                  { text: "The order makes no difference", why: "Try both and listen to the pauses. You'll hear it." },
                  { text: "Noise reduction needs a loud voice", why: "It needs a piece of silence, where it can learn the noise." }
                ]
              },
              {
                ask: "The recording is clipped. What helps?",
                options: [
                  { text: "Turning the volume down in the editor", why: "The sound gets quieter, but the damage stays." },
                  { text: "More noise reduction", why: "Clipping isn't noise. Part of the sound itself is missing." },
                  { text: "Recording again with a lower level", right: true, why: "Some programs can hide it a little. A new recording is the real solution." }
                ]
              }
            ],
            project: {
              title: "A three-minute audio piece",
              brief: ["Produce a short podcast, an interview or a story to listen to. It should be clear on a phone, on a bus."],
              steps: [
                "Write down who listens, and what they should remember.",
                "Test two places and choose the better one.",
                "Ask everybody who speaks if you may record and publish it.",
                "Record ten seconds of silence, then the piece.",
                "Clean it up in the right order and save the original.",
                "Add music or sounds only where they help. Check that you may use them.",
                "Listen on headphones and on a phone.",
                "Let somebody listen once and tell you what it was about."
              ]
            }
          }
        ]
      },
      {
        title: "Writing",
        level: "Intermediate",
        lessons: [
          // ------------------------------------------------------------ LESSON 5
          {
            id: "edit-text",
            title: "Edit a text in three rounds",
            goal: "Improve structure, sentences and spelling, one after the other.",
            minutes: 35,
            words: ["writing", "text", "edit", "grammar", "proofread", "structure", "tone", "clarity", "sentence", "paragraph", "spelling", "audience", "draft"],
            explain: [
              "Many people correct commas in a paragraph they delete ten minutes later. Edit in three rounds, from big to small:",
              "1. **Structure:** Is everything there? Is it in the right order? What can go?\n2. **Sentences:** Is each one clear? Does it sound right for these readers?\n3. **Proofreading:** spelling, grammar, names, numbers, links.",
              "**Round 1.** Write one or two words beside each paragraph that say what it does. Read only those words. You'll see repeats, gaps and paragraphs in the wrong place. Put the most important thing first, unless you're telling a story.",
              "**Round 2.** Look for these:",
              "- **Hidden people:** *A decision was made* hides who decided. *Mia decided* is clearer.\n- **Long runways:** *Due to the fact that* means *because*.\n- **Words without weight:** very, really, basically, actually\n- **Two ideas in one sentence:** make two sentences.",
              "**Tone** depends on the readers. A complaint to a company, a message to a friend and a guide for children use different words for the same thing. Ask what the reader already knows, and how they'll feel when they start reading.",
              "**Round 3.** Your eye reads what you *meant*. So trick it: read out loud, change the letter type, or start with the last sentence. Check names, dates and numbers one by one. No spell checker knows that the meeting is on Tuesday.",
              "If you edit another person's text, it stays *their* text. Correct mistakes, suggest changes, and ask when you don't understand something."
            ],
            demo: {
              before: {
                title: "The draft",
                text: ["> Due to the fact that there has been a lot of interest, it was decided that the workshop will basically be held a second time. It is really a very nice workshop. Participants should bring a laptop. The first workshop was attended by 24 people. It takes place on Saturday in room 12. A laptop is needed. Registration is possible until Thursday."]
              },
              after: {
                title: "After three rounds",
                text: ["> We're running the photo workshop again: **Saturday, May 9, 10 am, room 12.**\n>\n> Bring a laptop. Sign up by Thursday, because the first one filled up with 24 people.", "The date and the time were missing in the draft. The editor asked. They didn't guess."]
              },
              notes: [
                "Round 1 found that the laptop came twice, that the when and where were hidden in the middle, and that the time was missing.",
                "Round 2 brought back the people: *it was decided* became *we're running*. *Basically* and *really a very nice* went out.",
                "Round 3 checked Saturday against the calendar.",
                "The text is about half as long and says more."
              ]
            },
            practice: {
              text: "Edit this together: *Hello, as you may already know, our group does a lot of things. We're looking for someone who could possibly maybe help with the sound. The last video had problems with sound. It would be great if a microphone is available. The next recording is soon. Thanks.*",
              steps: [
                { task: "**Round 1.** Write one or two words for each sentence. What is missing?", answer: "Greeting, search, reason, equipment, date, thanks. Missing: when exactly, how much time it takes, and how to answer. What the group does isn't said either." },
                { task: "What should come first?", answer: "The request: *We're looking for somebody to help with sound.* Readers can then decide if the rest matters to them." },
                { task: "**Round 2.** Repair *someone who could possibly maybe help*.", answer: "*Can you help us with sound?* Two words that say *perhaps* make it sound as if you didn't believe in it yourself." },
                { task: "*It would be great if a microphone is available.* Who should have one?", answer: "Unclear. Perhaps: *We have a microphone* or *If you have a microphone, bring it.* You have to ask the writer." },
                { task: "**Tone.** This is for a school notice board. What changes compared with an email to a sound company?", answer: "Shorter, friendlier, and with a line saying that you don't need experience. The company would want to know the date, the task and the pay." },
                { task: "**Round 3.** Which three facts do you check before it's printed?", answer: "The date with its day of the week, the place, and the contact address. Send a test message to that address." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Edit this draft for new members of a youth team, or take a text of your own with at least 80 words:",
                "> In our team there are certain rules which it is important to know. First of all it should be mentioned that meetings are held weekly. If someone is not able to come, information should be given. Equipment has been bought by the team and it is really expensive so it should be handled with care. Meetings start at 5. Phones should basically not be used during meetings. In case of equipment being damaged, this should be reported. We are a nice team and look forward to you.",
                "Write down what you found in round 1, then your finished text, then two sentence changes with reasons, and what you'd have to ask the writer."
              ],
              minWords: 130,
              checklist: [
                "I listed what each part does before I changed sentences",
                "Things that belong together are together now",
                "People appear as subjects: you, we, a name",
                "No fact was added that isn't in the draft",
                "I wrote down at least two open questions",
                "I read the finished text out loud"
              ],
              hints: [
                "Sort first: what is about meetings, what is about equipment?",
                "Turn *should be reported* around: who reports it, and to whom? If you don't know, that's a question for the writer."
              ],
              sample: [
                "**Round 1:** introduction, meetings, absence, equipment, meetings again, phones, equipment again, greeting. Meetings and equipment are each in two places.",
                "**Finished text:**",
                "> Welcome to the team! Four things to know:\n>\n> **Meetings** are every week and start at 5. If you can't come, tell us. Please put your phone away while we meet.\n>\n> **Equipment** belongs to the whole team, and it was expensive. Be careful with it. If something breaks, say so.\n>\n> We're looking forward to you.",
                "**Two changes:** *Information should be given* became *tell us*, because now it's clear who does what. *It is important to know* went out, because the heading already says it.",
                "**Questions for the writer:** On which day are the meetings, and where? Whom do I tell if I can't come or if something is broken? I left these open and didn't invent an answer."
              ]
            },
            quiz: [
              {
                ask: "Why is spelling the last round?",
                options: [
                  { text: "Spelling doesn't matter", why: "It does. Mistakes cost trust. The question is only when you look for them." },
                  { text: "Sentences may still be moved or deleted before", right: true, why: "Otherwise you correct words that won't be there anymore, and new mistakes slip in later." },
                  { text: "A spell checker does it anyway", why: "It misses wrong names, wrong numbers and words that exist but don't fit." }
                ]
              },
              {
                ask: "Which sentence is the clearest?",
                options: [
                  { text: "Lena checks the camera before each recording.", right: true, why: "You know who does what, and when." },
                  { text: "The camera should be checked before recordings.", why: "By whom? In a team, that often means by nobody." },
                  { text: "Checking of the camera is to be carried out.", why: "The action is hidden in a noun, and nobody is responsible." }
                ]
              },
              {
                ask: "A fact is missing in a text you edit for somebody. What do you do?",
                options: [
                  { text: "Fill in what is most likely", why: "If you're wrong, their name is on the mistake." },
                  { text: "Leave it out and say nothing", why: "Then the reader finds the gap." },
                  { text: "Mark it and ask the writer", right: true, why: "Only they know. A clear question is part of good editing." }
                ]
              }
            ],
            project: {
              title: "Edit a real text",
              brief: ["Take a text that people will really read, such as an invitation, a website or a video script, and edit it in three rounds. Keep all versions."],
              steps: [
                "Ask somebody for a text, or use one of your own that's older than a week.",
                "Find out who reads it and what they should do afterwards.",
                "Round 1: write a word beside each paragraph, then change the order.",
                "Round 2: make every sentence clear and fit the tone to the readers.",
                "Round 3: read it out loud and check all names, dates and numbers.",
                "Use a grammar tool as a second check and decide about each suggestion yourself.",
                "Give it to a reader and ask what they'd do next.",
                "Write down three decisions and the reasons."
              ]
            }
          }
        ]
      }
    ]
  });
})();
