# Arc 4. Cloud. orders 401-412.
# The files in _lessons/a4-*.md are the lessons readers get.
# gen_lessons.py will not overwrite a file that already has an access field.

add(dict(
    slug="a4-01-tiny-room",
    title="A Tiny Room Far Away",
    description="Sketch a VPS as a tiny rented room. Do not create an account.",
    summary="Learn what a VPS is and leave the sign-up for a parent later.",
    arc=4, number=1, part="1 of 1", rank="Officer", cost="0 EUR", points=15, order=401,
    mission="Sketch the home helper and a far room, and say which one holds the family's photos. The photos stay on the home backup.",
    goal="By the end, you can explain a VPS as a rented computer in someone else's building.",
    analogy="The cloud is somebody else's building. A VPS is a tiny room you rent inside it. Your treasure maps stay at home.",
    before="Save the Shape, Not the Secrets is done. Paper only. No account.",
    parent="You keep cards in your wallet. " + PILOT,
    wrong="Signing up today because the drawing looked exciting. Fix: close the tab. Undo: if an account was opened, a parent sets a budget alert in the next lessons before any computer is created, or closes the account from the provider's own page.",
    quiz_q="Where do the family photos live?",
    quiz_a="On the home backup from Arc 1. Not on the rented room.",
    learn="Three doors are compared next. No account yet.",
    links=[("/appendix/vps/", "VPS"), ("/appendix/cloud/", "Cloud"), ("/lessons/a4-02-three-doors/", "Next: Three Free Doors")],
    lead="A far room can run a tunnel. It does not hold the family album.",
    steps="""
1. The {% include term.html t="cloud" %} means computers in a provider's building.
2. A {% include term.html t="VPS" %} is a virtual private server: a tiny rented computer in that building.
3. Draw your house, the helper, and a small room far away. Draw the photo backup in the house.
4. Say aloud: the far room is for the tunnel and the filter, not for the only copy of anything.
5. Checkpoint: the sketch exists, and no account was created.
""",
))

add(dict(
    slug="a4-02-three-doors",
    title="Three Free Doors",
    description="A parent reads today's official pages for Oracle Always Free, a GCP free e2-micro, and AWS as a lab only.",
    summary="Compare three free cloud doors from their official pages and create no account.",
    arc=4, number=2, part="1 of 1", rank="Officer", cost="0 EUR", points=15, order=402,
    mission="Write the chosen door and one limit a parent read on the official page today. Create no account.",
    goal="By the end, a paper note names the free door a parent prefers, with one limit copied from that provider's own page.",
    analogy="A free tier is a door with a sign that can change. A trial is a door that closes on a date. AWS, in this course, is a trial lab, not the family's home.",
    before="A Tiny Room Far Away is done. A parent opens the official pricing or free-tier pages. VERIFY every limit. This lesson refuses to print a number that was not read today.",
    parent="You read the official page aloud. You do not let a child type a card. Oracle Always Free is the first free door to read, then a GCP free e2-micro. AWS is the lab door only. " + PILOT,
    wrong="Trusting a blog comment that says a free shape includes a huge amount of RAM. Fix: use the number on the provider's own page today. Undo: you still have no account, so nothing is billing.",
    quiz_q="Which door is not the permanent home in this course?",
    quiz_a="The AWS free plan. It is a lab with an end date. VERIFY that date on Amazon's own page.",
    learn="The alarm bell comes before any virtual machine.",
    links=[("/appendix/free-tier/", "Free tier"), ("/appendix/trial/", "Trial"), ("/lessons/a4-03-alarm-bell/", "Next: Alarm Bell Before the Computer")],
    lead="You compare doors by reading the signs, not by walking through them.",
    steps="""
1. A {% include term.html t="free tier" %} costs nothing only while you stay inside a limit that the provider can change.
2. A {% include term.html t="trial" %} ends. When it ends, a card on file can be charged.
3. A parent opens the official page for Oracle Always Free and reads one limit aloud. Write that limit on paper with today's date.
4. A parent does the same for a GCP free e2-micro. Ask whether a public address costs money even when the computer is free. VERIFY. Write the answer.
5. A parent opens the AWS free-plan page and writes the end rule they see. Do not choose AWS as the home of the family DNS.
6. Checkpoint: the paper names one home door, one limit, and today's date. No account exists yet.
""",
))

add(dict(
    slug="a4-03-alarm-bell",
    title="Alarm Bell Before the Computer",
    description="A parent sets a budget alert. No virtual machine is created in this lesson.",
    summary="Set a cloud budget alert before any virtual machine exists.",
    arc=4, number=3, part="1 of 1", rank="Officer", cost="0 EUR", points=15, order=403,
    mission="A parent sets a budget alert and shows you the alert screen. No virtual machine exists when you stop.",
    goal="By the end, a parent account has a budget alert and no virtual machine.",
    analogy="A budget alert is a smoke alarm for money. You hang the alarm before you plug in the toaster.",
    before="Three Free Doors is done. A parent creates the account for the chosen provider. A payment card, if the provider demands one, is typed by a parent only.",
    parent="You type any card. You set the alert using the provider's own billing page. VERIFY the clicks. You do not create a virtual machine in this sitting. " + PILOT,
    wrong="Skipping the alert because the page said free. Fix: set the alert before the next lesson. Undo: if a computer was already created, a parent stops or deletes it from the provider's own console before this lesson ends.",
    quiz_q="What exists at the end of this lesson?",
    quiz_a="An account and a budget alert. Not a virtual machine.",
    learn="An SSH key is next, still before the computer is created.",
    links=[("/appendix/budget-alert/", "Budget alert"), ("/appendix/payment-card/", "Payment card"), ("/lessons/a4-04-ssh-key/", "Next: A Key That Is Not a Password")],
    lead="The alarm goes up first. The computer waits.",
    steps="""
1. A {% include term.html t="budget alert" %} warns a parent before a bill grows.
2. {% include term.html t="billing" %} is the page that shows charges. A {% include term.html t="payment card" %} is typed by a parent, or the family picks a provider that does not need one. VERIFY.
3. {% include cost-warning.html text="A free virtual machine can still grow a bill. A parent sets an alert first. A child does not type a card. This blog never asks for a card." %}
4. A parent creates the account and opens the budget or billing alerts page. Set an alert at a small amount the parent chooses. The amount is a family decision, not a number from this blog.
5. Show the alert screen. Do not press Create VM, or any button that starts a computer.
6. Checkpoint: the alert exists, and the instance list is empty.
""",
))

add(dict(
    slug="a4-04-ssh-key",
    title="A Key That Is Not a Password",
    description="Create an SSH key pair on a computer you already control. The private key stays out of Git.",
    summary="Make an SSH key pair before the cloud computer exists.",
    arc=4, number=4, part="1 of 2", rank="Officer", cost="0 EUR", points=15, order=404,
    mission="Create an SSH key pair. The public key may sit in the private repo. The private key goes in the parent vault and the envelope.",
    goal="By the end, an SSH key pair exists and the private key is in the vault and the envelope.",
    analogy="An SSH key is a key pair you already met with WireGuard. SSH is the text login that will use it. You still do not recite the private half.",
    before="A Tunnel in the House taught private and public keys. Alarm Bell Before the Computer is done. No virtual machine yet.",
    parent="You generate the key with the system's SSH tools and the official SSH documentation. You store the private key. " + PILOT,
    wrong="Emailing the private key to yourself. Fix: delete the email and make a new key. Undo: the old private key is burned if it left the house.",
    quiz_q="What is a key pair?",
    quiz_a="A public key you may share and a private key you must not.",
    learn="Part 2 creates the computer and turns off password login.",
    links=[("/appendix/ssh/", "SSH"), ("/appendix/ssh-key/", "SSH key"), ("/lessons/a4-05-step-inside/", "Next: Step Into the Room")],
    lead="You cut the key before you rent the room.",
    steps="""
1. {% include term.html t="SSH" %} is a text login to a far computer. An {% include term.html t="SSH key" %} is a key pair for that login.
2. A {% include term.html t="key pair" %} has a public half and a private half.
3. On the old PC or the home helper, a parent creates a key pair using the official SSH documentation for your system. VERIFY the current steps. Do not invent extra flags.
4. The public key can be copied into the private repository as a labeled public file. The private key goes into the vault and the envelope.
5. Checkpoint: a parent can point at the private key file on disk and at the envelope note, and the cloud instance list is still empty.
""",
))

add(dict(
    slug="a4-05-step-inside",
    title="Step Into the Room",
    description="Create one free virtual machine, log in with the key, and turn off password login.",
    summary="Log in to one free VM with the SSH key and turn password login off.",
    arc=4, number=5, part="2 of 2", rank="Chief", cost="0 EUR", points=20, order=405,
    mission="Log in with the key, turn off password login, and log in a second time. The provider web console login goes in the envelope before password login is turned off.",
    goal="By the end, you can log in with the key, password login is off, and a parent can still open the provider console.",
    analogy="A virtual machine is a computer made of software inside the provider's machine. The web console is a side door a parent keeps.",
    before="A Key That Is Not a Password is done. The budget alert exists. A paid VPS is only if the free door failed. VERIFY the monthly EUR price before any paid choice, plus how to cancel.",
    parent="You create the smallest free shape that matches the official free tier. You write the console login into the envelope before password login is disabled. You show the cost warning if this is a paid server. " + PILOT,
    wrong="Turning off password login before the key works a second time. Fix: use the provider console, which you saved, and turn password login back on until the key works. Undo: the console is the undo.",
    quiz_q="What do you test before you turn off password login?",
    quiz_a="A second login with the key, in a new window, while the first window is still open.",
    learn="The cloud guest list is next.",
    links=[("/appendix/virtual-machine/", "Virtual machine"), ("/lessons/a4-06-cloud-guest-list/", "Next: The Cloud Door's Guest List"), ("/parents/", "Parent guide")],
    lead="You step into the room with a key, and you keep a side door for a parent.",
    steps="""
1. A {% include term.html t="virtual machine" %} is a software computer in the provider's building.
2. {% include cheapest-first.html %}
3. {% include cost-warning.html text="Stay on the free shape you verified. A parent deletes the machine if a price appears. A child does not type a card to fix an error." %}
4. A parent creates one machine from the provider's console and adds the public key using that console's own form. VERIFY the free shape's name on the page today.
5. Write the web console login path into the envelope. Log in with SSH from the home computer using the official SSH docs.
6. Open a second window and log in with the key again. Only then may a parent turn off password login, using the system's own SSH config documentation.
7. Checkpoint: the second window logged in with the key, and the envelope mentions the web console.
""",
))

add(dict(
    slug="a4-06-cloud-guest-list",
    title="The Cloud Door's Guest List",
    description="Leave SSH as the only open cloud door. Keep the provider web console working.",
    summary="Close extra cloud doors and keep a parent's web console.",
    arc=4, number=6, part="1 of 1", rank="Chief", cost="0 EUR", points=20, order=406,
    mission="Leave SSH as the only open door, limited the way the provider allows. Confirm a parent can still open the web console.",
    goal="By the end, the cloud firewall allows SSH and blocks other doors, and the web console still opens.",
    analogy="A cloud firewall is the same guest list, hung on the far building's door.",
    before="Step Into the Room is done. The computer firewall lesson from Arc 2 is the same idea. Do not type a real address into the blog. Use the provider's own my address button if it has one.",
    parent="You edit the cloud firewall. You test the web console before you close the laptop. " + PILOT,
    wrong="Allowing every address on every port because the form was confusing. Fix: set the list back to SSH only. Undo: the provider console still works if you kept it. If SSH dies, the console is how a parent fixes the list.",
    quiz_q="What is the cloud firewall?",
    quiz_a="The guest list on the rented room. SSH may knock. Random doors may not.",
    learn="A bouncer for guessing passwords is next. You will not lock yourself out on purpose.",
    links=[("/appendix/cloud-firewall/", "Cloud firewall"), ("/lessons/a4-07-bouncer/", "Next: The Bouncer"), ("/parents/", "Parent guide")],
    lead="The far door gets a guest list before you move the phone book there.",
    steps="""
1. A {% include term.html t="cloud firewall" %} is the provider's guest list for the virtual machine.
2. A parent opens that list in the provider console. Remove rules you do not need. Leave SSH. VERIFY the port in the provider's docs and in your SSH setup. They must match.
3. If the form can limit SSH to your current address, a parent may use the provider's button. Do not copy that address into this blog.
4. Open the web console once to prove the side door works. Then SSH once more from home.
5. Checkpoint: SSH works, extra doors are closed, and the web console still opens for a parent.
""",
))

add(dict(
    slug="a4-07-bouncer",
    title="The Bouncer",
    description="Install Fail2ban and show that it is running. Do not lock the account on purpose.",
    summary="Turn on Fail2ban and read its status without locking yourself out.",
    arc=4, number=7, part="1 of 1", rank="Chief", cost="0 EUR", points=20, order=407,
    mission="Show Fail2ban running. Do not lock the account on purpose. The undo is the provider console.",
    goal="By the end, Fail2ban is running and you can say what a brute-force guess is.",
    analogy="Fail2ban is a bouncer who asks someone to wait outside after too many wrong knocks. You do not test it by getting yourself thrown out.",
    before="The Cloud Door's Guest List is done. VERIFY the Fail2ban package name for this system on the project's site.",
    parent="You install from the system packages. You do not stage a fake attack. " + PILOT,
    wrong="Typing many bad passwords to see a ban. Fix: stop. If you are banned, a parent uses the web console and the project's own unban steps. Undo: the console does not use that SSH door.",
    quiz_q="What is a brute-force attempt?",
    quiz_a="Guessing a password by trying huge numbers of them. The bouncer slows that down. A long key is still the real lock.",
    learn="The tunnel moves next, before any DNS service.",
    links=[("/appendix/fail2ban/", "Fail2ban"), ("/appendix/brute-force/", "Brute force"), ("/lessons/a4-08-move-tunnel/", "Next: Move the Tunnel")],
    lead="The bouncer is awake. You do not pick a fight with the bouncer.",
    steps="""
1. {% include term.html t="Fail2ban" %} watches for repeated failures and temporarily blocks the source.
2. A {% include term.html t="brute force" %} is a flood of password guesses.
3. A parent installs Fail2ban from the official package for this system and starts it using the project's own instructions. VERIFY the service name.
4. Read the status together. Running is the win. Do not generate fake failures.
5. Checkpoint: the status says it is running, and SSH from home still works.
""",
))

add(dict(
    slug="a4-08-move-tunnel",
    title="Move the Tunnel",
    description="Run WireGuard on the VPS and connect a phone. DNS stays closed.",
    summary="Bring the phone tunnel up to the VPS with nothing else listening.",
    arc=4, number=8, part="1 of 3", rank="Chief", cost="0 EUR", points=20, order=408,
    mission="Connect the phone to the VPS tunnel. Nothing else is listening. The DNS port stays closed.",
    goal="By the end, the phone connects to WireGuard on the VPS and DNS is not open.",
    analogy="You built the same corridor as at home, with the far post office at the other end. The phone book has not moved in yet.",
    before="Knock From Outside and the cloud guest list are done. The home tunnel can stay as it is.",
    parent="You copy the WireGuard lessons, not the private key, into the server using the official docs. New keys for the server go in the vault. " + PILOT,
    wrong="Opening UDP 53 in the cloud firewall because a guide mixed the steps. Fix: delete that rule. Undo: the cloud guest list from the last lesson is the picture of a clean door.",
    quiz_q="What is listening when this part ends?",
    quiz_a="WireGuard. Not a DNS server.",
    learn="The phone book moves through the tunnel in part 2.",
    links=[("/lessons/a3-11-tunnel-home/", "Home tunnel lesson"), ("/lessons/a4-09-book-through-tunnel/", "Next: The Phone Book Through the Tunnel"), ("/parents/", "Parent guide")],
    lead="The corridor reaches the far room. The phone book stays home for one more lesson.",
    steps="""
1. A parent installs WireGuard on the VPS the same way as on the helper, from the official instructions. VERIFY.
2. Create a new key pair for this server. Private key in the vault and the envelope. Do not reuse a key by pasting it into chat.
3. Connect the phone to this server. Load one page through the tunnel.
4. Look at the cloud firewall. SSH and the WireGuard port may be open. Port 53 must not be added.
5. Checkpoint: the phone tunnel is up, and the firewall page shows no DNS door.
""",
))

add(dict(
    slug="a4-09-book-through-tunnel",
    title="The Phone Book Through the Tunnel",
    description="Install Pi-hole and Unbound on the VPS so they answer only on the tunnel address.",
    summary="DNS on the VPS answers only through WireGuard.",
    arc=4, number=9, part="2 of 3", rank="Chief", cost="0 EUR", points=20, order=409,
    mission="From the phone, on the tunnel, load a page through the VPS Pi-hole. Off the tunnel, the VPS does not answer DNS.",
    goal="By the end, DNS works through the tunnel and does not answer from the open internet.",
    analogy="The listen address is the door the clerk actually sits behind. You sit the clerk in the corridor, not on the pavement.",
    before="Move the Tunnel is done. Unbound Answers Quietly is done. VERIFY Pi-hole's guide for binding to one address.",
    parent="You set the listen address to the tunnel address, not to every address. You do not open port 53 in the cloud firewall. " + PILOT,
    wrong="Choosing listen on all interfaces. Fix: change it to the tunnel address and restart using Pi-hole's own docs. Undo: if the house breaks, phones leave the tunnel and use their normal DNS. The home helper can still be the house phone book.",
    quiz_q="What is an open resolver?",
    quiz_a="A DNS server that answers the whole internet. This course does not build one.",
    learn="The next part proves the pavement door is shut.",
    links=[("/appendix/listen-address/", "Listen address"), ("/appendix/open-resolver/", "Open resolver"), ("/lessons/a4-10-not-on-street/", "Next: Prove the Book Is Not on the Street")],
    lead="The clerk sits in the corridor. Strangers on the pavement get no answer.",
    steps="""
1. A {% include term.html t="listen address" %} is the house number a service pays attention to.
2. An {% include term.html t="open resolver" %} answers lookups for anyone on the internet. Do not build one.
3. A parent installs Pi-hole and Unbound on the VPS using the same official guides as at home. Set DNS to listen on the WireGuard address only. VERIFY the setting name in the current guide.
4. On the phone, with the tunnel on, set DNS to that tunnel address and load one page.
5. Turn the tunnel off. The phone should use ordinary DNS again, and it should not be using the VPS as a public phone book.
6. Checkpoint: a page loads on the tunnel, and the cloud firewall still has no public DNS rule.
""",
))

add(dict(
    slug="a4-10-not-on-street",
    title="Prove the Book Is Not on the Street",
    description="Read the cloud firewall with a parent and update the sanitized Git template.",
    summary="Point at the firewall rule that keeps DNS off the internet.",
    arc=4, number=10, part="3 of 3", rank="Chief", cost="0 EUR", points=20, order=410,
    mission="A parent reads the firewall page with you and you both point at DNS is not allowed from the internet. Update the sanitized Git template. Do not scan anybody else's machine.",
    goal="By the end, you and a parent have seen that public DNS is closed, and the private repo template matches that shape.",
    analogy="You and a parent look at the guest list together. The phone-book door is not on the street side.",
    before="The Phone Book Through the Tunnel is done. Save the Shape, Not the Secrets taught templates.",
    parent="You read the firewall page. You refuse any scan of other people's computers. " + PILOT,
    wrong="Using a random open-port website against someone else's address. Fix: close the tab. Undo: you only read your own firewall page. If a tool was aimed at another network, a parent stops it and you do not repeat it.",
    quiz_q="How do you prove DNS is closed?",
    quiz_a="By reading your own cloud firewall page with a parent. Not by scanning strangers.",
    learn="AWS gets a warning sign next, even if you never open it.",
    links=[("/lessons/a3-13-save-shape/", "Sanitized config lesson"), ("/lessons/a4-11-lab-sign/", "Next: The Six-Month Lab Sign"), ("/parents/", "Parent guide")],
    lead="You prove the phone book is indoors by reading the door list, not by shouting in the street.",
    steps="""
1. A parent opens the cloud firewall page. Together, point at the rules. Say whether port 53 is allowed from the internet. The answer you want is no.
2. If it is allowed, a parent deletes that rule and you look again.
3. Update the template in the private repository so a future reader sees DNS listens on the tunnel only. Placeholders stay placeholders.
4. Checkpoint: a parent agrees the firewall shows no public DNS, and the template in Git says the same thing without real keys.
""",
))

add(dict(
    slug="a4-11-lab-sign",
    title="The Six-Month Lab Sign",
    description="Write a dated note that AWS is a lab, not the home of the family DNS.",
    summary="Put an AWS lab warning in the envelope. Do not move the family DNS there.",
    arc=4, number=11, part="1 of 1", rank="Officer", cost="0 EUR", points=15, order=411,
    mission="Put a dated note in the envelope: AWS is a lab, not the home of the family DNS. If a parent already opened AWS, add a calendar date to delete the lab.",
    goal="By the end, the envelope says AWS is a lab with an end, and the family DNS does not depend on it.",
    analogy="A trial is a visitor sticker that expires. You do not move the house locks onto a sticker.",
    before="Alarm Bell Before the Computer is done. VERIFY the current AWS free-plan length on Amazon's own page before you trust the words six months. This course plans for a short lab. The official page wins if it disagrees.",
    parent="You own any AWS account. You set a deletion date if one exists. You do not move Pi-hole there as the permanent home. " + PILOT,
    wrong="Moving the family DNS onto a trial because the trial looks bigger. Fix: point DNS back at the home helper or the free-door VPS you already proved. Undo: the envelope's old DNS line and the home helper are the way back.",
    quiz_q="What is AWS for in this course?",
    quiz_a="A lab with an end date, if a parent wants one. Not the permanent phone book.",
    learn="The move-out drill practices leaving.",
    links=[("/lessons/a4-12-move-out/", "Next: The Move-Out Drill"), ("/parents/", "Parent guide"), ("/appendix/trial/", "Trial")],
    lead="You hang a sign: this lab closes. The family's phone book lives somewhere you can leave on purpose.",
    steps="""
1. Read the note from Three Free Doors. A parent checks Amazon's free-plan page again today. VERIFY.
2. Write in the envelope: AWS is a lab, not the home of family DNS, plus the end rule you read today.
3. If no AWS account exists, you are done. Do not create one to finish the lesson.
4. If an account exists, a parent adds a calendar reminder to delete the lab resources. A parent sets a budget alert there too if it is missing.
5. Checkpoint: the envelope has the dated note, and family DNS still points at the home helper or the free-door VPS you already checked.
""",
))

add(dict(
    slug="a4-12-move-out",
    title="The Move-Out Drill",
    description="Follow the sanitized repo far enough to see the shape, and write what to do when a free tier ends.",
    summary="Practice leaving a free cloud offer using the template and a written checklist.",
    arc=4, number=12, part="1 of 1", rank="Chief", cost="0 EUR", points=20, order=412,
    mission="Follow the sanitized repo far enough to see the shape on a machine you already control, or do the same with the home helper if there is no VPS. Write the free-tier-ended steps in the private repo.",
    goal="By the end, a one-page move-out plan is in the private repository and you have seen the template open on a machine you control.",
    analogy="A move-out plan is the checklist taped inside a rental. Export means taking a copy of the shape with you. The keys stay in the envelope.",
    before="Save the Shape and Alarm Bell are done. If you have a VPS, Prove the Book Is Not on the Street is done too. A paid server's cancel steps must be read on the provider's own billing page. VERIFY.",
    parent="You can delete the virtual machine from the provider console. You do not delete it until the home helper or another safe place still answers DNS for the test device. " + PILOT,
    wrong="Deleting the only working DNS and the home helper on the same afternoon. Fix: keep one of them serving the test device. Undo: the old DNS line in the envelope returns the house to the ISP default.",
    quiz_q="What is in the move-out page?",
    quiz_a="Steps to export the shape, keep secrets in the envelope, delete cloud resources, and put DNS back. No live keys.",
    learn="The night watch starts after you know you can leave.",
    links=[("/appendix/move-out-plan/", "Move-out plan"), ("/appendix/export/", "Export"), ("/lessons/a5-01-night-watch/", "Next: The Night Watch")],
    lead="Free rooms change their signs. You practice walking out while the lights are still on.",
    steps="""
1. A {% include term.html t="move-out plan" %} is the written way to leave a free offer before it becomes a bill.
2. An {% include term.html t="export" %} is a copy of the shape you can carry. Your template is that copy.
3. Open the template from the private repository on the home helper. Read it aloud. Placeholders should still be placeholders.
4. A parent writes a short page in that repository: check the bill, keep the envelope, point DNS at the home helper or the ISP default, delete the virtual machine, confirm the budget page goes quiet. VERIFY the delete button's name on the provider's docs when you need it. Do not delete today unless a parent has decided the lab is over.
5. If this server is paid, the page includes the monthly EUR amount a parent just read, and the cancel steps from the provider. If you do not have a paid server, write no paid server.
6. Checkpoint: the page is in the private repository, a test device still loads a site, and no secret was added to Git.
""",
))
