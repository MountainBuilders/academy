// python-foundations.js = a course. Each { ... } inside "lessons" is one lesson.
// What every part of a lesson means is explained in README.md, under "Add a course".
// code`...` holds program text. The spaces in front of it are removed automatically.
(() => {
  const { code } = MB;

  MB.addCourse({
    id: "python-foundations",
    category: "programming",
    title: "Python Foundations",
    summary: "Learn to write your own programs, even if you've never seen code before. You start with one line and finish with a tracker your team can use.",
    level: "Beginner",
    objectives: [
      "Store values and use them in calculations and text",
      "Ask questions and react to the answers",
      "Repeat work with loops instead of copying lines",
      "Keep many values in lists and dictionaries",
      "Split a program into functions you can test",
      "Read an error message and find the line that caused it"
    ],
    modules: [
      {
        title: "First steps",
        lessons: [
          // ------------------------------------------------------------ LESSON 1
          {
            id: "variables",
            title: "Names for values",
            goal: "Store values in variables and print them.",
            minutes: 25,
            words: ["variable", "print", "f-string", "quote"],
            explain: [
              "A program is a list of instructions. Python reads them from top to bottom, one line at a time.",
              "`print()` shows something on the screen. Text goes between quote marks, so Python knows it is text and not a command: `print(\"Hello\")`. Numbers don't need quote marks.",
              "A **variable** is a name for a value. `climbers = 4` stores the number 4 under the name `climbers`. Whenever you use the name after that, Python uses the value.",
              "You can change a variable later. `climbers = climbers + 1` means: take the old value, add 1, and store the result under the same name.",
              "To put a variable inside a text, use an **f-string**. Write an `f` before the quote mark and curly brackets around the name: `print(f\"We have {climbers} climbers\")`.",
              "Choose names that say what the value means. `team_size` is easier to read than `x`. Names can't have spaces, so Python programmers use an underscore."
            ],
            demo: {
              kind: "python",
              files: {
                "main.py": code`
                  # A line that starts with # is a comment. Python skips it.
                  team = "Night Owls"
                  members = 4

                  print("Team:", team)
                  print(f"{team} has {members} members")

                  # Somebody joins
                  members = members + 1
                  print(f"Now there are {members}")
                `
              },
              notes: [
                "`print(\"Team:\", team)` prints two things with a space between them.",
                "`team` without quote marks prints the value, Night Owls. `\"team\"` with quote marks would print the word team.",
                "The last line prints 5, because the value changed on the line before it."
              ]
            },
            practice: {
              kind: "python",
              files: {
                "main.py": code`
                  distance_km = 12
                  print(distance_km)
                `
              },
              steps: [
                { task: "Press Run below. What does Python print: the name or the value?", answer: "It prints `12`, the value stored under the name." },
                { task: "Change the `print` line so it says `We walked 12 km`. Use an f-string and let the variable supply the number.", code: code`
                  print(f"We walked {distance_km} km")
                ` },
                { task: "Above the `print` line, add a variable `hours` with the value 3. At the end, print the average speed: the distance divided by the hours. Division uses `/`.", answer: "The result is 4.0. Division with `/` always gives a number with a decimal point.", code: code`
                  distance_km = 12
                  hours = 3
                  print(f"We walked {distance_km} km")
                  print(f"Average speed: {distance_km / hours} km per hour")
                ` },
                { task: "Change `distance_km` to 18. Before you press Run, guess what both lines will say.", answer: "Both lines change, because both use the variable. You changed the number in one place only." }
              ]
            },
            exercise: {
              kind: "python",
              task: [
                "You're packing for a hike. There are 5 people, and each person needs 3 bottles of water.",
                "Store the 3 in a variable called `bottles_each`. Calculate the total in a variable called `total_bottles`. Then print this sentence, with the number coming from your variable:",
                "`Pack 15 bottles`",
                "The check also tries your program with a different number of people."
              ],
              files: {
                "main.py": code`
                  people = 5

                  # Store the bottles for each person


                  # Calculate the total and print the sentence

                `
              },
              tests: code`
                def test_bottles_each():
                    """bottles_each is 3"""
                    assert program.get("bottles_each") == 3, "Each person needs 3 bottles, so bottles_each should be 3."

                def test_total():
                    """total_bottles is 15"""
                    assert program.get("total_bottles") == 15, f"total_bottles is {program.get('total_bottles')}. 5 people with 3 bottles each need 15."

                def test_sentence():
                    """It prints: Pack 15 bottles"""
                    assert "Pack 15 bottles" in program.output, "I can't find the sentence: Pack 15 bottles"

                def test_other_group():
                    """With 7 people it prints: Pack 21 bottles"""
                    assert "Pack 21 bottles" in program.run_with(people=7), "With 7 people it should say 21. Use the variables in your calculation, not the numbers."
              `,
              hints: [
                "Multiplying uses a star: `*`. What do you multiply here?",
                "The total is `people * bottles_each`. Store it under the name `total_bottles`.",
                "For the sentence, use an f-string and put `{total_bottles}` where the number belongs."
              ],
              solution: {
                "main.py": code`
                  people = 5

                  # Store the bottles for each person
                  bottles_each = 3

                  # Calculate the total and print the sentence
                  total_bottles = people * bottles_each
                  print(f"Pack {total_bottles} bottles")
                `
              }
            },
            quiz: [
              {
                ask: "A program runs `score = 5`, then `score = score + 2`, then `print(score)`. What does it print?",
                options: [
                  { text: "`5`", why: "The second line stored a new value, so the old one is gone." },
                  { text: "`7`", right: true, why: "The second line takes the old value, adds 2 and stores the result." },
                  { text: "`score + 2`", why: "Python calculates first. It would only print those words if they were between quote marks." }
                ]
              },
              {
                ask: "What is the difference between `print(name)` and `print(\"name\")`?",
                options: [
                  { text: "The first prints the stored value, the second prints the word name", right: true, why: "Quote marks turn it into plain text." },
                  { text: "There is no difference", why: "Try both. Without quote marks, Python looks up the variable." },
                  { text: "The second one gives an error", why: "Both work. The second prints the four letters n, a, m, e." }
                ]
              },
              {
                ask: "Which of these can be the name of a variable?",
                options: [
                  { text: "`team size`", why: "A name can't have a space in it. Use an underscore." },
                  { text: "`2teams`", why: "A name can't start with a number. `teams2` would work." },
                  { text: "`team_size`", right: true, why: "Letters, numbers and underscores are fine, as long as it doesn't start with a number." }
                ]
              }
            ],
            project: {
              title: "A card about you",
              kind: "python",
              brief: ["Write a program that prints a small card about you or your team. It shows a name, a few facts, and one number that Python calculates for you."],
              steps: [
                "Write five facts on paper. At least two of them have a number in them.",
                "Store each fact in a variable with a clear name.",
                "Print the card with f-strings, one line for each fact.",
                "Add a line that is calculated, such as your age in days or the hours you practiced this year.",
                "Change the values so the card describes a friend. Does every line still make sense?"
              ],
              files: {
                "main.py": code`
                  # A card about you. Store your facts here:
                  name = "..."

                  # Then print them:
                  print(f"Name: {name}")
                `
              }
            }
          },
          // ------------------------------------------------------------ LESSON 2
          {
            id: "input-and-types",
            title: "Ask a question",
            goal: "Read answers with input() and turn them into numbers.",
            minutes: 30,
            words: ["input", "string", "integer", "float", "type", "int", "user", "convert", "number"],
            explain: [
              "`input()` shows a question, waits for somebody to type, and gives back what they typed. Store it in a variable: `name = input(\"Your name: \")`.",
              "What comes back is always text, even if it looks like a number. Python calls text a **string** (`str`) and a whole number an **integer** (`int`). A number with a decimal point is a **float**.",
              "The type decides what Python does. With numbers, `2 + 3` is 5. With text, `\"2\" + \"3\"` is `\"23\"`, because adding two texts puts them side by side.",
              "To calculate with an answer, turn it into a number first. `int(\"12\")` gives 12, and `float(\"1.5\")` gives 1.5. If the text isn't a number, such as `int(\"twelve\")`, the program stops with a `ValueError`.",
              "On this site, you type the answers before you run the program, in the box **Answers for input()**. Each line is one answer. On your own computer you would type them while the program runs."
            ],
            demo: {
              kind: "python",
              answers: "Ana\n20",
              files: {
                "main.py": code`
                  name = input("Your name: ")
                  minutes = int(input("Minutes of practice per day: "))

                  per_week = minutes * 7
                  print(f"{name}, that is {per_week} minutes a week.")
                  print(f"In hours: {round(per_week / 60, 1)}")
                `
              },
              notes: [
                "`int()` goes around `input()`. Python works from the inside out: it asks first, then turns the answer into a number.",
                "Without `int()`, `minutes * 7` would repeat the text seven times: 20202020202020.",
                "`round(number, 1)` keeps one decimal, so you see 2.3 instead of 2.3333333333333335.",
                "Change the answers in the box and run it again. The program stays the same."
              ]
            },
            practice: {
              kind: "python",
              answers: "15",
              files: {
                "main.py": code`
                  age = input("Your age: ")
                  print(age)
                `
              },
              steps: [
                { task: "Run it. Then add a new last line: `print(age + 1)`. Run it again and read the error.", answer: "It is a `TypeError`. `age` holds the text \"15\", and Python can't add a number to a text." },
                { task: "Repair the first line, so `age` holds a number.", code: code`
                  age = int(input("Your age: "))
                ` },
                { task: "Replace both `print` lines with one full sentence: `Next year you will be 16`.", code: code`
                  print(f"Next year you will be {age + 1}")
                ` },
                { task: "Now put `fifteen` in the answer box and run it. What does Python say?", answer: "It is a `ValueError`: the text can't be turned into a number. Finished programs check an answer before they use it." }
              ]
            },
            exercise: {
              kind: "python",
              task: [
                "Your group wants to visit a museum. Write a program that asks two questions, in this order:",
                "1. How many people are going\n2. What one ticket costs, which can be a price such as 7.50",
                "Then print the total like this: `Total: 37.5`"
              ],
              answers: "5\n7.50",
              files: {
                "main.py": code`
                  # Ask for the number of people


                  # Ask for the price of one ticket


                  # Print the total

                `
              },
              tests: code`
                def test_example():
                    """5 people and 7.50 for a ticket: Total: 37.5"""
                    assert "Total: 37.5" in program.run("5", "7.50"), "I expected to see Total: 37.5"

                def test_other_values():
                    """3 people and 4.25 for a ticket: Total: 12.75"""
                    assert "Total: 12.75" in program.run("3", "4.25"), "I expected to see Total: 12.75"

                def test_questions():
                    """Both questions tell the person what to type"""
                    before_total = program.run("1", "1").split("Total")[0]
                    questions = [line for line in before_total.splitlines() if len(line) > 6]
                    assert len(questions) >= 2, "Put a question inside both input() brackets, for example input(\"How many people? \")"
              `,
              hints: [
                "You need `input()` twice. Store each answer under its own name.",
                "The number of people is whole, so `int()` fits. A price can have a decimal point. Which one fits there?",
                "Multiply the two numbers and print the result: `print(f\"Total: {people * price}\")`"
              ],
              solution: {
                "main.py": code`
                  # Ask for the number of people
                  people = int(input("How many people? "))

                  # Ask for the price of one ticket
                  price = float(input("Price of one ticket: "))

                  # Print the total
                  print(f"Total: {people * price}")
                `
              }
            },
            quiz: [
              {
                ask: "Somebody types 8. What does `input()` give back?",
                options: [
                  { text: "The number 8", why: "It looks like a number, but `input()` always gives back text." },
                  { text: "Nothing, until you use `int()`", why: "You do get something back: a text." },
                  { text: "The text \"8\"", right: true, why: "That's why you need `int()` or `float()` before you calculate." }
                ]
              },
              {
                ask: "What is `\"4\" + \"4\"`?",
                options: [
                  { text: "`8`", why: "That would be `4 + 4`, without quote marks." },
                  { text: "`\"44\"`", right: true, why: "Adding two texts puts them side by side." },
                  { text: "An error", why: "Adding text to text is fine. Adding a text and a number is the error." }
                ]
              },
              {
                ask: "Which line works for a price such as 2.99?",
                options: [
                  { text: "`price = float(input(\"Price: \"))`", right: true, why: "`float()` accepts numbers with a decimal point." },
                  { text: "`price = int(input(\"Price: \"))`", why: "`int()` accepts only whole numbers here, so 2.99 stops the program with a `ValueError`." },
                  { text: "`price = input(float(\"Price: \"))`", why: "This tries to turn the words Price: into a number. The question has to be asked first." }
                ]
              }
            ],
            project: {
              title: "A calculator you can use",
              kind: "python",
              brief: ["Make a small calculator that answers a question from your own life. For example: How much does my hobby cost per year? How many hours a month do I spend on my phone? How fast do I run?"],
              steps: [
                "Choose one question that needs a calculation.",
                "Write the calculation on paper and work out one example by hand.",
                "Ask for the values with `input()` and turn them into numbers.",
                "Print the answer in a full sentence, with the unit (minutes, dollars, kilometers).",
                "Test it with your example from paper. Both answers must match.",
                "Let somebody else type the answers without help. Which question confused them? Improve it."
              ],
              files: { "main.py": "# My calculator\n# Question it answers: ...\n" }
            }
          }
        ]
      },
      {
        title: "Choices and repetition",
        lessons: [
          // ------------------------------------------------------------ LESSON 3
          {
            id: "decisions",
            title: "Decisions with if",
            goal: "Let a program choose between different lines.",
            minutes: 35,
            words: ["if", "elif", "else", "condition", "true", "false", "compare", "indentation", "decision", "choice", "statement"],
            explain: [
              "So far, every line runs every time. With `if`, a program runs some lines only when something is true.",
              "A **condition** is a question with the answer `True` or `False`. `age >= 13` asks whether the age is 13 or more. You can compare with `==` (the same), `!=` (different), `<`, `>`, `<=` and `>=`.",
              "One `=` stores a value. Two of them, `==`, ask whether two values are the same.",
              "The lines that belong to an `if` start 4 spaces further to the right. Python uses these spaces to see where the block ends, so they are part of the code.",
              "`elif` is short for \"else if\". It checks another condition when everything above it was false. `else` catches all the cases that are left. Python goes from top to bottom and stops at the first condition that is true.",
              "You can combine conditions: with `and`, both must be true. With `or`, one is enough."
            ],
            demo: {
              kind: "python",
              answers: "3\n20",
              files: {
                "main.py": code`
                  temperature = int(input("Temperature at the summit: "))
                  wind = int(input("Wind in km per hour: "))

                  if temperature < -10 or wind > 70:
                      print("Turn back")
                  elif temperature < 5:
                      print("Go, but wear a warm layer")
                  else:
                      print("Good to go")

                  print("Check again in an hour")
                `
              },
              notes: [
                "With 3 and 20, the first condition is false and the second is true. Python prints the second message and skips the `else`.",
                "Try -15 and 10. The first condition is already true, so Python never looks at the others.",
                "The last line starts at the left edge. It belongs to no block, so it always runs."
              ]
            },
            practice: {
              kind: "python",
              text: "Build a program that prints the price of a bus ticket for any age.",
              answers: "12",
              files: {
                "main.py": code`
                  age = int(input("Age: "))
                `
              },
              steps: [
                { task: "Children under 6 travel for free. Print `Free` when the age is below 6.", code: code`
                  if age < 6:
                      print("Free")
                ` },
                { task: "From 6 to 17, a ticket costs 5. Add an `elif` that prints `5`.", answer: "You don't have to ask whether the age is 6 or more. Python only gets here if the first condition was false.", code: code`
                  elif age < 18:
                      print("5")
                ` },
                { task: "Everybody else pays 9. Which word catches all the cases that are left?", code: code`
                  else:
                      print("9")
                ` },
                { task: "Test the edges. Run it with 5, 6, 17 and 18, one after the other.", answer: "You should see Free, 5, 5 and 9. Mistakes often hide at the edges, for example `<=` where you meant `<`." }
              ]
            },
            exercise: {
              kind: "python",
              task: [
                "Rangers rate a trail by how many meters it climbs. Ask for the climb, then print one of these:",
                "| Climb | Print |\n|---|---|\n| below 0 | `Check the number` |\n| 0 to 299 | `Easy` |\n| 300 to 899 | `Moderate` |\n| 900 and up | `Hard` |"
              ],
              answers: "450",
              files: {
                "main.py": code`
                  climb = int(input("Climb in meters: "))

                  # Print Check the number, Easy, Moderate or Hard

                `
              },
              tests: code`
                def _shown(climb):
                    text = program.run(climb)
                    return [word for word in ["Check the number", "Easy", "Moderate", "Hard"] if word in text]

                def _expect(climb, word):
                    shown = _shown(climb)
                    assert shown == [word], f"For {climb} I expected only {word}, but I saw: {' and '.join(shown) or 'none of the four'}"

                def test_easy():
                    """120 meters is Easy"""
                    _expect(120, "Easy")

                def test_moderate():
                    """300 and 899 meters are Moderate"""
                    _expect(300, "Moderate")
                    _expect(899, "Moderate")

                def test_hard():
                    """900 and 2000 meters are Hard"""
                    _expect(900, "Hard")
                    _expect(2000, "Hard")

                def test_below_zero():
                    """-5 meters gives: Check the number"""
                    _expect(-5, "Check the number")

                def test_zero():
                    """0 meters is Easy"""
                    _expect(0, "Easy")
              `,
              hints: [
                "Start with the strange case: a climb below 0.",
                "After that, each `elif` needs only one comparison. Python gets there only if everything above was false.",
                "Look at the edges. 300 is already Moderate, so the condition for Easy is `climb < 300`."
              ],
              solution: {
                "main.py": code`
                  climb = int(input("Climb in meters: "))

                  if climb < 0:
                      print("Check the number")
                  elif climb < 300:
                      print("Easy")
                  elif climb < 900:
                      print("Moderate")
                  else:
                      print("Hard")
                `
              }
            },
            quiz: [
              {
                ask: "The condition of the `if` is true, and the condition of the `elif` below it is true as well. What happens?",
                options: [
                  { text: "Only the `if` block runs", right: true, why: "Python stops at the first condition that is true and skips the rest." },
                  { text: "Both blocks run", why: "That would happen with two separate `if` lines. An `elif` is only checked when everything above it was false." },
                  { text: "Only the `elif` block runs", why: "Python starts at the top, and the first condition is already true." }
                ]
              },
              {
                ask: "Which line checks whether `team` is Red?",
                options: [
                  { text: "`if team = \"Red\":`", why: "One `=` stores a value. Python reports a `SyntaxError` here." },
                  { text: "`if team == \"Red\":`", right: true, why: "Two `=` compare." },
                  { text: "`if team == Red:`", why: "Without quote marks, Python looks for a variable called Red and stops with a `NameError`." }
                ]
              },
              {
                ask: "The line is `if score > 10:` and the score is exactly 10. What happens?",
                options: [
                  { text: "The block runs", why: "10 is not more than 10." },
                  { text: "The block is skipped", right: true, why: "To include 10, write `>=`." },
                  { text: "Python reports an error", why: "The comparison is fine. Its answer is `False`." }
                ]
              }
            ],
            project: {
              title: "A story with choices",
              kind: "python",
              brief: [
                "Write a short story where the reader decides what happens. The program asks what to do, and every choice leads somewhere else.",
                "Type the reader's choices in the answer box, one per line. If an answer is missing, the story stops at that question. Read it, add the next answer and run it again."
              ],
              steps: [
                "Draw the story as a tree on paper: one start, two choices, and at least four endings.",
                "Print the beginning and ask for the first choice.",
                "Use `if`, `elif` and `else` for the different paths.",
                "Put the second question inside each path. Those lines start another 4 spaces further to the right.",
                "Decide what happens if somebody types something unexpected, and tell them what they can type.",
                "Test every path, including a wrong answer."
              ],
              files: {
                "main.py": code`
                  print("You reach a fork in the trail. It's getting dark.")
                  choice = input("Go left or right? ")

                  if choice == "left":
                      print("...")
                `
              }
            }
          },
          // ------------------------------------------------------------ LESSON 4
          {
            id: "loops",
            title: "Repeat with loops",
            goal: "Repeat lines with for and while, and add things up.",
            minutes: 40,
            words: ["loop", "for", "while", "range", "repeat", "break", "endless", "count", "total", "sum"],
            explain: [
              "A **loop** runs the same lines again and again, so you write them only once.",
              "Use `for` when you know how often. `for day in range(5):` runs its block five times, and `day` gets a new number each time: 0, 1, 2, 3, 4. Counting starts at 0 and stops before the 5.",
              "`range(1, 6)` starts at 1 and stops before 6, so you get 1, 2, 3, 4, 5.",
              "Use `while` when you don't know how often. It repeats as long as its condition is true. Something inside the loop has to change, or it never ends.",
              "A common pattern is the running total. Set a variable to 0 before the loop, and add to it inside the loop. After the loop it holds the sum.",
              "Don't worry about writing an endless loop here. The program is stopped after 20 seconds, or when you press Stop."
            ],
            demo: {
              kind: "python",
              files: {
                "main.py": code`
                  # We know how often: five days
                  for day in range(1, 6):
                      print(f"Day {day}: practice")

                  # We don't know how often: save until there is enough
                  savings = 0
                  weeks = 0
                  while savings < 100:
                      savings = savings + 15
                      weeks = weeks + 1

                  print(f"After {weeks} weeks you have {savings}")
                `
              },
              notes: [
                "`range(1, 6)` gives five numbers. The 6 is where it stops, and it isn't included.",
                "The `while` loop ends with 105. At 90 the condition was still true, so one more round ran.",
                "A block in a loop starts 4 spaces further to the right, like a block after `if`."
              ]
            },
            practice: {
              kind: "python",
              text: "Add up the meters of a three-day hike.",
              answers: "400\n650\n300",
              files: {
                "main.py": code`
                  total = 0

                  print(f"Total: {total} meters")
                `
              },
              steps: [
                { task: "Between the two lines, write a loop that prints `Day 1`, `Day 2` and `Day 3`.", code: code`
                  total = 0
                  for day in range(1, 4):
                      print(f"Day {day}")
                  print(f"Total: {total} meters")
                ` },
                { task: "Inside the loop, replace the `print` line with a question: how many meters did you climb that day? The three answers are already in the box.", code: code`
                  for day in range(1, 4):
                      meters = int(input(f"Meters on day {day}: "))
                ` },
                { task: "Still inside the loop, add the answer to `total`.", answer: "The last line now shows 1350.", code: code`
                  for day in range(1, 4):
                      meters = int(input(f"Meters on day {day}: "))
                      total = total + meters
                ` },
                { task: "Put 4 spaces in front of the last `print` line, so it belongs to the loop. Run it. What changed?", answer: "It prints a total after every day. Without the spaces it prints once, at the end. Move it back before you go on." }
              ]
            },
            exercise: {
              kind: "python",
              task: [
                "Write a training plan. It asks for the number of days. On day 1 you practice 10 minutes, and every day after that 5 minutes more than the day before.",
                "Print one line for each day, then the total. For 3 days it looks like this:",
                "```\nDay 1: 10 minutes\nDay 2: 15 minutes\nDay 3: 20 minutes\nTotal: 45 minutes\n```"
              ],
              answers: "3",
              files: {
                "main.py": code`
                  days = int(input("Number of days: "))
                  minutes = 10
                  total = 0

                  # Print one line for each day


                  # Print the total

                `
              },
              tests: code`
                def test_lines():
                    """3 days: every day has its own line"""
                    shown = program.run(3)
                    for line in ["Day 1: 10 minutes", "Day 2: 15 minutes", "Day 3: 20 minutes"]:
                        assert line in shown, f"I can't find this line: {line}"

                def test_total():
                    """3 days: Total: 45 minutes"""
                    assert "Total: 45 minutes" in program.run(3), "I can't find this line: Total: 45 minutes"

                def test_last_day():
                    """It stops after the last day"""
                    assert "Day 4" not in program.run(3), "With 3 days there shouldn't be a Day 4."

                def test_longer_plan():
                    """7 days: Day 7 has 40 minutes, and the total is 175"""
                    shown = program.run(7)
                    assert "Day 7: 40 minutes" in shown, "I can't find this line: Day 7: 40 minutes"
                    assert "Total: 175 minutes" in shown, "I can't find this line: Total: 175 minutes"

                def test_total_once():
                    """The total is printed once"""
                    assert program.run(4).count("Total") == 1, "Print the total after the loop, so it appears only once."
              `,
              hints: [
                "Use a `for` loop. `range(1, days)` stops one day too early. What do you have to change?",
                "Three things happen on every day: print the line, add `minutes` to `total`, and make `minutes` 5 bigger.",
                "The order matters. If you raise `minutes` before you print, day 1 already shows 15."
              ],
              solution: {
                "main.py": code`
                  days = int(input("Number of days: "))
                  minutes = 10
                  total = 0

                  # Print one line for each day
                  for day in range(1, days + 1):
                      print(f"Day {day}: {minutes} minutes")
                      total = total + minutes
                      minutes = minutes + 5

                  # Print the total
                  print(f"Total: {total} minutes")
                `
              }
            },
            quiz: [
              {
                ask: "How many times does `for i in range(4):` run its block?",
                options: [
                  { text: "3 times", why: "Count them: `i` is 0, 1, 2 and 3." },
                  { text: "4 times", right: true, why: "`i` is 0, 1, 2 and 3. That makes four rounds." },
                  { text: "5 times", why: "The 4 itself isn't included." }
                ]
              },
              {
                ask: "The only line inside `while lives > 0:` is `print(\"Still playing\")`. What goes wrong?",
                options: [
                  { text: "The loop never ends", right: true, why: "Nothing inside the loop changes `lives`, so the condition stays true." },
                  { text: "`while` doesn't work with numbers", why: "Comparing numbers is fine." },
                  { text: "It needs `range()`", why: "`range()` belongs to `for`. A `while` loop only needs a condition." }
                ]
              },
              {
                ask: "A program should ask for a password until it is correct. Which loop fits?",
                options: [
                  { text: "`for`, because a password has a fixed length", why: "The length doesn't tell you how many tries somebody needs." },
                  { text: "`while`, because nobody knows how many tries it takes", right: true, why: "It repeats as long as the password is wrong." },
                  { text: "Neither, `if` is enough", why: "An `if` checks only once." }
                ]
              }
            ],
            project: {
              title: "A plan to reach a goal",
              kind: "python",
              brief: ["Write a program that shows, week by week, how somebody reaches a goal: saving money, reading a book, or learning words in a new language."],
              steps: [
                "Choose a goal with a number in it, such as 300 pages.",
                "Ask for the goal and for the amount per week.",
                "Use a loop to print one line per week with the total so far.",
                "After the loop, print how many weeks it takes.",
                "Add a bar to each line. `\"#\" * 5` gives `#####`.",
                "Try strange values, such as 0 per week. What happens, and what should happen?"
              ],
              files: { "main.py": "# My plan to reach a goal\n" }
            }
          }
        ]
      },
      {
        title: "Bigger programs",
        lessons: [
          // ------------------------------------------------------------ LESSON 5
          {
            id: "lists-and-dictionaries",
            title: "Lists and dictionaries",
            goal: "Keep many values together and go through them.",
            minutes: 40,
            words: ["list", "dictionary", "append", "index", "key", "items", "len"],
            explain: [
              "A **list** holds many values in order: `tasks = [\"script\", \"filming\", \"editing\"]`. Each value has a place, and counting starts at 0. `tasks[0]` is the first one.",
              "`tasks.append(\"upload\")` adds a value at the end. `tasks.remove(\"script\")` takes one out. `len(tasks)` tells you how many there are.",
              "`for task in tasks:` goes through the list and gives you one value at a time.",
              "A **dictionary** holds pairs. Each pair has a **key**, which you use to look something up, and a value: `hours = {\"Ana\": 4, \"Ben\": 2}`. `hours[\"Ana\"]` gives 4, and `hours[\"Ana\"] = 5` changes it.",
              "`for name, amount in hours.items():` goes through all pairs, one at a time.",
              "Use a list for a row of things. Use a dictionary when you want to find something by its name."
            ],
            demo: {
              kind: "python",
              files: {
                "main.py": code`
                  tasks = ["write script", "film", "edit"]
                  tasks.append("upload")

                  for task in tasks:
                      print("-", task)
                  print("First:", tasks[0])
                  print("How many:", len(tasks))

                  hours = {"Ana": 4, "Ben": 2}
                  hours["Chi"] = 3                 # a new pair
                  hours["Ben"] = hours["Ben"] + 1  # a new value for Ben

                  for name, amount in hours.items():
                      print(f"{name}: {amount} hours")
                `
              },
              notes: [
                "A list has square brackets. A dictionary has curly brackets.",
                "You read from both with square brackets: a place number for a list, a key for a dictionary.",
                "`tasks[4]` would stop the program with an `IndexError`. There are four tasks, and their places are 0 to 3."
              ]
            },
            practice: {
              kind: "python",
              files: {
                "main.py": code`
                  scores = [12, 7, 15]
                `
              },
              steps: [
                { task: "Print the last score by using its place number.", answer: "Three values have the places 0, 1 and 2. `scores[-1]` works too: -1 always means the last one.", code: code`
                  print(scores[2])
                ` },
                { task: "Add the score 9 to the list. Then print how many scores there are.", code: code`
                  scores.append(9)
                  print(len(scores))
                ` },
                { task: "Go through the list and add up all scores. Then print the average: the total divided by the number of scores.", answer: "The average is 10.75. You can also write `sum(scores)`, but it helps to know how it works.", code: code`
                  total = 0
                  for score in scores:
                      total = total + score
                  print(total / len(scores))
                ` },
                { task: "Make a dictionary called `best` with two names and their best scores. Print one score by using the name.", code: code`
                  best = {"Ana": 15, "Ben": 12}
                  print(best["Ana"])
                ` }
              ]
            },
            exercise: {
              kind: "python",
              task: [
                "The dictionary `progress` holds how many lessons each person has finished.",
                "Print one line for everybody with **fewer than 3** lessons, such as `Ben needs help`. After that, print how many lessons the team finished together: `Team total: 14`",
                "The check also tries your program with a different team."
              ],
              files: {
                "main.py": code`
                  progress = {"Ana": 6, "Ben": 1, "Chi": 5, "Dev": 2}

                  # Print who needs help


                  # Print the team total

                `
              },
              tests: code`
                def test_needs_help():
                    """Ben and Dev need help"""
                    for name in ["Ben", "Dev"]:
                        assert f"{name} needs help" in program.output, f"I can't find this line: {name} needs help"

                def test_doing_fine():
                    """Ana and Chi are not on the list"""
                    for name in ["Ana", "Chi"]:
                        assert f"{name} needs help" not in program.output, f"{name} has 3 or more lessons and shouldn't be on the list."

                def test_total():
                    """Team total: 14"""
                    assert "Team total: 14" in program.output, "I can't find this line: Team total: 14"

                def test_other_team():
                    """It works for another team"""
                    shown = program.run_with(progress={"Eli": 3, "Fay": 0, "Gus": 8})
                    assert "Fay needs help" in shown, "In another team, Fay has 0 lessons and should be on the list."
                    assert "Eli needs help" not in shown, "In another team, Eli has exactly 3 lessons. That is not fewer than 3."
                    assert "Team total: 11" in shown, "In another team with 3, 0 and 8 lessons, the total should be 11."
              `,
              hints: [
                "Go through the pairs with `for name, lessons in progress.items():`",
                "Two things happen in the loop: an `if` decides whether to print the name, and the lessons are added to a total.",
                "Set `total = 0` before the loop. Print it after the loop, so it appears only once."
              ],
              solution: {
                "main.py": code`
                  progress = {"Ana": 6, "Ben": 1, "Chi": 5, "Dev": 2}

                  # Print who needs help
                  total = 0
                  for name, lessons in progress.items():
                      total = total + lessons
                      if lessons < 3:
                          print(f"{name} needs help")

                  # Print the team total
                  print(f"Team total: {total}")
                `
              }
            },
            quiz: [
              {
                ask: "`colors = [\"red\", \"blue\", \"green\"]`. What is `colors[1]`?",
                options: [
                  { text: "`\"red\"`", why: "Counting starts at 0, so red is `colors[0]`." },
                  { text: "`\"blue\"`", right: true, why: "Red has place 0, blue has place 1." },
                  { text: "`\"green\"`", why: "Green has place 2." }
                ]
              },
              {
                ask: "You want to look up the phone number of any team member. What fits best?",
                options: [
                  { text: "A dictionary with names as keys", right: true, why: "`phone[\"Ana\"]` finds the number by name." },
                  { text: "A list of phone numbers", why: "Then you'd have to remember whose number is at which place." },
                  { text: "One variable for each person", why: "That works for two people. For thirty it gets long, and you can't use a loop." }
                ]
              },
              {
                ask: "The dictionary `hours` has no key `\"Zoe\"`. What does `hours[\"Zoe\"]` do?",
                options: [
                  { text: "It gives 0", why: "Python doesn't guess a value. `hours.get(\"Zoe\", 0)` would give 0." },
                  { text: "It adds Zoe to the dictionary", why: "Only storing a value does that: `hours[\"Zoe\"] = 0`." },
                  { text: "It stops with a `KeyError`", right: true, why: "The error tells you which key is missing. `hours.get(\"Zoe\", 0)` is a way around it." }
                ]
              }
            ],
            project: {
              title: "An overview of something you own",
              kind: "python",
              brief: ["Turn a pile of things into a useful overview: a packing list, your books, the songs you can play, or equipment you share with others."],
              steps: [
                "Choose something real and write down at least six items.",
                "Decide whether a list or a dictionary fits. Write the reason in a comment.",
                "Print a neat overview with a loop.",
                "Print something calculated: a total, the most expensive item, or how many are missing.",
                "Add one item and remove another in the code. Is the overview still right?"
              ],
              files: { "main.py": "# My overview\n# I chose a ... because ...\n" }
            }
          },
          // ------------------------------------------------------------ LESSON 6
          {
            id: "functions",
            title: "Functions",
            goal: "Give a block of code a name, and use it again.",
            minutes: 45,
            words: ["function", "def", "return", "parameter", "call"],
            explain: [
              "A **function** is a block of code with a name. You write it once and use it as often as you like. `print` and `len` are functions that come with Python.",
              "You make your own with `def`. The names between the brackets are **parameters**: the values the function needs for its work.",
              "`return` hands a result back to the line that called the function. That line can store the result, print it or calculate with it.",
              "`print` only shows a value on the screen. If a function prints its result instead of returning it, the rest of your program can't use it.",
              "Variables you make inside a function exist only there. Values go in through the parameters and come out with `return`.",
              "A good function does one thing, and its name says which: `average(scores)`. Small functions are easy to test, because you know what goes in and what should come out."
            ],
            demo: {
              kind: "python",
              files: {
                "main.py": code`
                  def percent(done, total):
                      """Gives back how much is done, in percent."""
                      if total == 0:
                          return 0
                      return round(100 * done / total)


                  def bar(value):
                      """Draws a bar with one # for every 10 percent."""
                      full = value // 10
                      return "#" * full + "." * (10 - full)


                  ana = percent(3, 4)
                  ben = percent(1, 5)
                  print(f"Ana {bar(ana)} {ana}%")
                  print(f"Ben {bar(ben)} {ben}%")
                `
              },
              notes: [
                "The code inside a `def` waits until somebody calls the function. The first line that really runs here is `ana = percent(3, 4)`.",
                "The 3 goes into `done` and the 4 into `total`, because they stand in the same order.",
                "`return` ends the function at once. The check for 0 protects it: dividing by zero would stop the program.",
                "`//` divides and drops the decimals, so `75 // 10` is 7."
              ]
            },
            practice: {
              kind: "python",
              files: {
                "main.py": code`
                  def greet(name):
                      print("Hello " + name)


                  greet("Ana")
                `
              },
              steps: [
                { task: "Call the function two more times, with other names.", code: code`
                  greet("Ben")
                  greet("Chi")
                ` },
                { task: "Change the function so it returns the text instead of printing it. Run it. What do you see?", answer: "Nothing is printed. The function hands the text back, but no line uses it yet.", code: code`
                  def greet(name):
                      return "Hello " + name
                ` },
                { task: "Now print what the function gives back.", code: code`
                  print(greet("Ana"))
                ` },
                { task: "Add a second parameter, so `greet(\"Ana\", \"editor\")` gives back `Hello Ana, our editor`.", code: code`
                  def greet(name, role):
                      return f"Hello {name}, our {role}"
                ` },
                { task: "Call it with only one value and read the error.", answer: "Python says that 1 required argument is missing: `role`. The function needs two values now." }
              ]
            },
            exercise: {
              kind: "python",
              task: [
                "Write two functions. Both must use `return`.",
                "`average(numbers)` gets a list of numbers and gives back their average. For an empty list it gives back 0.",
                "`grade(score)` gives back `\"Excellent\"` for 85 and up, `\"Passed\"` for 50 to 84, and `\"Try again\"` below 50."
              ],
              files: {
                "main.py": code`
                  def average(numbers):
                      # Give back the average, or 0 for an empty list
                      return None


                  def grade(score):
                      # Give back "Excellent", "Passed" or "Try again"
                      return None


                  # Try your functions here
                  print(average([80, 90, 100]))
                  print(grade(72))
                `
              },
              tests: code`
                def _expect(name, value, expected):
                    result = program.get(name)(value)
                    assert result == expected, f"{name}({value}) gave back {result!r}, but it should be {expected!r}."

                def test_average():
                    """average([2, 4, 6]) is 4"""
                    _expect("average", [2, 4, 6], 4)

                def test_average_one():
                    """average([5]) is 5"""
                    _expect("average", [5], 5)

                def test_average_empty():
                    """average([]) is 0"""
                    _expect("average", [], 0)

                def test_excellent():
                    """grade(85) is Excellent"""
                    _expect("grade", 85, "Excellent")
                    _expect("grade", 100, "Excellent")

                def test_passed():
                    """grade(84) and grade(50) are Passed"""
                    _expect("grade", 84, "Passed")
                    _expect("grade", 50, "Passed")

                def test_try_again():
                    """grade(49) is Try again"""
                    _expect("grade", 49, "Try again")
              `,
              hints: [
                "`sum(numbers)` adds up a list, and `len(numbers)` counts it.",
                "What happens if you divide by the length of an empty list? Check for that case first and `return 0`.",
                "In `grade`, start with the highest score. A `return` ends the function, so the lines below only run for lower scores."
              ],
              solution: {
                "main.py": code`
                  def average(numbers):
                      if len(numbers) == 0:
                          return 0
                      return sum(numbers) / len(numbers)


                  def grade(score):
                      if score >= 85:
                          return "Excellent"
                      if score >= 50:
                          return "Passed"
                      return "Try again"


                  # Try your functions here
                  print(average([80, 90, 100]))
                  print(grade(72))
                `
              }
            },
            quiz: [
              {
                ask: "What is the difference between `return` and `print`?",
                options: [
                  { text: "`return` hands the value back to the program, `print` shows it on the screen", right: true, why: "Only a returned value can be stored or used in a calculation." },
                  { text: "There is no difference", why: "Try `x = print(5)`. You see 5 on the screen, but `x` holds `None`." },
                  { text: "`return` works only with numbers", why: "It can hand back any value: a text, a list, even another function." }
                ]
              },
              {
                ask: "The function `double(n)` contains `return n * 2`. What does `double(double(3))` give back?",
                options: [
                  { text: "6", why: "That is the inner call. Its result goes into the function once more." },
                  { text: "12", right: true, why: "The inner call gives 6, and the outer call doubles it." },
                  { text: "An error", why: "A call can stand inside another call, because the inner one gives back a value." }
                ]
              },
              {
                ask: "You wrote a function, but nothing happens when you run the program. What is the most likely reason?",
                options: [
                  { text: "You never called the function", right: true, why: "`def` only stores the function. A line such as `greet(\"Ana\")` runs it." },
                  { text: "Functions have to be in their own file", why: "They can be, but they don't have to be." },
                  { text: "The function needs an `input()`", why: "Functions get their values from the brackets." }
                ]
              }
            ],
            project: {
              title: "Team Progress Tracker",
              kind: "python",
              brief: [
                "Build a program that shows how far each member of a team is. It uses everything from this course: variables, decisions, loops, a dictionary and functions.",
                "This is version 1. A real team can use it, tell you what's missing, and you can improve it."
              ],
              steps: [
                "Write an example of the finished report by hand. What should your team see first?",
                "Store your team in the dictionary: each name with the number of finished tasks.",
                "Write a function `percent(done, total)` and test it with three examples.",
                "Write a function that gives back one line of the report for one person.",
                "Print the line for everybody, then the average of the whole team.",
                "Try a person with 0 tasks and a team with nobody in it. Repair what breaks.",
                "Show it to your team. Write down one improvement for version 2."
              ],
              files: {
                "main.py": code`
                  # Team Progress Tracker, version 1

                  TASKS = 10  # how many tasks each person has

                  team = {
                      "Ana": 7,
                      "Ben": 4,
                  }


                  # Write your functions here


                  # Print the report here
                  for name, done in team.items():
                      print(name, done)
                `
              }
            }
          }
        ]
      }
    ]
  });
})();
