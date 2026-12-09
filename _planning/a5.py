# Arc 5. Night watch. Chief. orders 501-509.
# The files in _lessons/a5-*.md are the lessons readers get.
# gen_lessons.py will not overwrite a file that already has an access field.

add(dict(
    slug="a5-01-night-watch",
    title="The Night Watch",
    description="Learn what a small SOC is, and write the three allowed outcomes of an alert.",
    summary="Write Ignore, Check, and Act as the only three endings for a family alert.",
    arc=5, number=1, part="1 of 1", rank="Chief", cost="0 EUR", points=20, order=501,
    mission="Write three sentences a family alert is allowed to cause: ignore, check with a parent, act with a parent. No software yet.",
    goal="By the end, you can say what a SOC is at home and which three endings an alert may have.",
    analogy="A SOC is a night watch with a notebook. An alert is a note that something changed. A log is the notebook itself.",
    before="The Move-Out Drill is done. Paper. No install.",
    parent="You agree that Act means with a parent, not a child blocking a sibling's device. " + PILOT,
    wrong="Installing five tools on the first night. Fix: finish the paper. Undo: nothing was installed.",
    quiz_q="What does Act mean here?",
    quiz_a="Do the next step with a parent. It does not mean blocking someone else's phone alone.",
    learn="Netdata draws the heartbeat next.",
    links=[("/appendix/soc/", "SOC"), ("/appendix/alert/", "Alert"), ("/lessons/a5-02-heartbeat/", "Next: The Helper's Heartbeat")],
    lead="The night watch is a notebook and a person. The charts come after the rules.",
    steps="""
1. A {% include term.html t="SOC" %} is a security operations center. At home it is a parent, you, and a few charts.
2. An {% include term.html t="alert" %} is a note that something changed. A {% include term.html t="log" %} is the written trail.
3. Write three lines: Ignore means ordinary. Check means look with a parent. Act means a parent does the next step, such as the envelope plan.
4. Add a fourth line the course forbids: no secret in a chat, and no blocking a family member as a joke.
5. Checkpoint: the paper has the three lines, and no new program is installed.
""",
))

add(dict(
    slug="a5-02-heartbeat",
    title="The Helper's Heartbeat",
    description="Install Netdata so another home device can open it, and mobile data without the tunnel cannot.",
    summary="Open Netdata from home and keep it off the public internet.",
    arc=5, number=2, part="1 of 2", rank="Chief", cost="0 EUR", points=20, order=502,
    mission="Open the Netdata page from another home device. A phone on mobile data, with the tunnel off, must not reach it.",
    goal="By the end, Netdata opens on the home street and does not open from the public internet.",
    analogy="A dashboard is a wall of charts. A metric is one number on that wall, such as how full the disk is.",
    before="The Night Watch and A Parent Holds the Keys are done. Prefer the old PC or the home helper. A Pi only if Netdata's current docs say this board is fine. VERIFY. If you put it on the VPS, the cloud guest list must keep it off the public internet. Use the tunnel.",
    parent="You install from Netdata's official docs. You do not publish the page. " + PILOT,
    wrong="Opening the dashboard to the whole internet so you can see it from school. Fix: close that firewall rule. Undo: the cloud guest list or the home router forward list is where a parent removes it.",
    quiz_q="Who is allowed to open the heartbeat page?",
    quiz_a="A device at home, or a device on your tunnel. Not the open internet.",
    learn="You read one chart in part 2.",
    links=[("/appendix/netdata/", "Netdata"), ("/appendix/dashboard/", "Dashboard"), ("/lessons/a5-03-read-heartbeat/", "Next: Read the Heartbeat")],
    lead="The helper gets a heartbeat you can see from the sofa, not from the whole city.",
    steps="""
1. {% include term.html t="Netdata" %} draws live charts of a computer's health.
2. A {% include term.html t="metric" %} is one of those numbers. A {% include term.html t="dashboard" %} is the page of charts.
3. {% include hardware-fit.html software="Netdata" ram="VERIFY Netdata's current note. A small helper is the intended host." disk="VERIFY. Leave room for the system." cpu="VERIFY. A 64-bit CPU is the safe choice." %}
4. A parent follows Netdata's official install for your system. Bind it to the home address or the tunnel, using that documentation. Do not add a public firewall rule.
5. Open the page from another device on the home Wi-Fi. Then a parent turns a phone to mobile data, tunnel off, and shows that the page does not load.
6. Checkpoint: home can see it, the public internet cannot.
""",
))

add(dict(
    slug="a5-03-read-heartbeat",
    title="Read the Heartbeat",
    description="Show a parent one chart and say what would make you call them.",
    summary="Explain one Netdata chart and change nothing.",
    arc=5, number=3, part="2 of 2", rank="Chief", cost="0 EUR", points=20, order=503,
    mission="Show a parent one chart and say what would make you call them. Change nothing.",
    goal="By the end, you can explain one chart in a sentence a parent understands.",
    analogy="The chart is a fever line. You do not throw medicine because the line wiggled once.",
    before="The Helper's Heartbeat opens from home.",
    parent="You listen to the sentence. You decide if a full disk is worth a shopping trip. " + PILOT,
    wrong="Deleting files you do not recognise because a disk chart looked high. Fix: stop and ask. Undo: deleted system files may not come back. The backup is for family folders, not for random cleaning.",
    quiz_q="What is a reason to call a parent from this page?",
    quiz_a="The disk is filling up, or the helper looks offline. A small wiggle in a line is not an emergency.",
    learn="Uptime Kuma asks a simpler question: are you awake?",
    links=[("/lessons/a5-04-awake/", "Next: Is It Awake?"), ("/parents/", "Parent guide"), ("/appendix/metric/", "Metric")],
    lead="You learn one chart. You do not touch the machine because a line moved.",
    steps="""
1. Open the dashboard from a home device.
2. A parent helps you find a disk or memory chart. VERIFY the labels in this version of Netdata.
3. Say one sentence: this chart tells us how full the disk is, and I would call you if it stayed almost full.
4. Change no setting.
5. Checkpoint: a parent can repeat your sentence.
""",
))

add(dict(
    slug="a5-04-awake",
    title="Is It Awake?",
    description="Add one Uptime Kuma check for the Pi-hole host. Keep it private.",
    summary="See one green check for the helper. No public status page.",
    arc=5, number=4, part="1 of 2", rank="Chief", cost="0 EUR", points=20, order=504,
    mission="Add one check for the Pi-hole host. See it go green. No public status page.",
    goal="By the end, Uptime Kuma shows one green check for a host you run.",
    analogy="A monitor asks are you awake? Uptime is how long the answer stayed yes.",
    before="The Night Watch and Pi-hole Moves In are done. VERIFY Uptime Kuma's official install. A Pi only if those docs say it fits.",
    parent="You install from the official project. You do not turn on a public page. " + PILOT,
    wrong="Sharing a public status link that shows your home host names. Fix: disable the public page in the app's own settings. Undo: delete the public share if one was created.",
    quiz_q="What does green mean here?",
    quiz_a="The check you added got an answer. It does not mean the whole family is safe forever.",
    learn="Part 2 proves the status page stays home.",
    links=[("/appendix/uptime-kuma/", "Uptime Kuma"), ("/appendix/monitor/", "Monitor"), ("/lessons/a5-05-status-home/", "Next: A Status Page That Stays Home")],
    lead="One question: is the helper awake? One green light is enough.",
    steps="""
1. {% include term.html t="Uptime Kuma" %} checks whether something is awake.
2. A {% include term.html t="monitor" %} is one of those checks. {% include term.html t="uptime" %} is how long it stayed awake.
3. A parent installs Uptime Kuma from the project's official instructions. VERIFY the port it uses, and do not forward that port.
4. Add one check for the Pi-hole host using a home address on your paper. Wait until it shows up.
5. Checkpoint: one check is green, and you did not create a public link.
""",
))

add(dict(
    slug="a5-05-status-home",
    title="A Status Page That Stays Home",
    description="Open the status page on the home street and fail to open it from mobile data with the tunnel off.",
    summary="Keep the status page at home.",
    arc=5, number=5, part="2 of 2", rank="Chief", cost="0 EUR", points=20, order=505,
    mission="Open the status page on the home street and fail to open it from mobile data with the tunnel off.",
    goal="By the end, the status page works at home and fails from the public internet.",
    analogy="A status page is a sign on the inside of the clubhouse door. You do not nail it to the street.",
    before="Is It Awake? has one green check.",
    parent="You try the mobile-data test. You remove any forward you find. " + PILOT,
    wrong="Calling the test a failure when the page does not load on mobile data. That failure is the success. Fix: none, unless it did load. Undo: if it loaded, remove the firewall or router forward that allowed it.",
    quiz_q="Where may the status page open?",
    quiz_a="On the home street, or through your tunnel. Not from mobile data with the tunnel off.",
    learn="DNS logs are next, and only with the family knowing.",
    links=[("/appendix/status-page/", "Status page"), ("/lessons/a5-06-phone-book-remembered/", "Next: What the Phone Book Remembered"), ("/parents/", "Parent guide")],
    lead="The sign stays inside.",
    steps="""
1. A {% include term.html t="status page" %} is a simple up-or-down board.
2. Open it from a device on home Wi-Fi. You should see the green check.
3. A parent switches a phone to mobile data and turns the tunnel off. The page should not load.
4. If it loads, a parent removes the public rule and you try again.
5. Checkpoint: home works, mobile data without the tunnel does not.
""",
))

add(dict(
    slug="a5-06-phone-book-remembered",
    title="What the Phone Book Remembered",
    description="With the family told, find one known device in the DNS log and explain one fake sample line.",
    summary="Read one DNS log line with consent, using a fake example in the lesson.",
    arc=5, number=6, part="1 of 1", rank="Chief", cost="0 EUR", points=20, order=506,
    mission="With everyone at home told, find one known device in the DNS log and explain one line. The sample line in the lesson uses a fake name.",
    goal="By the end, you can explain one log line and you have asked before looking at family lookups.",
    analogy="The log is the phone book's memory. Consent means the people in the house know you are reading it.",
    before="One Phone Tries the Filter is done. VERIFY whether your Pi-hole version still names dnsmasq or a newer engine. Use the name the screen actually shows.",
    parent="You tell the household first. You do not screenshot the log into a chat. " + PILOT,
    wrong="Reading a sibling's lookups in secret. Fix: close the log and ask a parent to set a house rule. Undo: you cannot unsee a line. You can stop, and you do not repeat it as gossip.",
    quiz_q="What is consent here?",
    quiz_a="A clear yes from the people whose lookups you are about to read.",
    learn="The heavy watch has a size test before it is installed.",
    links=[("/appendix/dnsmasq/", "dnsmasq"), ("/appendix/consent/", "Consent"), ("/lessons/a5-07-heavy-gate/", "Next: The Heavy Watch Looks at the Door")],
    lead="You read one line, and the house knows you are reading.",
    steps="""
1. {% include term.html t="dnsmasq" %} is a small program that can answer DNS on a local network. Your screen might use a newer name. VERIFY and use that name.
2. {% include term.html t="consent" %} means the family has been told.
3. The sample line in this lesson is fiction: a device asked for example.invalid. That name is not your family.
4. A parent tells anyone at home. Then open the Pi-hole log through the home page or the tunnel. Find one device you recognise. Say what it asked for, in one sentence, in the room.
5. Do not copy the real line into the blog, a chat, or a model.
6. Checkpoint: one spoken sentence, one told household, no screenshot posted.
""",
))

add(dict(
    slug="a5-07-heavy-gate",
    title="The Heavy Watch Looks at the Door",
    description="Decide if any computer you control is big enough for Wazuh. Too small is a finished lesson.",
    summary="Write fits or does not fit for Wazuh. A Pi is a stop.",
    arc=5, number=7, part="1 of 3", rank="Chief", cost="0 EUR", points=20, order=507,
    mission="Write fits or does not fit on paper. If it does not fit, Netdata remains the watch and this lesson is finished.",
    goal="By the end, you know whether Wazuh is allowed on a machine you have.",
    analogy="Wazuh is a heavy watch that needs a big wrist. A Pi is not that wrist. A tiny free VM is not that wrist.",
    before="The Helper's Heartbeat is done. Choose Your Shield and the hardware side quest taught the numbers. VERIFY Wazuh's current all-in-one quickstart. Planning figures to re-check: about 8 GiB RAM, 4 cores, 50 GB disk, 64-bit, and free room for its data.",
    parent="You refuse a Pi and a 1 GB VM even if a tutorial says to try. An Oracle Arm VM is allowed only if today's free shape shows at least about 8 GiB. VERIFY. A paid server needs the cost warning and a real EUR price. " + PILOT,
    wrong="Starting the installer on a Pi to see what happens. Fix: stop. Undo: uninstall using the package tools if it partially installed, and keep Netdata.",
    quiz_q="Where may Wazuh run in this course?",
    quiz_a="On an old PC that fits, or on a free VM whose current shape fits. Not on a Pi. Not on a 1 GB VM.",
    learn="Part 2 installs only if the gate said fits.",
    links=[("/appendix/wazuh/", "Wazuh"), ("/appendix/agent/", "Agent"), ("/lessons/a5-08-heavy-wakes/", "Next: The Heavy Watch Wakes Up")],
    lead="You measure the door before you drag the heavy watch through it.",
    steps="""
1. {% include term.html t="Wazuh" %} collects security alerts. An {% include term.html t="agent" %} is a small watcher that can send notes to it. You do not install the agent today.
2. {% include hardware-fit.html software="Wazuh all-in-one" ram="about 8 GiB. VERIFY Wazuh's quickstart. Never a Pi. Never a 1 GB VM." disk="about 50 GB, with free room for its data. VERIFY." cpu="4 cores, 64-bit. VERIFY." %}
3. Read the numbers from the side quest paper or from the provider's shape page. Write fits or does not fit.
4. If it does not fit, say aloud: Netdata stays the watch. Stop. That is a complete lesson.
5. Checkpoint: the paper says fits or does not fit, and a too-small machine was not forced.
""",
))

add(dict(
    slug="a5-08-heavy-wakes",
    title="The Heavy Watch Wakes Up",
    description="Install Wazuh only on a machine that passed the gate. Keep the page off the public internet.",
    summary="Open the Wazuh page on the home street or through the tunnel.",
    arc=5, number=8, part="2 of 3", rank="Chief", cost="0 EUR", points=20, order=508,
    mission="Open the Wazuh page on the home street or through the tunnel. It is not open to the internet. If the gate failed, explain why you stopped.",
    goal="By the end, the Wazuh page opens privately, or you have repeated why the gate stopped you.",
    analogy="A service is a program that stays running so you can ask it questions. The heavy watch is that kind of program.",
    before="The Heavy Watch Looks at the Door is done. If the paper says does not fit, this lesson is a re-read, not an install.",
    parent="You follow Wazuh's official quickstart. You do not open the page to the internet. " + PILOT,
    wrong="Forwarding the dashboard so you can see it from a cafe. Fix: remove the forward. Undo: the provider console or the router list, same as the other dashboards.",
    quiz_q="What do you do when the gate said does not fit?",
    quiz_a="You explain the stop. You do not install. Netdata remains the watch.",
    learn="One alert gets a label in the last part.",
    links=[("/appendix/service/", "Service"), ("/lessons/a5-09-one-alert/", "Next: One Alert, Explained"), ("/parents/", "Parent guide")],
    lead="If the door was too small, you do not squeeze. If it fit, the watch wakes in private.",
    steps="""
1. A {% include term.html t="service" %} stays running in the background.
2. If the paper says does not fit, reread the gate lesson with a parent and stop. Mission complete.
3. If it fits, a parent follows Wazuh's current all-in-one quickstart on that machine only. VERIFY every command on their page. This lesson does not copy a second set of commands.
4. Open the page from home or through the tunnel. Confirm mobile data with the tunnel off cannot open it.
5. Checkpoint: either the private page is open, or you stopped because the machine was too small.
""",
))

add(dict(
    slug="a5-09-one-alert",
    title="One Alert, Explained",
    description="Read one Wazuh alert, or a printed sample, and label it Ignore, Check, or Act.",
    summary="Label one alert and take no blocking action.",
    arc=5, number=9, part="3 of 3", rank="Chief", cost="0 EUR", points=20, order=509,
    mission="Read one alert aloud and put it in Ignore, Check, or Act. Take no blocking action. If you have no second machine, label the sample in this lesson.",
    goal="By the end, one alert has a label and nobody was blocked.",
    analogy="A false positive is an alert that looks scary and is ordinary, like a smoke alarm that hates toast.",
    before="The Heavy Watch Wakes Up is done. An agent on a second computer is optional. VERIFY whether a small Pi can run an agent before you try. If you are unsure, use the sample.",
    parent="You decide the label with the child. You do not enable automatic blocking. " + PILOT,
    wrong="Turning on an active response that locks accounts. Fix: leave active response off. Undo: a parent uses the Wazuh docs and the envelope if something was locked.",
    quiz_q="What is a false positive?",
    quiz_a="An alert that looks bad and turns out to be ordinary. Check with a parent before you call it an attack.",
    learn="The parrot in Arc 6 may suggest a label. It does not replace this human step.",
    links=[("/appendix/false-positive/", "False positive"), ("/lessons/a6-01-parrot/", "Next: A Parrot That Reads Alerts"), ("/parents/", "Parent guide")],
    lead="One alert. One label. No blocking.",
    steps="""
1. A {% include term.html t="false positive" %} is a scary-looking alert about something ordinary.
2. Sample alert, fiction: Helper disk space warning during a backup copy. A fair label is Check, because a parent looks, and it may be the backup from Arc 1. It is not Act by itself.
3. If Wazuh is installed and a parent wants one agent, follow Wazuh's agent docs on a second computer that fits. If not, use the sample.
4. Read one real alert or the sample aloud. Write Ignore, Check, or Act. Do nothing that blocks a person or a device.
5. Checkpoint: the label is written, and the house network works as it did when you started.
""",
))
