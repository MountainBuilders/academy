// privacy.js = what happens with a visitor's information. Keep it true: change it when the site changes.
window.MB = window.MB || {};

(() => {
  const { el } = MB;
  const out = (href, words) => el("a", { href, target: "_blank", rel: "noopener" }, words);
  const part = (title, ...inside) => el("section", { class: "panel stack" }, el("h2", null, title), inside);

  MB.pages.privacy = () => {
    const { email } = MB.config, { on, sponsors } = MB.partners;
    return {
      title: "Privacy",
      content: [
        MB.pageHeader({ title: "Privacy", text: "What this site saves, and who else is involved." }),
        part("Delete what we have about you",
          el("p", null, "One page has it all: this device, your account, your emails, what our Discord bot saved, and a way for parents to have their child's data deleted."),
          el("div", { class: "row" }, MB.button({ label: "Delete my data", icon: "trash-2", href: "#/delete-data" }))),
        part("What we save",
          MB.account.on
            ? el("p", null, "You don't need an account. Without one, your name, progress, test results, learning time, notes, projects, chats and certificates stay in your own browser, on your own device, and Mountain Builders can't see them.")
            : el("p", null, "There are no accounts. Your name, progress, test results, learning time, notes, projects, chats and certificates are saved in your own browser, on your own device. Mountain Builders can't see them."),
          el("p", null, "You can delete all of it with \"Erase everything\" in ", el("a", { href: "#/settings" }, "Settings"), ".")),
        part("We ask before we save",
          el("p", null, "On your first visit, we ask if this site may save data in your browser. Until you press Allow, your work is only in the open page and is gone when you close or reload it. If you say no, we ask again next time, because we can't remember your answer without saving it. Do you have work here from before we asked? You still see it, but nothing new is saved until you press Allow. If you say no, it's deleted from this browser."),
          el("p", null, "If you allow it, your browser keeps your work, your settings, your sign-in and the files for Python. When you sign in, Google can also use its own cookies. We use no cookies for ads or tracking."),
          el("p", null, "One thing we can't switch off: like on every website, your browser may keep a copy of the pages and pictures it showed you, so they open faster (its cache). You can empty it in your browser's settings."),
          el("p", null, "You can change your answer at any time in ", el("a", { href: "#/settings" }, "Settings"), ".")),
        MB.account.on && part("If you make an account",
          el("p", null, `Accounts are for people aged ${MB.account.minimumAge} or older. We ask for your age, but we don't save it.`),
          el("p", null, "We save your email address and an online copy of your work: your name, progress, test results, learning time, notes, projects, prompts and certificates. If you use the Google button, Google also gives us the name and picture of your Google account. Chats, backgrounds and settings stay in your browser."),
          el("p", null, "We use this only to sign you in and to give you your work on any device. We don't sell it or use it for ads. Other students can't see it. The people who run Mountain Builders could open it in the database, for example to fix a problem."),
          el("p", null, "It's kept until you delete it. \"Delete account\" on the ", el("a", { href: "#/account" }, "Account page"), " removes your account and the online copy. Google, which stores it for us, can need up to 180 days until your sign-in has also left its backups.")),
        part("Health and Fitness",
          el("p", null, "Its questions are about your age, health, sleep and food. Your answers, your plan, your shopping list and what you track are saved only in this browser, even if you have an account. They aren't in backup files either, and Mountain Builders can't see them. Height, weight and sex are optional. We only ask healthy adults for them, and you can empty those boxes again."),
          MB.config.accounts.healthCopy && el("p", null, "Adults who are signed in can switch on a copy in their account, under \"My answers\". Then Google stores it for us, and the people who run Mountain Builders could open it. Other users can't. Switching it off deletes the copy, and so does deleting the account."),
          el("p", null, "Questions on the page \"Ask\" are answered in your browser and forgotten when you close it. If the site runs with a real AI, it asks for your okay before anything is sent."),
          el("p", null, "\"Delete my plan and answers\" on the ", el("a", { href: "#/fitness" }, "Health and Fitness"), " page removes them. So does \"Erase everything\" in Settings. If other people use this device, delete them when you're done.")),
        part("When you write to us",
          el("p", null, `Emails go to ${email}. We then see your email address and whatever you write or attach, such as a certificate with your name. If you want us to delete it, `, el("a", { href: "#/delete-data" }, "this page writes the email for you"), ". Then we delete your emails, also from the trash, and files we saved from them."),
          el("p", null, "If you're under 18, ask a parent or guardian before you send us anything.")),
        part(`If you're under ${MB.config.accounts.minimumAge}`,
          el("p", null, `Everybody can read the lessons, but accounts, joining and emails to us are only for people aged ${MB.config.accounts.minimumAge} or older. We don't want personal information from anybody younger. If we find out that we have some, we delete it, and we tell a parent if we have a way to reach one.`),
          el("p", null, "Parents and guardians can ask what we have about their child, and have it deleted. ", el("a", { href: "#/delete-data/child" }, "How that works"), `. Or write to ${email}.`)),
        // What the bot really stores: bot/memory.py in the folder mountain-builders-bot. Change this part when the bot changes.
        part("Our Discord server",
          el("p", null, "Discord runs the server and sees everything you do there. Our own bot helps the team. It doesn't read or save the messages you write. It saves these things on a computer of Mountain Builders:"),
          el("ul", { class: "why-list" },
            el("li", null, el("strong", null, "Tasks: "), "the text, when it's due, and the Discord numbers (IDs) of the person who does it, who made it and who finished it."),
            el("li", null, el("strong", null, "Tickets: "), "the ID of the person who opened one, when it was opened and closed, and who closed it. What you write stays in the ticket's channel on Discord."),
            el("li", null, el("strong", null, "The team's requests to the bot: "), "what they typed, with their name and ID."),
            el("li", null, el("strong", null, "Numbers for each day: "), "how many people joined and left, and how many messages and tickets there were, without names.")),
          el("p", null, "If the team asks the bot for a plan, the AI company Anthropic gets the request, the names of channels and roles, and how many members there are. It doesn't get your messages, or a list of members."),
          el("p", null, "The bot keeps this until we delete it. If you want that, ", el("a", { href: "#/delete-data" }, "ask us to delete it"), ". We then remove your ID, your name and your texts from the bot's memory, and delete your tickets and tasks on the server. The daily numbers stay, because they don't say who it was.")),
        part("Other companies",
          el("p", null, "Like every website, this one runs on somebody's computers. These companies can see your internet address (IP address) when your browser asks them for something:"),
          el("ul", { class: "why-list" },
            el("li", null, el("strong", null, "GitHub"), " stores and delivers this site. ", out("https://docs.github.com/privacy", "GitHub's privacy statement")),
            MB.account.on && el("li", null, el("strong", null, "Google Firebase"), " runs the accounts and stores the online copies. Your browser contacts it only when you open the Account page or are signed in. ", out("https://firebase.google.com/support/privacy", "Privacy at Firebase")),
            el("li", null, el("strong", null, "jsDelivr"), " delivers Python, the first time you run Python code. ", out("https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net", "jsDelivr's privacy policy")),
            // Only shown once a lesson has a video of your own. YouTube's rules ask for these words and for both links.
            Object.keys(MB.lessonVideos).length > 0 && el("li", null, el("strong", null, "YouTube"), " is contacted only when you play a video. The player belongs to YouTube (YouTube API Services). We use its version with more privacy. YouTube says that what you watch in it isn't used to choose videos or ads for you elsewhere. When you play a video, ",
              out("https://www.youtube.com/t/terms", "YouTube's Terms of Service"), " and ", out("https://policies.google.com/privacy", "Google's privacy policy"), " apply.")),
          el("p", null, "Links to Discord, YouTube, Instagram and other sites take you to places with their own rules.")),
        part("Ads",
          MB.usesGoogleAds() ? [
            el("p", null, "This site shows ads from Google. Google and its partners use cookies to show and count ads, and may use earlier visits to this or other websites. We ask Google not to base the ads on what you did before."),
            el("p", null, "You can switch off personalized ads in ", out("https://adssettings.google.com", "Google's Ads Settings"), ". Read ", out("https://policies.google.com/technologies/partner-sites", "how Google uses information from sites like this one"), ".")
          ] : el("p", null, on && sponsors.length ? "Some pages show a sponsor. It's a normal picture and link from this site, without cookies or tracking." : "We show no ads right now. If that changes, this page will say how they work."),
          Object.keys(MB.lessonVideos).length > 0 && el("p", null, "YouTube can show its own ads in its player, for example before a video starts. We can't switch them off.")),
        part("Questions", el("p", null, `Write to ${email}. The rules for using this site are in the `, el("a", { href: "#/terms" }, "Terms of Use"), "."), el("p", { class: "hint" }, "Last changed on December 30, 2026."))
      ]
    };
  };
})();
