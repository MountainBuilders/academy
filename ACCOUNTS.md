# Accounts: the backend of the academy

Students can make an account, and their progress and projects follow them to any device. Nobody needs one: every lesson works without it.

**Accounts are switched off** until the four values under `accounts` in `js/config.js` are filled in.

## How it works

The site is on GitHub Pages, which can only deliver files. The backend is [Firebase](https://firebase.google.com), a service from Google.

| Piece | What it does |
|---|---|
| Firebase Authentication | Knows who somebody is: Google button, or email and password. Sends the emails to confirm an address and to reset a password. |
| Cloud Firestore | The database. Each student has one document, `students/<their id>`. |
| `firestore.rules` | The locks. Only the owner can open, change or delete their document. |
| `js/services/account.js` | Signs people in and copies their work to the database |
| `js/pages/account.js` | The Account page |

The site always saves in the browser first and online up to 15 seconds later. If a student worked on two devices, both versions are joined, and finished work is never lost.

**Saved online:** name, progress, notes, projects, prompts, certificates. **Never sent:** chats, backgrounds, settings.

## Switch it on (about 15 minutes)

Firebase sometimes renames its buttons, so the words may differ a little. Choose the free **Spark** plan. It doesn't ask for a card.

1. Go to [console.firebase.google.com](https://console.firebase.google.com), sign in with the Mountain Builders Google account and create a project. You don't need Google Analytics.
2. Open **Authentication** and press **Get started**. Under **Sign-in method**, switch on **Email/Password** and **Google**.
3. In **Authentication > Settings > Authorized domains**, add `mountainbuilders.github.io`.
4. Open **Firestore Database** and press **Create database**. Choose a location near your students (it can't be changed later) and **production mode**.
5. In **Firestore Database > Rules**, delete what is there, paste everything from `firestore.rules` and press **Publish**. **Don't skip this step.**
6. Open **Project settings** (the gear). Under **Your apps**, press the web button `</>`, type a name and register the app. You don't need Firebase Hosting.
7. Firebase shows a block called `firebaseConfig`. Copy `apiKey`, `authDomain`, `projectId` and `appId` into `js/config.js`.

These four values aren't secret. Every visitor's browser needs them, and the rules protect the data. A **service account key** (a `.json` file) is secret: this site doesn't need one, so never make one for it or upload one.

## Health answers (switched off until you do this)

Health and Fitness keeps its answers in the browser. Adults can also save a copy in their account, so they have it on another device. To allow that:

1. Publish the newest `firestore.rules` again (step 5 above). The new part has the name `private/health`.
2. In `js/config.js`, change `healthCopy: false` to `healthCopy: true`, and upload the site.
3. Try it with your own account: **Health and Fitness > My answers > Save a copy in my account**. Switch it off again and check in the Firebase console that `students/<id>/private/health` is gone.

Think about it first. These are health answers, and everybody who can open your Firebase project can read them. Give as few people as possible access to the project, and turn on two-step sign-in for them.

## Test it before you tell students

1. Make an account with your own email, finish an exercise and wait until the Account page says "Saved online".
2. Sign in on another device. Your progress should be there.
3. Make a second account. It must not see anything from the first.
4. Delete the second account. Its document should be gone in Firestore.

## For developers

- Make your **own** free Firebase project and put its values in your copy of `js/config.js`. Don't put them in a pull request, and never test with real student data.
- The Google button needs a web address, so it doesn't work when you double-click `index.html`. Run `python -m http.server` in this folder and open `http://localhost:8000`.
- Changes to `firestore.rules` only count after somebody publishes them in the Firebase console.

## What it doesn't do yet

- Grades and certificates are still made in the student's browser, so somebody who knows how can fake them. A public certificate check needs grading on a server first.
- There's no admin page and no list of students on the site. You can see accounts in the Firebase console.
- AI Chat isn't connected.
- It doesn't send news emails.

Somebody wants their data deleted? [DELETE-DATA.md](DELETE-DATA.md) has every step.
