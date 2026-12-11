# Arc 1. Become the CFSO. Cadet lessons. points 10. order 101-118.

# Hand-built page: _lessons/a1-01-passport.md and _layouts/passport.html.
add(dict(
    slug="a1-01-passport",
    title="Your CFSO Passport",
    description="Start as the family security helper, with a parent as co-pilot and points that stay on this computer.",
    summary="Sign a paper passport, learn the co-pilot rule, and see how points stay in this browser.",
    arc=1, number=1, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=101,
    mission="Read the co-pilot rule aloud, write Cadet on a paper passport, and have a parent sign it. The name stays on paper.",
    goal="By the end, you will have a signed paper passport and you will know that a parent shares every important key.",
    analogy="The family is a small fort. The rules are the gate. A chief who opens the gate alone can lock everyone inside.",
    before="A parent is in the room. You have a pencil and paper. You are not logged in to the router. No payment card is on the table.",
    parent="You sign the paper passport. You keep every admin password. " + PILOT,
    wrong="Changing the Wi-Fi name as a joke, photographing a recovery code, or typing a real password into this public blog. Undo: stop, close the page, and tell a parent what was typed.",
    quiz_q="Who is allowed to approve a payment card?",
    quiz_a="A parent. A kid does not type the card, even when a page says the trial is free.",
    learn="Two house words, then the parent guide.",
    links=[("/appendix/cfso/", "CFSO"), ("/parents/", "Parent guide"), ("/roadmap/", "Roadmap")],
    lead="You are the chief of a small fort, and the first job is to learn the gate rules.",
    steps="""
1. Say the mission out loud: look after the family's photos, schoolwork, and messages, and keep the house online.
2. You are the {% include term.html t="CFSO" %}. That means Chief Family Security Officer. A parent is the {% include term.html t="co-pilot" %}. You read. A parent types secrets.
3. Your {% include term.html t="rank" %} starts at Cadet. {% include term.html t="points" %} go up when you finish a lesson. They are saved as {% include term.html t="local storage" %} in this browser. There is no account and no public name.
4. A {% include term.html t="mission" %} is a real task in the house. Ticking a box is not the mission. Doing the thing is the mission.
5. The {% include term.html t="quiz" %} at the end is a quick check. A {% include term.html t="parent check" %} means a parent saw you do the mission.
6. Write your first name on paper only. Draw a badge and write Cadet. A parent signs it. That paper is your first {% include term.html t="certificate" %}. It is a learning certificate from this blog, not an official qualification.
7. Checkpoint: the paper has a signature, and nobody typed a password into this website.
""",
))

# Hand-built page: _lessons/a1-02-passwords.md and _layouts/passwords.html.
add(dict(
    slug="a1-02-passwords",
    title="Passwords That Don't Suck",
    description="Make a long passphrase you can remember, and stop reusing one secret everywhere.",
    summary="Learn why a long passphrase beats a short jumble, without saving it on a real account yet.",
    arc=1, number=2, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=102,
    mission="Write three passphrase rules on paper and, with a parent, mark yes or no to we reuse a password, without saying any password out loud.",
    goal="By the end, you will be able to judge a passphrase without saying a real one aloud.",
    analogy="A password is a spoken door code. A short code is easy to overhear. A long silly sentence is hard to guess and easy for you to remember.",
    before="Finish Your CFSO Passport first. Paper and a pencil. Do not open a real account yet.",
    parent="You listen for reused secrets without asking the child to recite them. " + PILOT,
    wrong="Writing a real password on a sticky note that rides in a school bag. Fix: tear it up after the practice. Undo: if a real password was written, a parent changes it from memory, not from the note.",
    quiz_q="Which passphrase is stronger?",
    quiz_a="A long sentence of several words you can picture. A short word with one symbol swapped in is still short.",
    learn="The words for this lesson live in the appendix.",
    links=[("/appendix/password/", "Password"), ("/appendix/passphrase/", "Passphrase"), ("/lessons/a1-03-family-vault/", "Next: The Family Vault")],
    lead="A short password is a short joke. Strangers have already heard the short ones.",
    steps="""
1. A {% include term.html t="password" %} is a secret you type to open an {% include term.html t="account" %}. You will not type a real one into this page.
2. A {% include term.html t="passphrase" %} is a password made of several words. Length matters more than a single clever symbol.
3. Write three rules on paper: long, unique, and not your pet or your birthday. Unique means the mail account and the game account do not share a secret.
4. Invent a practice passphrase about a silly sandwich. Say the rules out loud. Then tear that paper up. It was practice, not a real key.
5. With a parent, answer only yes or no: does this family reuse one password in more than one place? Do not say the password.
6. Checkpoint: the rules are on paper, and no real secret was spoken into the room for fun.
""",
))

# Hand-built page: _layouts/vault.html. gen_lessons.py skips this slug.
add(dict(
    slug="a1-03-family-vault",
    title="The Family Vault",
    description="A parent opens a password manager vault. You watch. You do not leave as the only person who knows the master password.",
    summary="Open a family password vault with a parent holding the master password.",
    arc=1, number=3, part="1 of 2", rank="Cadet", cost="0 EUR", points=10, order=103,
    mission="A parent creates the vault and opens it once. You see that it opens. You do not leave as the only person who knows the master password.",
    goal="By the end, a parent-owned vault opens, and you know you are not the only key holder.",
    analogy="A password manager is a key ring with a lock. The master password is the one key that opens the ring. A parent keeps that key.",
    before="Finish Passwords That Don't Suck. A parent picks a free password manager. Bitwarden is the example on this blog because a free vault exists and the app is open source. VERIFY the current free plan before you rely on sharing. A phone or a computer the family already owns. No Pi and no server today.",
    parent="You create the account. You type the master password. You store a copy for the envelope later. The child does not become the only owner. " + PILOT,
    wrong="Letting the child walk away as the only person who knows the master password. Fix: a parent sets a new master password they know. Undo: use the service's own recovery steps, which a parent reads on the official site.",
    quiz_q="Who must know the master password?",
    quiz_a="A parent. The child may have a login, and a parent still has the master password.",
    learn="Read the vault words, then continue to part 2.",
    links=[("/appendix/password-manager/", "Password manager"), ("/appendix/vault/", "Vault"), ("/lessons/a1-04-three-keys/", "Next: Three Keys Move In")],
    lead="The family needs one locked key ring, and a parent holds the key to the ring.",
    steps="""
1. A {% include term.html t="password manager" %} is an app that remembers logins so you do not reuse one password everywhere.
2. The {% include term.html t="vault" %} is the locked box inside that app. The {% include term.html t="master password" %} opens it. A parent chooses it and can say it. You do not write it on this website.
3. A parent installs the app from the project's own site or the phone's official store. This lesson does not add extra install flags.
4. A parent creates the vault. If the free plan cannot be shared, stop and write that on paper. A parent will pick another free manager. Do not type a payment card to upgrade.
5. Open the vault once together. Lock it before anyone stands up.
6. Checkpoint: the vault opens for a parent, and you are not the only person who can open it.
""",
))

# Hand-built in _layouts/keys.html. Do not regenerate this lesson from the draft below.
add(dict(
    slug="a1-04-three-keys",
    title="Three Keys Move In",
    description="Save three real logins in the family vault. A parent types every secret.",
    summary="Move three real logins into the vault, with a parent typing each secret.",
    arc=1, number=4, part="2 of 2", rank="Cadet", cost="0 EUR", points=10, order=104,
    mission="Save three real logins. A parent types every secret. Open one entry and lock the vault before you stand up.",
    goal="By the end, three real logins live in the vault and the vault is locked again.",
    analogy="Each login is one key on the ring. You hang the key. You do not shout the shape of the teeth.",
    before="The Family Vault, part 1, is done. The vault opens for a parent. Pick three accounts the family already uses, such as email, school, and one shop.",
    parent="You type every secret. You do not read a password aloud for the child to copy. " + PILOT,
    wrong="Saving a password in a note on this public blog, or in a shared family photo album. Fix: delete the note. Undo: change that password from the vault, with a parent.",
    quiz_q="What do you save for each login?",
    quiz_a="The site name, the username, and the secret. A parent types the secret.",
    learn="Then add the second lock.",
    links=[("/appendix/username/", "Username"), ("/appendix/login/", "Login"), ("/lessons/a1-05-second-lock/", "Next: The Second Lock")],
    lead="Three keys on the ring are enough for today. The rest can move later.",
    steps="""
1. A {% include term.html t="username" %} is the name an account goes by. It is not as secret as a password, and you still do not post it here.
2. A {% include term.html t="login" %} is the moment the username and the secret match and the account opens.
3. Pick three accounts with a parent. For each one, a parent adds an entry: site name, username, secret.
4. Open one entry to see that the secret is there. Do not read it across the room. Lock the vault.
5. If a site offers to save the password in the browser too, a parent decides. One key ring is the goal, not three half-copies.
6. Checkpoint: three entries exist, and the vault is locked.
""",
))

# Hand-built in _layouts/second.html. Do not regenerate this lesson from the draft below.
add(dict(
    slug="a1-05-second-lock",
    title="The Second Lock",
    description="Turn on two-factor authentication for the vault or a parent email, and print the recovery codes.",
    summary="Add a second lock to the vault or email, and leave the recovery codes with a parent.",
    arc=1, number=5, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=105,
    mission="Turn on two-factor authentication for the vault or the parent's email. Print the recovery codes and leave them with the parent.",
    goal="By the end, one important account has a second lock, and the recovery codes are on paper with a parent.",
    analogy="The password is the door key. The second lock is a bolt only your pocket can open. A text message is a bolt that someone else can sometimes steal.",
    before="Three Keys Move In is done. A parent has a phone. You will turn on one second lock, not every account in the house.",
    parent="You approve the authenticator app from the official store. You keep the printed codes. " + PILOT,
    wrong="Turning on a second lock and throwing away the recovery codes. Fix: if the account still shows the codes, print them now. Undo: a parent uses the account's official recovery page while still logged in.",
    quiz_q="Why is an authenticator app a better second lock than a text message?",
    quiz_a="A text message can be redirected. The app's code stays on a device a parent holds.",
    learn="Recovery codes wait for the envelope lesson. Do not photograph them.",
    links=[("/appendix/two-factor-authentication/", "Two-factor authentication"), ("/appendix/recovery-code/", "Recovery code"), ("/lessons/a1-06-passkeys/", "Next: Tap Instead of Type")],
    lead="A stolen password should not be enough to open the family's front door.",
    steps="""
1. {% include term.html t="two-factor authentication" %} is a second lock. After the password, the site asks for another proof.
2. An {% include term.html t="authenticator app" %} shows a short code that changes. A parent installs it from the official store.
3. {% include term.html t="SMS" %} means a text message. This course treats a text message as a weaker second lock. Use it only if the site has no app choice.
4. A parent turns on the second lock for the vault or for the parent's email. Follow that site's own security page. This lesson does not invent the clicks.
5. A {% include term.html t="recovery code" %} is a backup code if the phone is lost. Print the codes or write them by hand. Leave them unfolded with a parent. No photo.
6. Checkpoint: the account asks for the second lock, and a parent is holding the paper codes.
""",
))

# Hand-built in _layouts/passkeys.html. Do not regenerate this lesson from the draft below.
add(dict(
    slug="a1-06-passkeys",
    title="Tap Instead of Type",
    description="Add one passkey on a site that offers it, or stop when the security page has no passkey switch.",
    summary="Create one passkey with a parent, or prove the site does not offer one yet.",
    arc=1, number=6, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=106,
    mission="Add one passkey on a site the parent already uses, or stop when that site's security page has no passkey switch. Show the page either way.",
    goal="By the end, you will have one passkey, or a written note that the chosen site has no passkey switch yet.",
    analogy="A passkey is a house key that stays in your pocket. You show the pocket. You do not recite the key.",
    before="The Second Lock is done. A parent picks one site the family already uses. VERIFY that site's security page. Many sites still have no passkey switch, and stopping is a finished lesson.",
    parent="You approve the device that will hold the passkey. You stay able to log in another way. " + PILOT,
    wrong="Removing the password on the only family email before a second way in is tested. Fix: stop before any remove button. Undo: use the recovery codes from the last lesson.",
    quiz_q="What do you do if the site has no passkey switch?",
    quiz_a="You stop. Showing that page to a parent is the mission. You do not hunt for a random tutorial.",
    learn="Mailbox rules come next.",
    links=[("/appendix/passkey/", "Passkey"), ("/lessons/a1-07-mailbox/", "Next: Mailbox Rules"), ("/parents/", "Parent guide")],
    lead="Some doors open when you tap a device, and some doors are not ready for that yet.",
    steps="""
1. A {% include term.html t="passkey" %} is a login key stored on a device. You do not type it.
2. A parent opens the security page of one real account. Look for a passkey or a security-key choice. The label differs by site. VERIFY the words on that page today.
3. If the switch is there, a parent adds one passkey on a phone or computer the family keeps. Then sign in once the new way, and keep the old way until that test works.
4. If the switch is missing, write the site name on paper and the words no passkey switch today. That is a successful stop.
5. Checkpoint: either a passkey works once, or the paper note explains why you stopped.
""",
))

# Hand-built in _layouts/mailbox.html. Do not regenerate this lesson from the draft below.
add(dict(
    slug="a1-07-mailbox",
    title="Mailbox Rules",
    description="Name the sender, the subject, and a link or attachment in a real email without opening them.",
    summary="Point at the parts of one real email, and do not open the link or the attachment.",
    arc=1, number=7, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=107,
    mission="Point to the sender, the subject, and one attachment or link in a real email. Do not open the attachment or the link.",
    goal="By the end, you can name the parts of an email and leave links closed.",
    analogy="Email is a letter in a mailbox. The envelope shows a name. The name can be copied by a stranger.",
    before="You can open a mailbox a parent chooses. You will look, not click.",
    parent="You pick a boring real email, not a suspicious one, for the first look. " + PILOT,
    wrong="Opening an unexpected attachment to see what it is. Fix: close it if it opened, and do not type a password into any page it shows. Undo: a parent checks the account from the usual bookmark, not from the letter.",
    quiz_q="What can be faked on an email?",
    quiz_a="The sender name. A familiar name is not proof the letter is real.",
    learn="Phish Food uses these parts.",
    links=[("/appendix/email/", "Email"), ("/appendix/sender/", "Sender"), ("/lessons/a1-08-phish/", "Next: Phish Food")],
    lead="A mailbox is where letters wait. Today you learn the parts of a letter, and you do not follow it.",
    steps="""
1. {% include term.html t="email" %} is a message that waits in an {% include term.html t="inbox" %} until someone reads it.
2. The {% include term.html t="sender" %} is the address the letter claims. People can fake that name.
3. An {% include term.html t="attachment" %} is a file riding with the letter. A {% include term.html t="link" %} is clickable text. Leave both closed today.
4. A parent opens one ordinary email. You point at the sender, the subject, and one link or attachment if there is one.
5. Say where you would go instead if you needed that shop: a bookmark or an address a parent typed, not the letter.
6. Checkpoint: you named the parts, and nothing from the letter was opened.
""",
))

# Hand-built in _layouts/phish.html. Do not regenerate this lesson from the draft below.
add(dict(
    slug="a1-08-phish",
    title="Phish Food",
    description="Sort five made-up messages into ordinary mail and phishing, using clues from the letter.",
    summary="Sort five fake lesson examples into ordinary mail and phishing.",
    arc=1, number=8, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=108,
    mission="Sort five lesson examples into ordinary and phish, and tell a parent one clue you used. The examples are fiction.",
    goal="By the end, you can name one clue that a letter is phishing, using the examples in this lesson.",
    analogy="Phishing is a fake letter that copies a real shop's logo and asks you to hand over a key.",
    before="Mailbox Rules is done. Print this page or read it on one screen. Do not hunt for real phishing in your inbox today.",
    parent="You listen to the clue. If a real strange letter is already in the inbox, you delete or report it using the mail service's own button. " + PILOT,
    wrong="Clicking a real strange link to test it. Fix: if a page opened and asked for a password, close it and do not type. Undo: a parent changes that password from a bookmark, then checks the second lock.",
    quiz_q="What is a safe way to check a scary letter about a shop?",
    quiz_a="A parent opens the shop from a bookmark or by typing the address. Nobody uses the link inside the letter.",
    learn="Updates are next, then social apps.",
    links=[("/appendix/phishing/", "Phishing"), ("/lessons/a1-09-updates/", "Next: Update O'Clock"), ("/parents/", "Parent guide")],
    lead="The letters below are made up for practice. They are not from your inbox.",
    steps="""
1. {% include term.html t="phishing" %} is a fake message dressed like a real company. The goal is your secret or a click.
2. Example A: Your library says a book is ready, and the button goes to the library name you already know. Ordinary.
3. Example B: A bank logo, a threat that the account dies in one hour, and a link with a scrambled extra word. Phish.
4. Example C: A friend sends a photo you expected, from the same chat you used yesterday. Ordinary. Still, a parent can ask in person if it feels odd.
5. Example D: A delivery text about a package you did not order, with a short link. Phish until a parent checks the shop's own site.
6. Example E: School email from the school's usual address about a real trip a parent already knows. Ordinary.
7. Tell a parent one clue you used: rush, fear, a strange link, or a sender that does not match. Checkpoint: five labels, zero clicks.
""",
))

# Hand-built in _layouts/updates.html. Do not regenerate this lesson from the draft below.
add(dict(
    slug="a1-09-updates",
    title="Update O'Clock",
    description="Show the update screen on one family device and install waiting updates only if a parent agrees.",
    summary="Find the update screen on one device and install updates only with a parent.",
    arc=1, number=9, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=109,
    mission="Show a parent the update screen on one device. Install waiting updates only if the parent agrees and the device is plugged in.",
    goal="By the end, you can find the update screen and either install with a parent or show that the device is already up to date.",
    analogy="An update is a newer page in the fort's rule book. Old pages still have holes that builders already patched.",
    before="A parent picks one phone or computer. Plug it in if it has a battery. Do not update the router today.",
    parent="You approve the install. You pick a time when nobody needs the device for school in the next hour. " + PILOT,
    wrong="Installing a pop-up that says the computer is infected and demands a card. Fix: close it. Updates come from the device's own settings, not from a scary ad. Undo: if a card page opened, a parent checks the bank and the device with the official store.",
    quiz_q="Where do you look for a real update?",
    quiz_a="In the device's own settings, or the official store. Not in a banner that appeared over a video.",
    learn="Social Street Smarts is next.",
    links=[("/appendix/update/", "Update"), ("/appendix/operating-system/", "Operating system"), ("/lessons/a1-10-social/", "Next: Social Street Smarts")],
    lead="Update day is quiet on purpose. A plugged-in device and a parent are the whole party.",
    steps="""
1. An {% include term.html t="update" %} is a newer copy of {% include term.html t="software" %}. Software means the programs, including apps.
2. The {% include term.html t="operating system" %} is the base software that starts the device. It gets updates too.
3. A parent opens the settings page named Update, Software update, or About. The name differs. VERIFY the label on this device.
4. Read the screen together. If updates are waiting and the device is plugged in, a parent starts them. If it already says up to date, that is the win.
5. Leave the device awake until it finishes or until a parent says it can sleep. Do not power it off in the middle.
6. Checkpoint: you can point at the update screen, and the device still opens.
""",
))

# a1-10-social is hand-built in _layouts/social.html. Do not regenerate it.
add(dict(
    slug="a1-10-social",
    title="Social Street Smarts",
    description="Tighten one privacy setting with a parent, or write the first setting you will check when you join.",
    summary="Change one privacy setting with a parent, or write a plan if you have no social account yet.",
    arc=1, number=10, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=110,
    mission="With a parent, tighten one real privacy setting, or write no social account yet and the one setting you will check on day one.",
    goal="By the end, one privacy setting is tighter, or you have a written day-one check for a future account.",
    analogy="A social network is a street party. A privacy setting is the fence. Location sharing is telling the whole street which house is yours.",
    before="Phish Food and Update O'Clock are done. A parent sits with the phone. App menus change often. VERIFY the labels on the app you open.",
    parent="You approve any new account. You do not let a child publish a school name, a home address, or a daily route. " + PILOT,
    wrong="Turning on location sharing to join a game, then forgetting it. Fix: open the same setting and switch it off. Undo: a parent checks the phone's main location switch too.",
    quiz_q="What is a good first fence?",
    quiz_a="A private profile, or location off, unless a parent wants a specific app to know where the phone is.",
    learn="Backups start at the next lesson.",
    links=[("/appendix/social-network/", "Social network"), ("/appendix/privacy-setting/", "Privacy setting"), ("/lessons/a1-11-three-copies/", "Next: Three Copies")],
    lead="The party on the phone can see only what the fence allows.",
    steps="""
1. A {% include term.html t="social network" %} is a place where people post and message.
2. A {% include term.html t="profile" %} is the public face of an account. A {% include term.html t="privacy setting" %} decides who can see it.
3. {% include term.html t="location sharing" %} tells an app where the phone is. Leave it off unless a parent needs it for one app.
4. If you already have an account, a parent opens its privacy page. Tighten one switch: a private account, or location off. The menu names differ. VERIFY them on that app today.
5. If you have no account, write no social account yet, and write the first switch you will check: who can see posts.
6. Checkpoint: one real switch changed, or the paper plan is written. No new account was created for this lesson.
""",
))

# a1-11-three-copies is hand-built in _layouts/backup.html. Do not regenerate it.
add(dict(
    slug="a1-11-three-copies",
    title="Three Copies, Two Kinds, One Far Away",
    description="Copy one folder to a second kind of storage and open a file from that copy.",
    summary="Make a spare copy of one folder and open a file from the spare.",
    arc=1, number=11, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=111,
    mission="Copy one chosen folder to a second kind of storage and open one file from that copy. A parent picks where a farther copy will live later.",
    goal="By the end, one important folder has a second copy on a different kind of storage, and a file from that copy opens.",
    analogy="Three copies of a treasure map: one in your pocket, one in a different kind of bag, and one at a grandparent's house.",
    before="A parent picks one folder, such as photos or schoolwork. A spare disk the family already owns is ideal. A new disk costs money a parent approves. VERIFY any price. Do not copy passwords into the folder.",
    parent="You choose the folder and the place for the far copy. A cloud account, if you use one, belongs to you. " + PILOT,
    wrong="The laptop is the only copy, or the spare disk rides in the same bag as the laptop. Fix: leave the spare at home when the laptop goes out. Undo: if you copied the wrong folder, delete that spare copy only after a parent checks it is the spare.",
    quiz_q="What does the 1 in 3-2-1 mean?",
    quiz_a="One copy is kept somewhere else, not in the same bag and not only in the same room if you can help it.",
    learn="The next lesson puts a file back on purpose.",
    links=[("/appendix/backup/", "Backup"), ("/appendix/3-2-1-rule/", "3-2-1 rule"), ("/lessons/a1-12-restore/", "Next: The Restore Drill")],
    lead="A broken laptop should not be the only place the family photos live.",
    steps="""
1. A {% include term.html t="backup" %} is another copy of files you care about.
2. The {% include term.html t="3-2-1 rule" %} means three copies, on two kinds of storage, with one copy somewhere else.
3. Copy one is the folder on the computer. Copy two is a spare disk, or a parent's account on a different service. Two folders on the same laptop are still one kind.
4. Copy the chosen folder. Then open one file from the spare and check that the picture or the document really opens.
5. Write today's date on a sticker on the spare. A parent names where copy three will live, even if you do not move it today.
6. Photographing passwords is not a backup. Secrets wait for the paper envelope.
7. Checkpoint: one file opened from the spare copy. If you have no spare disk, write the 3-2-1 plan on paper and stop before buying anything.
""",
))

# a1-12-restore is hand-built in _layouts/drill.html. Do not regenerate it.
add(dict(
    slug="a1-12-restore",
    title="The Restore Drill",
    description="Hide a practice file and put it back from the spare copy, with a parent watching.",
    summary="Restore one practice file from the spare copy and watch it open.",
    arc=1, number=12, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=112,
    restore_bonus=True,
    mission="Hide a practice copy of one file, never the only copy, and put it back from the spare. A parent watches the file open.",
    goal="By the end, you will have restored one practice file from the spare copy.",
    analogy="A backup is a spare key. A restore is using that key and opening the door, so you know the spare was cut right.",
    before="Three Copies is done, and a file has already opened from the spare. You will hide a practice copy, not the family's only original.",
    parent="You watch the original stay safe. You confirm the file that comes back is the practice one. " + PILOT,
    wrong="Deleting the only copy of a family photo to make the drill exciting. Fix: stop if you cannot see the same file on the spare. Undo: copy it back from the spare before you delete anything else.",
    quiz_q="What proves a backup works?",
    quiz_a="You open a file that was put back from the spare. A sticker with a date is not enough.",
    learn="This is the first restore drill. The points box has an extra 10 for it.",
    links=[("/appendix/restore/", "Restore"), ("/lessons/a1-13-envelope/", "Next: The Break-Glass Envelope"), ("/parents/", "Parent guide")],
    lead="Today you put a file back on purpose, while everyone is calm.",
    steps="""
1. A {% include term.html t="restore" %} means putting a file back from a backup and opening it.
2. A parent copies one practice file to a desktop folder named DRILL. The original stays in the real folder. The spare from the last lesson also has it.
3. Move the DRILL copy into the trash or a folder named HIDDEN. Do not touch the original folder.
4. Copy that same file back from the spare into DRILL. Open it. A parent looks at the picture or the first lines.
5. Empty nothing else. Write today's date next to the backup date. This first successful restore is the extra drill in the points box.
6. Checkpoint: the practice file is open, and the original folder was not the thing you hid.
""",
))

# a1-13-envelope is hand-built in _layouts/envelope.html. Do not regenerate it.
add(dict(
    slug="a1-13-envelope",
    title="The Break-Glass Envelope",
    description="Seal recovery codes and the spare-disk note in a paper envelope a parent stores.",
    summary="Seal the family's emergency paper and leave it with a parent. No photos.",
    arc=1, number=13, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=113,
    mission="Seal recovery codes and the where-the-spare-disk-lives note in an envelope. A parent stores it. No photo of the paper.",
    goal="By the end, a sealed envelope holds the recovery codes and a parent knows where it lives.",
    analogy="The envelope is a glass box in the hall. You break the glass only when the normal key is gone. You do not photograph the glass.",
    before="The Second Lock left printed recovery codes with a parent. The Restore Drill is done, so you already know a photo is a bad copy of a secret.",
    parent="You write the secrets. You choose the drawer. You are the person who may open the envelope. Tell the child it exists. Do not ask them to memorise the inside. " + PILOT,
    wrong="A photo of the codes in a camera roll, or a copy pasted into a chat. Fix: delete the photo from the camera roll and from any shared album, then a parent checks the bin. Undo: if the photo may have left the house, a parent regenerates the codes on the account's official security page.",
    quiz_q="When does the envelope get opened?",
    quiz_a="When the family is locked out and the usual way back in has failed. A parent opens it.",
    learn="The envelope comes back in later arcs. You build it once.",
    links=[("/appendix/break-glass-envelope/", "Break-glass envelope"), ("/lessons/a1-14-locks/", "Next: Locks You Can Touch"), ("/parents/", "Parent guide")],
    lead="Paper in a drawer beats a photo in a phone.",
    steps="""
1. A {% include term.html t="break-glass envelope" %} is a sealed paper envelope a parent opens only when the family is locked out.
2. A parent writes, by hand: where the spare backup lives, which email can reset an account, and the recovery codes already printed. This page shows no sample code, because samples get copied.
3. Add a line that says who may open the envelope. That person is a parent.
4. Seal it. Say the drawer out loud. Do not take a picture to remember the drawer.
5. Checkpoint: the envelope is sealed, the codes are not on a phone screen, and you know who may open it.
""",
))

# a1-14-locks is hand-built in _layouts/locks.html. Do not regenerate it.
add(dict(
    slug="a1-14-locks",
    title="Locks You Can Touch",
    description="Turn on a screen lock, lock the screen, and name the door that already locks when you leave.",
    summary="Set a screen lock and connect it to the idea of a real door lock.",
    arc=1, number=14, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=114,
    mission="Turn on a screen lock, lock the screen, and unlock it with a parent watching. Name the door that already locks when you leave.",
    goal="By the end, a screen locks by itself or on purpose, and you can unlock it.",
    analogy="A screen lock is the bedroom door for a phone. Walking away with the door open invites anyone in the room.",
    before="A parent is with you. Pick one family phone or computer. You will not change the house locks.",
    parent="You set or confirm the unlock secret. You can still open the device if the child forgets it. " + PILOT,
    wrong="A screen lock nobody else in the family can pass, on a device a parent must use. Fix: a parent adds their own way to unlock, or keeps the secret in the envelope. Undo: use the device maker's official reset only if a parent starts it.",
    quiz_q="When do you lock the screen?",
    quiz_a="When you stand up, and automatically after a short wait.",
    learn="The disk lock is the next layer.",
    links=[("/appendix/screen-lock/", "Screen lock"), ("/appendix/physical-security/", "Physical security"), ("/lessons/a1-15-disk-lock/", "Next: Lock the Disk")],
    lead="Some locks are metal. Some locks are a swipe on a screen. Both count.",
    steps="""
1. {% include term.html t="physical security" %} means doors, bags, and where devices sit, so a stranger cannot just pick them up.
2. A {% include term.html t="screen lock" %} asks for a secret when a phone or computer wakes.
3. A parent opens the lock settings. Turn the lock on if it is off. Set a short auto-lock, such as one minute, if the menu offers it. VERIFY the menu name on this device.
4. Lock the screen. Unlock it with a parent watching. If you forget the secret during practice, a parent unlocks it.
5. Point at one real door that locks when the family leaves. You do not need to install a new lock today.
6. Checkpoint: the screen locked and unlocked, and a parent can still open it.
""",
))

# a1-15-disk-lock is hand-built in _layouts/disk.html. Do not regenerate it.
add(dict(
    slug="a1-15-disk-lock",
    title="Lock the Disk",
    description="Read whether disk encryption is on. Start it only if a parent agrees and the computer will still boot.",
    summary="Check disk encryption and leave the computer able to boot.",
    arc=1, number=15, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=115,
    mission="Read the disk-encryption status aloud. If it is one switch and a parent agrees, turn it on and put the unlock note in the envelope. If it would take hours, the win is the status plus a date.",
    goal="By the end, you know whether the disk is encrypted, and the computer still starts.",
    analogy="Disk encryption is a diary with a lock. Stealing the diary does not let a stranger read the pages.",
    before="The envelope exists. A parent picks one family computer. Encryption can run for a long time. This sitting ends when the status is known and the computer still boots. VERIFY the steps for this operating system on its own help page.",
    parent="You hold the unlock secret and write where it lives, inside the envelope. You do not start encryption five minutes before school. " + PILOT,
    wrong="Starting encryption without a parent knowing the unlock secret. Fix: stop and write the secret into the envelope before you continue. Undo: if the computer will not boot, a parent uses the recovery key from the envelope and the maker's official repair steps.",
    quiz_q="What is a finished lesson if encryption takes hours?",
    quiz_a="You know the status, the computer still boots, and a date is written on the envelope if you still need to turn it on.",
    learn="FileVault, BitLocker, and Linux disk locks are different tools. A parent follows the one this computer actually has.",
    links=[("/appendix/disk-encryption/", "Disk encryption"), ("/appendix/encryption/", "Encryption"), ("/lessons/a1-16-lost-phone/", "Next: The Lost-Phone Plan")],
    lead="A locked screen is not the same as a locked disk. Today you check the disk.",
    steps="""
1. A {% include term.html t="disk" %} keeps files when the power is off.
2. {% include term.html t="encryption" %} scrambles those files so a stolen computer is not an open book. {% include term.html t="disk encryption" %} is that lock on the disk.
3. A parent opens the security settings and finds the encryption status. The menu name differs by system. Read the status aloud: on or off.
4. If it is already on, write on in the envelope margin and stop.
5. If it is off, and the switch is a single setting, a parent may turn it on now. Write the unlock note into the envelope first. If the computer says it will take a long time, let it run only while a parent can stay, or write a date to finish and leave the computer usable.
6. Checkpoint: you can say on or off, and a restart still reaches the login screen. If you did not restart, a parent says the maker's page warns against it, and you stop there.
""",
))

add(dict(
    slug="a1-16-lost-phone",
    title="The Lost-Phone Plan",
    description="One paper plan covers every missing gadget: lost, stolen, sold, donated, or thrown away.",
    summary="Any gadget can go missing. One paper plan covers all of them.",
    arc=1, number=16, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=116,
    mission="Write the one-page lost-device plan, put it in the envelope, deregister one old device, and say the zero-shame rule out loud.",
    goal="By the end, one page in the envelope covers every family gadget that can go missing, and the old devices are signed out.",
    analogy="A lost phone is a house key left on a bus. The plan is who you call, and how a parent locks the door from another house.",
    before="Locks You Can Touch and Lock the Disk are done, and the envelope has room for one more page. Pick one family gadget to start with. Nothing is wiped or locked today. VERIFY the finder page on the maker's own site.",
    parent="Do the five-minute Deregister Audit once a year on Amazon, Apple, Google, streaming, and console accounts. Never remove a stolen phone from Find My, because that turns off the activation lock. " + PILOT,
    wrong="Throwing a dead Kindle or tablet into the trash while it is still signed in. Fix: log in on another computer and remove the device first. Undo: deregister it now, then check the account purchase history for anything the family did not buy.",
    quiz_q="Why was a stranger able to buy books on the family's account?",
    quiz_a="The Kindle was dead but still signed in. A dead battery is not a sign-out.",
    learn="The plan is used again on Incident Day. You write it now, while every gadget is still in the house.",
    links=[("/appendix/lost-device-plan/", "Lost-device plan"), ("/appendix/remote-lock/", "Remote lock"), ("/appendix/device-finder/", "Device finder"), ("/lessons/a1-17-box-lives-here/", "Next: The Box Lives Here")],
    lead="A missing gadget is a house key left on a bus. Today you write the plan before the bus leaves.",
    steps="""
1. A {% include term.html t="lost-device plan" %} is the paper list for a missing gadget: who to tell, how a parent locks it, how you prove it is yours.
2. A {% include term.html t="device finder" %} is the maker's official page. Apple, Google, and Microsoft each have one. Bookmark it on a calm day.
3. A parent opens one signed-in devices list and removes one old gadget. That is a {% include term.html t="deregister" %}.
4. On paper, write four lines: who to call first, the official finder addresses, the carrier number, and the serial number or {% include term.html t="IMEI" %}.
5. Put the paper in the envelope. Say the zero-shame rule out loud together.
6. Checkpoint: the plan is in the envelope, and the phone in your hand is still signed in, unlocked, and working.
""",
))

add(dict(
    slug="a1-17-box-lives-here",
    title="The Box Lives Here",
    description="Map where the router sits and where every gadget with a CPU lives, then update the Family Device Inventory list.",
    summary="Draw the fort map, stamp every gadget with a CPU, and keep the map on paper.",
    arc=1, number=17, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=117,
    mission="Draw the home map, stamp every gadget with a CPU, update the Family Device Inventory list, write one guest rule, and keep the map offline.",
    goal="By the end, one paper map shows where the post office sits and where every gadget with a tiny computer brain lives, and the Family Device Inventory list is updated.",
    analogy="The router is the post office in the hallway. A post office in a shop window is easier for strangers to stare at. You still do not open the mailbags today.",
    before="Locks You Can Touch is done, and a parent walks with you. You will look, draw, and count. You will not unplug a cable, press a reset button, log in, or move the box.",
    parent="You decide if the box moves. Moving it can pause the internet. Check whether the router sticker is visible to visitors or through a window, and whether indoor cameras sit only in rooms the whole family agrees on. " + PILOT,
    wrong="Unplugging the box to tidy a shelf during someone else's class. Fix: eyes only today. Undo: plug the lead back into the same socket and wait two minutes; if the internet stays down, a parent checks the leads, not a new password.",
    quiz_q="Why do we keep the finished map and the inventory list on paper instead of posting them online?",
    quiz_a="Because a map of your rooms and devices is private family information. It stays at home.",
    learn="The post office gets a fuller tour in the next arc. Today it is a box in a room, and a map of every gate in the fort.",
    links=[("/appendix/router/", "Router"), ("/appendix/cpu/", "CPU"), ("/appendix/asset-inventory/", "Asset inventory"), ("/side-quests/device-inventory/", "Side quest: Fort Roll Call"), ("/lessons/a1-18-goodbye-gadget/", "Next: Goodbye, Old Gadget")],
    lead="The internet box is furniture with a job. Today you draw every gate in the fort.",
    steps="""
1. A {% include term.html t="CPU" %} is a tiny computer brain. It sits inside far more than laptops and phones.
2. A {% include term.html t="router" %} is the post office in the house. Walk to it with a parent and look, hands off.
3. Sketch one floor, a box per room. Then stamp the five symbols where each gadget lives.
4. Update the {% include term.html t="asset inventory" %} from Fort Roll Call. Add the new gadgets, cross off the retired ones.
5. Write one guest rule in the corner of the map, and keep the map and the list on paper at home.
6. Checkpoint: the map exists, the inventory list matches it, the guest rule is written, and the internet works as well as it did when you started.
""",
))

add(dict(
    slug="a1-18-goodbye-gadget",
    title="Goodbye, Old Gadget",
    description="Delete the online account, wipe the gadget only after a spare file opens, and recycle it through a real e-waste route.",
    summary="Let an old gadget leave clean: account deleted, data wiped, hardware recycled the E-S-G way.",
    arc=1, number=18, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=118,
    mission="If a gadget is really leaving, confirm a spare file opens, then a parent factory-resets it. Either way, delete the online account and recycle the hardware the E-S-G way.",
    goal="By the end, an old gadget is wiped by a parent, or you have a paper checklist and nothing was wiped. Either way the online account is deleted too, and the gadget leaves through a real e-waste route.",
    analogy="Giving away a diary without tearing out the pages hands the next person your stories. A factory reset empties the diary after you have another copy.",
    before="The Restore Drill worked, and the break-glass envelope exists. A parent decides if any device is actually leaving the house.",
    parent="You press the reset, and you delete the account. Two sides, two jobs. Check the router sticker and the camera question another day. " + PILOT,
    wrong="Wiping the computer that holds the only family photos. Fix: stop when the spare copy is missing. Undo: a factory reset cannot bring those photos back. That is why the spare comes first.",
    quiz_q="What MUST open and work before a parent ever starts a factory reset?",
    quiz_a="A real file from the spare backup copy. A promise that the photos are probably fine is not enough.",
    learn="A gadget has two sides: the plastic in your hand and the account online. This lesson closes both, then sends the hardware out through a real recycling door.",
    links=[("/appendix/factory-reset/", "Factory reset"), ("/appendix/user-deletion/", "User deletion"), ("/appendix/right-to-erasure/", "Right to erasure"), ("/appendix/e-waste/", "E-waste"), ("/appendix/esg/", "ESG"), ("/lessons/a1-19-cadet-master-checklist/", "Next: The Cadet Master Checklist")],
    lead="Old gadgets leave the house empty, or they do not leave.",
    steps="""
1. A {% include term.html t="factory reset" %} empties the plastic in your hand. It does not touch the online account.
2. {% include term.html t="user deletion" %} closes that account. Deleting the app icon changes nothing on the internet.
3. Sign out everywhere and remove the SIM and microSD card. The card can outlive the gadget, as the Garbage-Bin Kindle showed.
4. A parent deletes any account the family no longer uses. In the EU, the {% include term.html t="right to erasure" %} backs that request.
5. Open one real file from the spare copy, then reset. Cross the gadget off the {% include term.html t="asset inventory" %} the same day.
6. Recycle with the E-S-G rule: protect the planet, protect people, follow the rules. {% include term.html t="e-waste" %} never goes in household trash.
7. Checkpoint: the account is gone, the gadget asks to be set up as new, the inventory line is crossed off, and a parent has a drop-off point.
""",
))

add(dict(
    slug="a1-19-cadet-master-checklist",
    title="The Cadet Master Checklist",
    description="Eighteen Arc 1 habits in three pillars. Tick what you can explain, review the gaps, and print the page.",
    summary="A full Arc 1 review: eighteen habits, three pillars, one printable page.",
    arc=1, number=19, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=119,
    mission="Explain all eighteen Arc 1 habits to a parent, review any gap, and print the master checklist for the family folder.",
    goal="Check off every CFSO habit you built in Arc 1, and spot any missing skill before you take the Cadet Exam.",
    analogy="Before a rocket launches, astronauts run a pre-flight checklist. Every green check means your family fort is ready.",
    before="This is a review, not a new lesson. Paper and a pencil are enough, and nothing is bought.",
    parent="Ask for an explanation, not a recitation. Pick the two missing habits that matter most for your family this month. " + PILOT,
    wrong="Ticking all eighteen in one minute to reach the exam. Fix: explain each line out loud, and let a gap stay a gap. Undo: untick it and spend two minutes on the lesson it points to.",
    quiz_q="What does a green tick on the master checklist mean?",
    quiz_a="You can explain the habit in your own words and know where its paper lives. It does not mean the habit is finished forever.",
    learn="The checklist is the closed-book review. The exam is the friendly scored check that follows it.",
    links=[("/lessons/a1-20-cadet-exam/", "Next: The Cadet CFSO Exam"), ("/roadmap/", "Roadmap"), ("/parents/", "Parent guide")],
    lead="Eighteen habits, three pillars, one page before the exam.",
    steps="""
1. Pillar one is keys and identity: codename, passphrases, the parent-owned vault, three keys moved, the second lock, and passkeys.
2. Pillar two is messages, updates, and privacy: email parts, phishing, real update screens, and one tightened setting.
3. Pillar three is backups, locks, and cleanup: 3-2-1 copies, the Restore Drill, the sealed envelope, screen locks, disk encryption, the lost-device plan, the Home Tech Map, and clean disposal.
4. Read each line out loud. Tick it only when the sentence comes out easily. Otherwise tap Review and spend two minutes there.
5. Print the master checklist and keep it with the family folder. No passwords and no serial numbers on the page.
6. Checkpoint: eighteen ticks or a short list of gaps, the printed page, and the exam next.
""",
))

add(dict(
    slug="a1-20-cadet-exam",
    title="The Cadet CFSO Exam",
    description="Fifteen Arc 1 scenario questions. Pass with 12 out of 15 to unlock Arc 2: The Home Street.",
    summary="Take the fifteen-question Cadet exam. Pass with 12, review the misses, and unlock Arc 2.",
    arc=1, number=20, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=120,
    mission="Pass at least 12 of 15 Arc 1 questions, review any missed clue, and unlock Arc 2: The Home Street.",
    goal="Pass at least 12 out of 15 real-life CFSO challenges to prove your Arc 1 habits and unlock Arc 2: The Home Street.",
    analogy="Every firefighter runs a final test before earning their helmet. No trick questions, just real choices you already practised.",
    before="Fifteen questions, one at a time. A parent sits nearby but does not answer for you.",
    parent="Stay nearby, read a question aloud if asked, and let the choice be theirs. A score below 12 lists only the missed clues. " + PILOT,
    wrong="A parent answers the hard questions. Fix: hand the mouse back and let the child choose. Undo: a retake reshuffles the choices, so a second attempt is practice rather than a repeat.",
    quiz_q="What score passes the Cadet exam?",
    quiz_a="12 out of 15, which is 80 percent. A retake reshuffles the answer choices.",
    learn="The exam is a learning check from this blog, not an accredited qualification. It stays in this browser.",
    links=[("/appendix/exam/", "Exam"), ("/appendix/pass-mark/", "Pass mark"), ("/lessons/a2-01-post-office/", "Next arc: The Post Office in the Hallway")],
    lead="Fifteen real choices stand between Cadet and the streets under the house.",
    steps="""
1. Fifteen questions, one at a time, with the answer choices reshuffled on every attempt.
2. Twelve correct answers pass. There is no timer, because guessing fast is not a skill.
3. A pass ticks the quick check and the mission, and it unlocks Arc 2: The Home Street.
4. A miss is not a wall. The result page lists only the missed questions with a one-line clue and a link back to the lesson.
5. Retake it as often as you like. The page never asks for a password, an address, or a card.
""",
))
