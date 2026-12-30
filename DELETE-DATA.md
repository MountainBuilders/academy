# When somebody asks you to delete their data

The site promises an answer after 30 days at the latest (`deleteDays` in `js/config.js`). Do it sooner if you can. This list isn't legal advice, and no lawyer has checked it.

People find everything on the page **Delete my data** (`#/delete-data`). They can empty their own browser and delete their own account there. The rest arrives as an email, and this is what you do then.

## 1. Is it really them?

- The email comes from the address of the account or of the earlier emails: that's enough.
- It comes from another address: answer to the **old** address and ask for a yes from there.
- A parent writes about a child: ask only what you need to find the data, such as the email address or the Discord name the child used. Send what you find to the old address or tell the parent in general words ("one email with a certificate"), until you're sure who they are.
- **Never ask for a passport, an ID card, a birth date or a photo.** Then you'd have more private data, not less.

## 2. The account

1. Open [the Firebase console](https://console.firebase.google.com), your project, then **Authentication > Users**. Search for the email address and copy the **User UID**.
2. Open **Firestore Database > Data > students** and click the document with this UID. Does it have a collection called `private`? Delete that one first, or it stays behind. Then delete the document.
3. Go back to **Authentication > Users**, open the menu at the end of the line and press **Delete account**.

No such email under Users? Then there's no account.

## 3. Emails

1. In Gmail, search for `from:name@example.com OR to:name@example.com` with their address. Look at the results, then delete them.
2. Open **Trash** and **Spam**, search again and press **Delete forever**.
3. Delete files you saved from these emails: certificates, pictures, projects. Look in **Downloads** and in Google Drive too.
4. Gmail remembers addresses. Search for them in [Google Contacts](https://contacts.google.com), also under **Other contacts**, and delete them.
5. Is something of theirs on the website, for example in the Showcase? Take it down.

## 4. Discord

1. In the folder `mountain-builders-bot`, double-click **forget-someone.bat**. It asks for the Discord ID, shows what it found, and deletes only after you type `yes`.
2. It shows links to tickets and tasks that are still on the server. Open them and delete the ticket channel or the message. Copy the links first, because the bot has forgotten them.
3. Messages this person wrote in the channels: they can delete those themselves. If they can't, search for `from: name` in Discord and delete them by hand.
4. Is somebody younger than 13? Discord doesn't allow that. Tell a parent if you can, and report the account to Discord.

## 5. Answer, then delete the request too

Send the answer. Then delete this conversation as in step 3. If you want to remember that you did it, write down only the date and "1 request done", without a name.

## If you notice that somebody is younger than 15

You don't have to wait until somebody asks.

1. Don't ask the child for more information, and don't ask for a parent's address.
2. Is there a way to reach a parent, for example because the parent wrote before? Tell the parent, with the text below. If not, send the text for the child to the address you have.
3. Then do steps 2 to 4 above.

## Texts you can copy

**Done, to the person**

> Hello,
>
> it's done. We deleted: [your account and its online copy / your emails and their attachments / what our Discord bot saved about you, and your tickets].
>
> Google can need up to 180 days until your sign-in has also left its backups. What's saved in your own browser, only you can delete: open the site there, go to "Delete my data" and press the first button.
>
> We're deleting this conversation now too.
>
> Mountain Builders

**To a parent who asked**

> Hello,
>
> thank you for writing. This is what we had about your child: [for example: one email with a certificate, and an account with lesson progress]. We have deleted all of it.
>
> Google can need up to 180 days until the sign-in has also left its backups. The lessons on your child's device are only in the browser there. To delete those too, open the site on that device, go to "Delete my data" and press the first button.
>
> Your child can still use every lesson without an account and without giving us anything. If you have a question, just answer this email. If not, we delete this conversation in a week.
>
> Mountain Builders

**To a parent, when you noticed it yourself**

> Hello,
>
> your child [made an account on our site / wrote us an email / opened a ticket on our Discord server]. That is only for people aged 15 or older, so we have deleted it. This is what it was: [for example: an email address and lesson progress].
>
> Your child did nothing bad. Every lesson works without an account, and nothing is sent to us then. If you have a question, just answer this email.
>
> Mountain Builders

**To a child, when you can't reach a parent**

> Hello,
>
> accounts and emails to us are only for people aged 15 or older, so we have deleted what you sent us. You did nothing wrong, and you can still use every lesson without an account.
>
> Please show this email to a parent or guardian. They can write to us if they have a question. Please don't send us any more information about yourself.
>
> Mountain Builders
