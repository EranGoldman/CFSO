# Arc 6. orders 601-610.
# The files in _lessons/a6-*.md are the lessons readers get.
# gen_lessons.py will not overwrite a file that already has an access field.

add(dict(
    slug="a6-01-parrot",
    title="A Parrot That Reads Alerts",
    description="Explain a local language model as a suggester, with a human still deciding.",
    summary="Say why the parrot suggests and a human decides. No install yet.",
    arc=6, number=1, part="1 of 1", rank="Chief", cost="0 EUR", points=20, order=601,
    mission="Explain to a parent, without a computer, why the parrot suggests and the human decides.",
    goal="By the end, you can describe an LLM as a text suggester that does not get a vote.",
    analogy="An LLM is a well-read parrot. It continues a sentence. It does not decide for the family. Ollama is one way to keep that parrot on a computer you control.",
    before="The Night Watch is done. No account on a chatbot website today.",
    parent="You agree the child will not paste family logs into a website. The next lesson writes that rule down. " + PILOT,
    wrong="Pasting a real DNS log into a public chatbot to try the idea. Fix: stop. Undo: you cannot pull the text back. A parent treats those lookups as shared and does not add more.",
    quiz_q="Who decides Ignore, Check, or Act?",
    quiz_a="A human, with a parent. The model only suggests.",
    learn="The family rules are signed before any install.",
    links=[("/appendix/llm/", "LLM"), ("/appendix/ollama/", "Ollama"), ("/lessons/a6-02-robot-rules/", "Next: Family Rules for Robot Helpers")],
    lead="The parrot can read a sentence. It does not hold the envelope.",
    steps="""
1. An {% include term.html t="LLM" %} is a large language model, software that continues text.
2. A {% include term.html t="model" %} is the file of patterns it uses. Bigger files need more RAM. You will not pick a file until the next install lesson, and only after a parent reads the size.
3. {% include term.html t="Ollama" %} is a tool that can run a model on a computer you control. You do not install it today.
4. Tell a parent: the parrot may say Check. We still decide. It does not see family logs by default.
5. Checkpoint: you said that without opening a chatbot site.
""",
))

add(dict(
    slug="a6-02-robot-rules",
    title="Family Rules for Robot Helpers",
    description="Sign a paper rule: no family logs to a third-party model unless a parent redacts them first.",
    summary="Sign the family AI rules before any model is installed.",
    arc=6, number=2, part="1 of 1", rank="Chief", cost="0 EUR", points=20, order=602,
    mission="Sign a family rule sheet: no family logs go to a third-party model unless a parent redacts them first. The default is a local model or paper.",
    goal="By the end, a signed paper rule is on the fridge or in the envelope.",
    analogy="Privacy is keeping family information in the family. A third party is someone outside the house. Redact means blacking out details before anything leaves.",
    before="A Parrot That Reads Alerts is done. Paper. A pen.",
    parent="You sign the sheet. You are the one who may ever allow a redacted note to leave. The default is no. " + PILOT,
    wrong="Testing a public model with a real log because the rule is not signed yet. Fix: do not. The rule starts now, even before the signature dries. Undo: stop sending, and do not send a second copy to ask the model to forget.",
    quiz_q="What is the default for family logs?",
    quiz_a="They stay home. A local model or paper may see a fake example. A third party does not, unless a parent redacts first.",
    learn="The install uses a hello with no family data.",
    links=[("/appendix/privacy/", "Privacy"), ("/appendix/redact/", "Redact"), ("/lessons/a6-03-parrot-moves-in/", "Next: The Parrot Moves In")],
    lead="You write the rule before the parrot has a perch.",
    steps="""
1. {% include term.html t="privacy" %} means family information stays in the family unless a parent chooses otherwise.
2. A {% include term.html t="third party" %} is a company or a model that is not this household.
3. To {% include term.html t="redact" %} is to black out names, addresses, and real lookups before a note leaves.
4. Write three rules: fake examples are allowed, family logs are not sent away, a parent signs any exception.
5. Sign it. Put it on the fridge or in the envelope.
6. Checkpoint: the paper has two signatures or a parent signature and your name, and no chatbot tab is open.
""",
))

add(dict(
    slug="a6-03-parrot-moves-in",
    title="The Parrot Moves In",
    description="Install Ollama only if the chosen model's RAM fits. A paper parrot is a successful stop.",
    summary="Run one hello prompt with no family data, or stop because the computer is too small.",
    arc=6, number=3, part="1 of 2", rank="Chief", cost="0 EUR", points=20, order=603,
    mission="Install Ollama and complete one hello prompt that contains no family data. If the machine is too small, write paper parrot and stop.",
    goal="By the end, a local model answered a hello, or you stopped and will label alerts on paper.",
    analogy="You invite the parrot in only if the perch is strong enough. A hello is a cracker, not your diary.",
    before="Family Rules for Robot Helpers are signed. VERIFY Ollama's install page and the RAM of one small model on its library page. Do not name a model in your notes until that page is open. A Pi only if that page says the model fits. A free VM only if VERIFY shows enough RAM and the model stays on that machine.",
    parent="You read the RAM number. You type no family data. You do not create a paid GPU plan. " + PILOT,
    wrong="Pasting a DNS log into the hello prompt. Fix: the rule sheet says no. Undo: if you did, treat it like the chatbot mistake and do not paste it again anywhere else.",
    quiz_q="What may the hello prompt contain?",
    quiz_a="A greeting with no family names, no addresses, and no real log lines.",
    learn="Labels on fake alerts are part 2, with or without the model.",
    links=[("/lessons/a6-04-three-labels/", "Next: Ignore, Check, or Act"), ("/parents/", "Parent guide"), ("/appendix/model/", "Model")],
    lead="A hello is enough. The family's logs are not the hello.",
    steps="""
1. A parent opens Ollama's official install page and the library page for one small model. Write the RAM number they see. VERIFY.
2. {% include hardware-fit.html software="a small local model" ram="the number a parent just read on the model page. If the computer is smaller, stop." disk="VERIFY the model file size on that page." cpu="64-bit. VERIFY." %}
3. If the computer is smaller, write paper parrot on the rule sheet. Stop. That is success.
4. If it fits, a parent installs Ollama from the official page and runs one prompt: Say hello in one sentence. No family data.
5. Checkpoint: you have a one-sentence hello, or the words paper parrot on the sheet.
""",
))

add(dict(
    slug="a6-04-three-labels",
    title="Ignore, Check, or Act",
    description="Label three fake alerts. A model may see only those fake lines.",
    summary="Practice three labels on fictional alerts.",
    arc=6, number=4, part="2 of 2", rank="Chief", cost="0 EUR", points=20, order=604,
    mission="Label three fake alerts from this lesson. If a model is installed, the prompt is those fake lines only. Show the labels to a parent.",
    goal="By the end, three fake alerts have Ignore, Check, or Act labels agreed with a parent.",
    analogy="Triage is sorting. A label is the word you stick on: Ignore, Check, or Act. The parrot may suggest. You stick the label.",
    before="The Parrot Moves In is done, including a paper-parrot stop.",
    parent="You agree the labels. Act still means with you, not an automatic block. " + PILOT,
    wrong="Replacing the fake lines with real logs to get a better answer. Fix: use only the three examples. Undo: do not paste the real lines anywhere else.",
    quiz_q="What does the model get to read?",
    quiz_a="The fake examples in this lesson, if you use a model at all. Not the family DNS log.",
    learn="A paper digest comes before any phone message.",
    links=[("/appendix/triage/", "Triage"), ("/appendix/label/", "Label"), ("/lessons/a6-05-paper-digest/", "Next: The Paper Digest")],
    lead="Three fake notes. Three labels. A parent nods.",
    steps="""
1. {% include term.html t="triage" %} means sorting alerts so a human sees the important one. A {% include term.html t="label" %} is Ignore, Check, or Act.
2. Fake alert A: disk was full during a backup and is fine now. A fair label is Ignore or Check. You choose with a parent.
3. Fake alert B: a login at a strange hour on the practice account you do not have yet. Label Check. Incident Day practices this later.
4. Fake alert C: a message that says pay to unlock photos. Label Act, which means a parent starts the restore plan, not a payment.
5. If Ollama is installed, you may paste only these three fake alerts and ask for a suggestion. You may ignore the suggestion.
6. Checkpoint: three labels are written, and a parent has seen them.
""",
))

add(dict(
    slug="a6-05-paper-digest",
    title="The Paper Digest",
    description="Fill a one-day digest by hand with no family names, and save a blank template in the private repo.",
    summary="Write today's digest on paper and keep names out of Git.",
    arc=6, number=5, part="1 of 1", rank="Chief", cost="0 EUR", points=20, order=605,
    mission="Fill today's digest by hand: one green line, one thing to check, zero family names. Put the blank template in the private repo.",
    goal="By the end, a paper digest exists and the repository has only a blank template.",
    analogy="A digest is a short daily note on the fridge: what looked fine, what a human should check.",
    before="Ignore, Check, or Act and Read the Heartbeat are done. The private repository exists.",
    parent="You check the template for names before it is pushed. " + PILOT,
    wrong="Writing a sibling's sites into the Git template. Fix: replace it with blanks. Undo: if it was pushed, edit it out and treat the private repo carefully. Do not make the repo public.",
    quiz_q="What is allowed in the repository copy?",
    quiz_a="A blank template. Today's real note stays on paper.",
    learn="One test message is next, and it carries a fake alert only.",
    links=[("/appendix/digest/", "Digest"), ("/lessons/a6-06-test-message/", "Next: One Test Message"), ("/parents/", "Parent guide")],
    lead="The first daily note is paper. Paper cannot leak to a stranger's model.",
    steps="""
1. A {% include term.html t="digest" %} is a short daily note.
2. On paper write: Green: helper answered a page. Check: one chart or one fake alert label. Act: none today.
3. Use no real names and no real domains from the DNS log.
4. A parent puts a blank version, with the words GREEN, CHECK, and ACT as headings, into the private repository.
5. Checkpoint: the paper note is done, and the file in Git has no family details.
""",
))

add(dict(
    slug="a6-06-test-message",
    title="One Test Message",
    description="Send one fake CHECK message to a parent's phone. No raw DNS log.",
    summary="Deliver one test alert message, or stay on paper if no safe bot exists.",
    arc=6, number=6, part="1 of 1", rank="Chief", cost="0 EUR", points=20, order=606,
    mission="Send one message that says test alert: CHECK, fake example. A parent receives it. No raw DNS log in the message.",
    goal="By the end, a parent phone has one fake test message, or the paper digest remains the delivery method.",
    analogy="A bot is a program that sends a message when something happens. Signal is the preferred app if a parent-approved way exists. Telegram is the backup. The paper note still counts.",
    before="Family Rules and The Paper Digest are done. VERIFY whether Signal can send from a bot with official apps. If it cannot, do not invent a workaround. Use a parent-owned Telegram bot or stay on paper.",
    parent="You own the bot. You read Telegram's or Signal's official steps. You reject any unofficial client. The message text is the fake line only. " + PILOT,
    wrong="Connecting the bot to the live DNS log on day one. Fix: disconnect it and send only the test sentence. Undo: delete the test bot token from any file and store a new one in the vault if it leaked. Never commit a bot token.",
    quiz_q="What is the text of the test message?",
    quiz_a="A fake CHECK line. Not a real log.",
    learn="Incident Day starts with a practice account, not the family's only email.",
    links=[("/appendix/bot/", "Bot"), ("/appendix/signal/", "Signal"), ("/lessons/a6-07-weird-login/", "Next: Incident Day, The Weird Login")],
    lead="One message. Fake words. A parent sees it.",
    steps="""
1. A {% include term.html t="bot" %} sends a message for you. {% include term.html t="Signal" %} is the first app to consider. {% include term.html t="Telegram" %} is the fallback a parent may own.
2. A parent reads the official docs today. If Signal has no parent-approved method, skip it. VERIFY.
3. If you use Telegram, a parent creates the bot on Telegram's official flow and saves the token in the vault, not in Git.
4. Send exactly: test alert: CHECK, fake example.
5. If no bot is safe, show the paper digest instead. That completes the mission.
6. Checkpoint: a parent saw the fake line, or the paper digest was the chosen stop.
""",
))

add(dict(
    slug="a6-07-weird-login",
    title="Incident Day: The Weird Login",
    description="On a practice account, change the password, confirm the second lock, and sign out other sessions.",
    summary="Practice a compromised account on a throwaway login, not the family's only email.",
    arc=6, number=7, part="1 of 3", rank="Chief", cost="0 EUR", points=20, order=607,
    mission="Change the practice account's password from the vault, confirm two-factor authentication, and sign out other sessions. Do not practice on the family's only email.",
    goal="By the end, a practice account has a new password, a second lock, and other sessions closed.",
    analogy="An incident is a bad day you already wrote a plan for. A compromised account is one a stranger can open. A session is one signed-in visit.",
    before="The Second Lock, Phish Food, the envelope, and the three labels are done. A parent creates a throwaway practice account, or you do this as a spoken tabletop if they refuse a new account.",
    parent="You create the practice account if you want one. You type the new password into the vault. You do not use the only family inbox. " + PILOT,
    wrong="Changing the password of the only family email while people are at school. Fix: use the practice account. Undo: the envelope and the vault hold the real email's recovery path if a real account was touched by mistake.",
    quiz_q="Which account do you practice on?",
    quiz_a="A practice account or a spoken tabletop. Not the family's only email.",
    learn="The missing phone is part 2.",
    links=[("/appendix/incident/", "Incident"), ("/appendix/session/", "Session"), ("/lessons/a6-08-missing-phone/", "Next: The Missing Phone")],
    lead="You practice a weird login on a door you can afford to lock.",
    steps="""
1. An {% include term.html t="incident" %} needs the written plan. A {% include term.html t="compromised account" %} is one a stranger might open. A {% include term.html t="session" %} is one signed-in visit.
2. If you are doing a tabletop, say the steps aloud and stop before any real password change. Checkpoint can be the spoken list.
3. If a practice account exists, a parent sets a new passphrase in the vault, turns on or confirms the second lock, and uses the site's own sign-out-other-sessions button. VERIFY the label.
4. Label the event Check, then Act, because a parent did the change.
5. Checkpoint: the practice account needs the new secret, or the tabletop was spoken, and the main family email was not the practice target.
""",
))

add(dict(
    slug="a6-08-missing-phone",
    title="Incident Day: The Missing Phone",
    description="Walk the lost-phone plan with a spare phone or as a tabletop. End with a way back.",
    summary="Rehearse a missing phone without losing the phone you need tonight.",
    arc=6, number=8, part="2 of 3", rank="Chief", cost="0 EUR", points=20, order=608,
    mission="Walk the lost-phone plan using a spare phone or a tabletop. End with the phone still recoverable from the envelope.",
    goal="By the end, you have followed the lost-phone plan and a parent can still unlock the phone you practiced on.",
    analogy="You rehearse a fire drill. You do not burn the house to make the drill official.",
    before="The Lost-Phone Plan is in the envelope. The Weird Login part is done.",
    parent="You decide spare phone or tabletop. You do not remote-lock the only phone the family needs tonight. " + PILOT,
    wrong="Locking the only phone and discovering the envelope is empty. Fix: unlock with the screen lock if you still can. Undo: the maker's official page plus the envelope. If the envelope lacks the secret, a parent uses the account recovery they own.",
    quiz_q="What has to be true at the end?",
    quiz_a="The practice phone can be unlocked, or the tabletop never locked a real phone.",
    learn="Locked files are the last drill, and they use the restore you already practiced.",
    links=[("/lessons/a1-16-lost-phone/", "Lost-phone plan"), ("/lessons/a6-09-locked-files/", "Next: The Locked Files"), ("/parents/", "Parent guide")],
    lead="The phone is missing only in the story, unless a spare is the actor.",
    steps="""
1. Open the envelope's lost-phone plan with a parent. Read the four lines from that lesson.
2. Tabletop: point at each line. Do not press remote lock. Checkpoint: you read all four lines.
3. Spare phone: a parent may lock it with the screen lock, then unlock it with the secret from the envelope or the lock you set. Do not erase it.
4. Say who is allowed to start a remote lock. The answer is a parent.
5. Checkpoint: the phone you need tonight is unlocked in the room.
""",
))

add(dict(
    slug="a6-09-locked-files",
    title="Incident Day: The Locked Files",
    description="Restore one practice file and say the family does not pay a stranger for files. No malware.",
    summary="Restore a practice file and refuse a pretend ransom.",
    arc=6, number=9, part="3 of 3", rank="Chief", cost="0 EUR", points=20, order=609,
    mission="Restore one practice file from the off-machine copy and say that the family does not pay a stranger for files. No malware and no download.",
    goal="By the end, a practice file is back from the spare copy and a parent has heard the no-payment sentence.",
    analogy="Ransomware is a thief who locks a diary and asks for money. Your spare diary is the answer. You do not download a thief to practice.",
    before="The Restore Drill and The Missing Phone are done. The spare copy from Arc 1 still opens.",
    parent="You watch the original folder. You refuse any download that claims to simulate ransomware. " + PILOT,
    wrong="Downloading a real malware sample to see the lock screen. Fix: do not. Close the tab. Undo: if a file was downloaded, a parent deletes it without opening it and tells you the drill is over.",
    quiz_q="What do you do instead of paying?",
    quiz_a="A parent restores files from the spare copy. This drill restores one practice file.",
    learn="The exam briefing is the last lesson.",
    links=[("/appendix/ransomware/", "Ransomware"), ("/lessons/a1-12-restore/", "The Restore Drill"), ("/lessons/a6-10-exam/", "Next: How the Exam Works")],
    lead="The files are not really locked. You still practice the calm path.",
    steps="""
1. {% include term.html t="ransomware" %} locks files and asks for money. You will not run any.
2. Pretend a note says the photos are locked. Say aloud: we do not pay. We use the spare copy.
3. Repeat the restore drill with one practice file. Open it. A parent watches.
4. Point at the envelope and the spare disk. Those are the tools. A stranger's payment page is not a tool.
5. Checkpoint: the practice file is open, nothing was downloaded, and the no-payment sentence was said.
""",
))

add(dict(
    slug="a6-10-exam",
    title="How the Exam Works",
    description="Read the pass mark and the three parent missions. Nobody creates an account on the blog.",
    summary="Learn the exam rules: 32 of 40, three real missions, and the real Aumint Academy certificate.",
    arc=6, number=10, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=610,
    mission="Read the pass mark and the three missions aloud. A parent agrees to be the examiner. No one creates an account on the blog.",
    goal="By the end, a parent has agreed to mark the exam and you know the pass mark.",
    analogy="The exam is the last drill before a real certificate from Aumint Academy. It is a serious check, not a guessing game.",
    before="Incident Day's three parts are done. The question bank is a pile of questions on this site when it is published. This lesson explains the rules. It does not ask you to pass today unless a parent wants to start.",
    parent="You are the examiner for the three missions. The first payment of EUR 35 opens the full course to the whole family and includes one certificate. Each extra certificate is another EUR 35. The real Aumint Academy certificate is issued when the final exam is passed. The course covers about 90% of the CISSP certificate material. To issue the certificate, Aumint Academy needs the learner's real name and a real postal address; you provide those details, and the child does not type them. " + PILOT,
    wrong="1. Typing the learner's real name or address into a lesson page. Fix: a parent provides those details to Aumint Academy, never through a public lesson. Undo: if they were typed into a public page, close it and tell a parent. 2. Starting the exam before a parent is in the room. Fix: close it. Undo: a retake can draw a new set of questions, and mission signatures from a finished attempt can stay valid. 3. Skipping the final exam and expecting the certificate. Fix: the certificate is issued only when the final exam is finished. Undo: sit the exam when a parent is ready.",
    quiz_q="What is a pass?",
    quiz_a="32 correct answers out of 40, plus all three parent-signed missions. When the final exam is passed, Aumint Academy issues the real certificate. The course covers about 90% of the CISSP certificate material.",
    learn="Questions are drawn from a bank. Each one points back at a lesson. A retake can draw different questions. Mission signatures can stay valid.",
    links=[("/appendix/exam/", "Exam"), ("/appendix/pass-mark/", "Pass mark"), ("/parents/", "Parent guide")],
    lead="You learn the rules of the last test before anyone starts the clock.",
    steps="""
1. An {% include term.html t="exam" %} here is 40 multiple-choice questions plus three real missions. A {% include term.html t="question bank" %} is the larger pile the 40 are drawn from.
2. The {% include term.html t="pass mark" %} is 32 out of 40, and all three missions: restore a practice file, show that DNS is not open to the internet, and follow one incident card without sending a family log to a third-party model.
3. Points stay in this browser. There is no leaderboard and no account.
4. A parent says they will watch the missions. The first payment of EUR 35 opens the full course to the whole family and includes one certificate. Each extra certificate is another EUR 35. The real Aumint Academy certificate is issued when you pass the final exam. Aumint Academy needs the learner's real name and a real postal address; a parent provides them.
5. Checkpoint: a parent has agreed to be the examiner, and nobody created a blog account.
""",
))
