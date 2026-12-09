# Arc 3. Home defence. Officer. orders 301-313.
# The files in _lessons/a3-*.md are the lessons readers get.
# gen_lessons.py will not overwrite a file that already has an access field.

add(dict(
    slug="a3-01-choose-shield",
    title="Choose Your Shield",
    description="Pick an old computer or a Raspberry Pi the family already owns. Write the hardware numbers on paper.",
    summary="Choose the helper computer and write its RAM, disk, and 64-bit answer on paper.",
    arc=3, number=1, part="1 of 1", rank="Officer", cost="0 EUR", points=15, order=301,
    mission="Write the chosen machine, its RAM, disk space, and whether it is 64-bit, on paper. Stop if the only copy of family photos lives on that machine.",
    goal="By the end, the family has chosen a helper computer, or has stopped because the only spare files live on it.",
    analogy="The helper is a shield, not the whole fort. The fort's photos stay on the backup from Arc 1.",
    before="Arc 2 is complete. If the helper will be an old PC, do the side quest Does This Computer Fit first. A Pi the family must buy is not 0 EUR. VERIFY any shelf price. Prefer the old PC.",
    parent="You confirm this machine is not the only copy of family files. You approve any purchase. No payment card for a server today. " + PILOT,
    wrong="Picking the family laptop that holds the only photos. Fix: choose another machine or stop. Undo: you have not installed anything yet.",
    quiz_q="Which machine do you look at first?",
    quiz_a="An old computer the family already has, if it can stay at home and it is not the only copy of the files.",
    learn="The side quest shows how to read the numbers. This lesson repeats them so a Pi path still learns the words.",
    links=[("/side-quests/", "Side quests"), ("/appendix/raspberry-pi/", "Raspberry Pi"), ("/lessons/a3-02-wake-helper/", "Next: Wake the Helper")],
    lead="You choose a helper. You do not turn a filter on yet.",
    steps="""
1. A {% include term.html t="host" %} is a computer that will run a service for the house. In this arc it is the helper.
2. A {% include term.html t="Raspberry Pi" %} is a small computer. Use one the family already owns. Buying one costs money a parent approves.
3. {% include cheapest-first.html %}
4. {% include hardware-fit.html software="the home helper for Pi-hole later" ram="512 MB is the planning figure for Pi-hole. VERIFY the project page." disk="2 GB free, 4 GB recommended. VERIFY." cpu="64-bit is the safe choice for later lessons." %}
5. {% include term.html t="RAM" %} is workspace. The {% include term.html t="CPU" %} is the thinking chip. {% include term.html t="disk space" %} is room for files. {% include term.html t="64-bit" %} is the kind of chip this course wants. {% include term.html t="32-bit" %} is the older kind that cannot run the heavy watch later. The side quest measures them with your hands. Write the numbers on paper.
6. Checkpoint: the paper names the machine, or it says we stop because this box holds the only photos.
""",
))

add(dict(
    slug="a3-02-wake-helper",
    title="Wake the Helper",
    description="Reach a login screen on the helper. Old PCs use the Ventoy side quest. A Pi uses the official Imager.",
    summary="Boot the helper to a login screen and stop before Pi-hole.",
    arc=3, number=2, part="1 of 2", rank="Officer", cost="0 EUR", points=15, order=302,
    mission="Reach a login screen on the helper and stop. No Pi-hole yet. Old PCs without Linux do the Ventoy side quest first.",
    goal="By the end, the helper shows a login screen.",
    analogy="Booting is the moment the computer wakes and looks for its operating system, like a shop opening the shutters.",
    before="Choose Your Shield is done. Old PC: finish Boot the Old Computer first. Pi: a parent uses Raspberry Pi Imager from the official site. VERIFY the Imager steps. A disk image is the file that holds the system.",
    parent="You download from the official project site. You check the drive name before any write. The child does not click the last button. " + PILOT,
    wrong="Writing the image onto the family's main disk. Fix: stop if the drive size looks like the big computer disk. Undo: a wrong write can erase files. That is why the backup exists and why a parent reads the size aloud.",
    quiz_q="What is a successful end for this part?",
    quiz_a="A login screen. Pi-hole is not installed yet.",
    learn="Linux and boot are practiced in the side quest and repeated here for the Pi path.",
    links=[("/side-quests/", "Ventoy side quest"), ("/appendix/raspberry-pi-imager/", "Raspberry Pi Imager"), ("/lessons/a3-03-parent-keys/", "Next: A Parent Holds the Keys")],
    lead="The helper needs to wake up. The filter comes after a parent has the keys.",
    steps="""
1. {% include term.html t="Linux" %} is the operating system this course uses on the old computer and on the Pi.
2. A {% include term.html t="boot" %} is the start-up. A {% include term.html t="disk image" %} is a file that holds a whole system, ready to copy onto a card or a disk.
3. {% include term.html t="Raspberry Pi Imager" %} is the official program a parent uses for a Pi. A parent gets it from the Raspberry Pi site. This lesson does not add flags.
4. Old PC: if Linux already boots from the side quest, you are done with this part. If not, stop and do that side quest.
5. Pi: a parent writes Raspberry Pi OS to a card with Imager, puts the card in the Pi, and powers it on.
6. Checkpoint: you can see a login screen or a first-boot prompt. You do not create accounts until the next lesson.
""",
))

add(dict(
    slug="a3-03-parent-keys",
    title="A Parent Holds the Keys",
    description="Create a parent admin and a separate account for you. Install updates. You cannot remove the parent.",
    summary="Make a parent the admin and give yourself a lesser login.",
    arc=3, number=3, part="2 of 2", rank="Officer", cost="0 EUR", points=15, order=303,
    mission="Create a parent admin and a kid account that is not the only admin. Install updates. Both people can log in.",
    goal="By the end, a parent is an administrator, you have a user account, and updates are installed.",
    analogy="An administrator holds the building keys. A user can work in one room. The building still opens if the user loses their key.",
    before="Wake the Helper reached a login screen. The envelope is nearby for the new admin secret.",
    parent="You choose the admin password and write it into the envelope. The child gets a separate account. " + PILOT,
    wrong="One shared login named family with a password on a sticky note. Fix: a parent adds their own admin account before deleting anything. Undo: if you are locked out, use the password just written in the envelope.",
    quiz_q="Who is the administrator?",
    quiz_a="A parent. You may have a user account. You are not the only admin.",
    learn="Next, the helper keeps one house number.",
    links=[("/appendix/administrator/", "Administrator"), ("/appendix/user/", "User"), ("/lessons/a3-04-same-number/", "Next: The Same House Number")],
    lead="The helper is awake. A parent holds the keys before any filter is installed.",
    steps="""
1. An {% include term.html t="administrator" %} can change the computer's important settings.
2. A {% include term.html t="user" %} is an account for daily work. Yours does not have to be an administrator.
3. A parent creates the admin account during first boot, or adds one, using the system's own screens. The password goes in the vault and the envelope.
4. A parent creates a user account for you. Log in once as you, then log out. A parent logs in as admin and installs updates from the system's updater.
5. Checkpoint: both logins work, and your account is not the only one that can change the system.
""",
))

add(dict(
    slug="a3-04-same-number",
    title="The Same House Number",
    description="Give the helper a DHCP reservation so its private address stays put.",
    summary="Reserve one private address for the helper, or stop if the router cannot.",
    arc=3, number=4, part="1 of 1", rank="Officer", cost="0 EUR", points=15, order=304,
    mission="Make a DHCP reservation so the helper keeps one private address. Reboot once and read the same address. If the router cannot reserve, stop while DHCP still works.",
    goal="By the end, the helper keeps the same private address after a reboot, or you have a note that the router cannot reserve one.",
    analogy="A DHCP reservation is a note on the doorman's desk: this guest always gets the same room.",
    before="The Doorman's List and A Parent Holds the Keys are done. A parent can log in to the router. The envelope has the router secret.",
    parent="You change the reservation. You write the address on paper, not on the blog. " + PILOT,
    wrong="Typing a random static address that collides with the router. Fix: set the helper back to automatic. Undo: the reservation page can be deleted so DHCP works as before.",
    quiz_q="What is a static address in this lesson?",
    quiz_a="A house number that stays put. You get it with a reservation when the router allows it.",
    learn="Git comes before Pi-hole so secrets have a place to stay out of.",
    links=[("/appendix/dhcp-reservation/", "DHCP reservation"), ("/appendix/static-address/", "Static address"), ("/lessons/a3-05-private-notebook/", "Next: A Private Notebook")],
    lead="The filter will be easier to find if the helper does not change house numbers every Tuesday.",
    steps="""
1. A {% include term.html t="static address" %} stays put. A {% include term.html t="DHCP reservation" %} is how this course asks the router to keep handing the helper the same number.
2. A parent opens the router's DHCP or LAN page. VERIFY the menu. Find the helper in the client list.
3. Reserve its current private address. Write that address on paper.
4. Restart the helper. Read the address again. It should match the paper.
5. If the router has no reservation page, write we will keep using DHCP and stop. Do not invent an address.
6. Checkpoint: either the number survived a reboot, or the note says the router cannot reserve, and the helper is still online.
""",
))

add(dict(
    slug="a3-05-private-notebook",
    title="A Private Notebook",
    description="A parent creates a private Git repository and you push a README with no secrets.",
    summary="Put one harmless README in a private repository a parent owns.",
    arc=3, number=5, part="1 of 2", rank="Officer", cost="0 EUR", points=15, order=305,
    mission="A parent creates a private repository and you push one README that contains no names, no addresses, and no keys. The parent owns the GitHub account.",
    goal="By the end, a private repository holds one README and nothing secret.",
    analogy="Git is a notebook that remembers every saved version. A commit is one saved page. GitHub is a shelf for that notebook. The shelf today is private.",
    before="A Parent Holds the Keys is done. A parent creates the GitHub account if needed. You do not use your real name on a public profile. No payment card.",
    parent="You own the GitHub account. You set the repository to private. You check the README before it is saved. " + PILOT,
    wrong="A public repository with the home address in the first file. Fix: delete the file and make the repository private before anything else is added. Undo: GitHub's own settings page has the visibility switch. VERIFY it is private.",
    quiz_q="Who owns the GitHub account?",
    quiz_a="A parent. The repository is private. The README has no secrets.",
    learn="Part 2 proves a secret file does not travel.",
    links=[("/appendix/git/", "Git"), ("/appendix/repository/", "Repository"), ("/lessons/a3-06-secrets-stay-out/", "Next: Secrets Stay Out")],
    lead="You practice the notebook with a boring page, before the helper has any secrets to leak.",
    steps="""
1. {% include term.html t="Git" %} remembers versions of files. A {% include term.html t="repository" %} is the project folder it remembers.
2. A {% include term.html t="commit" %} is one saved snapshot with a short note. {% include term.html t="GitHub" %} is the website a parent uses to hold the repository.
3. A parent creates a private repository on GitHub's own site. The visibility control must say private. VERIFY the label.
4. On the helper, a parent installs Git from the system packages or from Git's official site. This lesson does not paste a one-line installer from a stranger.
5. Add a README that says CFSO helper notes. No names, no addresses, no keys. A parent commits it and pushes it with their account.
6. Checkpoint: the private repository shows the README, and a search of that file finds no password.
""",
))

add(dict(
    slug="a3-06-secrets-stay-out",
    title="Secrets Stay Out",
    description="Add an ignore rule, clone the repo, and show that a test secret did not travel.",
    summary="Prove a test secret stays off the private repository.",
    arc=3, number=6, part="2 of 2", rank="Officer", cost="0 EUR", points=15, order=306,
    mission="Add an ignore rule, clone the repo into a second folder, and show that a test secret file did not travel. Delete the test secret.",
    goal="By the end, a test secret stayed off GitHub and the clone only has the safe README.",
    analogy="An ignore file is a do-not-pack list on a suitcase. The secret sock never goes in the bag.",
    before="A Private Notebook is done. You will use a fake secret such as the words practice secret, not a real password.",
    parent="You delete the test file when the proof is done. You look at the website to confirm it never arrived. " + PILOT,
    wrong="Testing with a real recovery code. Fix: do not. If you did, a parent regenerates that code on the official security page and updates the envelope. Undo: remove the file from Git history only with a parent's help on GitHub's own docs, and treat the code as burned.",
    quiz_q="What is a secret in this course?",
    quiz_a="A password, a private key, a recovery code, or a real house number. It does not go in Git.",
    learn="Pi-hole can be installed now that the suitcase has a do-not-pack list.",
    links=[("/appendix/secret/", "Secret"), ("/appendix/ignore-file/", "Ignore file"), ("/lessons/a3-07-pi-hole/", "Next: Pi-hole Moves In")],
    lead="You pack a fake secret on purpose, and you check that it missed the truck.",
    steps="""
1. A {% include term.html t="private repository" %} is one only the parent's account can see. Private is not a reason to store real keys. A leak later would still carry them.
2. A {% include term.html t="secret" %} is a password, a private key, a recovery code, or a real network address.
3. An {% include term.html t="ignore file" %} lists names Git must not save. A parent adds a line for a file named practice-secret.txt, using Git's own documentation for ignore files.
4. Create that file with the words practice secret. Commit and push. The website should not show the file.
5. A {% include term.html t="clone" %} is a second copy of the repository. A parent clones it to another folder. The secret file is absent there too.
6. Delete the practice file. Checkpoint: the clone has the README only.
""",
))

add(dict(
    slug="a3-07-pi-hole",
    title="Pi-hole Moves In",
    description="Install Pi-hole and open its admin page from another device. Leave the house DNS alone.",
    summary="Install Pi-hole on the helper and open the admin page on the home street.",
    arc=3, number=7, part="1 of 3", rank="Officer", cost="0 EUR", points=15, order=307,
    mission="Install Pi-hole and open its admin page from another device on the home street. The house DNS stays unchanged. The admin password goes in the vault.",
    goal="By the end, the Pi-hole admin page opens from another home device, and the rest of the house still uses the old DNS.",
    analogy="Pi-hole is a picky librarian for the phone book. It can refuse some names. Today you only open the library. You do not send the whole street there yet.",
    before="Secrets Stay Out and The Same House Number are done. The Phone Book lesson is done. VERIFY Pi-hole's current install page. Planning figures: 512 MB RAM, 2 GB free disk, 4 GB recommended. Re-check them on Pi-hole's site.",
    parent="You run the official installer from Pi-hole's own site. You store the admin password in the vault. You do not forward port 53. " + PILOT,
    wrong="Pointing the whole house at Pi-hole in this part. Fix: leave the router DNS as it was. Undo: you have not changed it, so the undo is to keep not changing it.",
    quiz_q="What is a blocklist?",
    quiz_a="A list of names Pi-hole can refuse to look up. You can add one later. The house is not depending on it yet.",
    learn="One phone tries the filter in the next part.",
    links=[("/appendix/pi-hole/", "Pi-hole"), ("/appendix/blocklist/", "Blocklist"), ("/lessons/a3-08-one-phone/", "Next: One Phone Tries the Filter")],
    lead="The library opens. The street still uses the old phone book.",
    steps="""
1. {% include term.html t="Pi-hole" %} is a DNS filter for a home network.
2. A {% include term.html t="blocklist" %} is a list of names it can refuse.
3. {% include hardware-fit.html software="Pi-hole" ram="512 MB planning figure. VERIFY Pi-hole's docs." disk="2 GB free, 4 GB recommended. VERIFY." cpu="one 64-bit CPU is enough for this filter." %}
4. A parent follows the install steps on Pi-hole's official site only. When the installer asks who should use it, keep the answer on the helper itself. Do not set the router DNS in this part.
5. Write the admin password into the vault. Open the admin page from another device on the home street. Use the private address on your paper.
6. Checkpoint: the admin page loads at home, and a phone that you did not reconfigure still loads a normal site.
""",
))

add(dict(
    slug="a3-08-one-phone",
    title="One Phone Tries the Filter",
    description="Point one test device at the helper for DNS and find that lookup in the log.",
    summary="Send one device's DNS to Pi-hole and find the lookup.",
    arc=3, number=8, part="2 of 3", rank="Officer", cost="0 EUR", points=15, order=308,
    mission="Point one test device at the helper's DNS. Load one ordinary site and find that lookup in the Pi-hole log. Other devices still use the router.",
    goal="By the end, one test device uses Pi-hole and the rest of the house does not.",
    analogy="You asked one friend to use your new phone book. The rest of the street still uses the old one.",
    before="Pi-hole Moves In is done. Pick a test device that is not someone's only way to join school in the next hour.",
    parent="You change DNS on one device only. Everyone at home knows you may look at that device's lookups. " + PILOT,
    wrong="Changing the router DNS early. Fix: set the router back to the previous DNS if you already saved it. Undo: the old DNS should be written down before any router change. This part does not do that change. The next parts do, with the envelope.",
    quiz_q="What is a DNS server?",
    quiz_a="A computer that answers name lookups. The helper is one for a single test device today.",
    learn="Unbound is the quiet answering helper in part 3.",
    links=[("/appendix/dns-server/", "DNS server"), ("/lessons/a3-09-unbound/", "Next: Unbound Answers Quietly"), ("/parents/", "Parent guide")],
    lead="One phone tries the new phone book. Everyone else keeps the old one.",
    steps="""
1. A {% include term.html t="DNS server" %} is a computer that answers lookups.
2. On one test device, a parent sets the DNS address to the helper's private address from your paper. VERIFY the menu. Leave every other device alone.
3. Load one ordinary public site on that device.
4. A parent opens the Pi-hole query log and you find that lookup. Do not screenshot the log into a chat. It can show names of sites.
5. Checkpoint: the test device loads a page, the log shows the lookup, and another device still works without Pi-hole.
""",
))

add(dict(
    slug="a3-09-unbound",
    title="Unbound Answers Quietly",
    description="Pi-hole asks Unbound on the helper. Port 53 stays closed to the internet.",
    summary="Let Unbound answer for Pi-hole, still for the test device only.",
    arc=3, number=9, part="3 of 3", rank="Officer", cost="0 EUR", points=15, order=309,
    mission="Pi-hole asks Unbound on the helper. The test device still loads a page. Port 53 is not forwarded.",
    goal="By the end, the test device still loads a page and Pi-hole is using Unbound on the helper.",
    analogy="Unbound is your own clerk in the back room. Pi-hole asks the clerk instead of shouting the question down the street.",
    before="One Phone Tries the Filter is done. VERIFY the current Pi-hole guide for Unbound. Do not copy an old config from memory.",
    parent="You follow Pi-hole's official Unbound guide. You check the router has no forward for port 53. " + PILOT,
    wrong="Opening port 53 to the internet so a friend can use your filter. Fix: delete that forward. Undo: the router's forward list is the place a parent removes it. An open phone book on the internet is not a favour.",
    quiz_q="Who is allowed to ask your resolver?",
    quiz_a="Your house, and later a tunnel you built. Not the whole internet.",
    learn="The whole house is optional and has a way back.",
    links=[("/appendix/unbound/", "Unbound"), ("/appendix/resolver/", "Resolver"), ("/lessons/a3-10-way-back/", "Next: The Whole House, With a Way Back")],
    lead="The clerk works in the back room. The front door to the street stays shut.",
    steps="""
1. {% include term.html t="Unbound" %} is a resolver you run yourself.
2. A {% include term.html t="resolver" %} looks up names for you.
3. A parent follows the current Pi-hole documentation for Unbound on the helper. When it asks where to listen, keep it on the helper, not on the public internet.
4. The test device loads one page again. If it fails, a parent sets that device's DNS back to automatic. That undo is the win for today if Unbound is not ready.
5. A parent looks at the router's forward list and confirms port 53 is not forwarded. Do not add a forward.
6. Checkpoint: either the test device works through the new setup, or it is back on automatic DNS and the house is online.
""",
))

add(dict(
    slug="a3-10-way-back",
    title="The Whole House, With a Way Back",
    description="Point the house at Pi-hole only after the old DNS is written in the envelope, and test the undo.",
    summary="Switch house DNS with a written undo, or keep the one-device setup.",
    arc=3, number=10, part="1 of 1", rank="Officer", cost="0 EUR", points=15, order=310,
    mission="Write the current DNS in the envelope, switch the router to the helper, load a page, then switch one device back to prove the undo. If a parent says no, leave the one-device setup running.",
    goal="By the end, the house uses Pi-hole and you have tested a way back, or the one-device setup remains on purpose.",
    analogy="A rollback is a marked trail back to camp. You test the trail before you depend on the new camp.",
    before="Unbound Answers Quietly is done. The envelope is on the table. A parent may say no. No is a finished lesson.",
    parent="You write the old DNS in the envelope before the click. You decide yes or no for the whole house. " + PILOT,
    wrong="Saving the new DNS and closing the router page before anyone loads a test page. Fix: if pages fail, put the old DNS back from the envelope. Undo: that old line is the undo. If it was not written, a parent uses the ISP default from the ISP's own page.",
    quiz_q="What is a rollback?",
    quiz_a="The written way back, tested once. Here it is the old DNS line in the envelope.",
    learn="A tunnel is next. It starts inside the house.",
    links=[("/appendix/rollback/", "Rollback"), ("/lessons/a3-11-tunnel-home/", "Next: A Tunnel in the House"), ("/parents/", "Parent guide")],
    lead="The whole street can use your phone book, and you keep the old book on paper.",
    steps="""
1. A {% include term.html t="rollback" %} is a tested way to undo a change.
2. A parent writes the router's current DNS in the envelope. If the page says automatic or ISP, write those words.
3. If a parent says the one-device setup is enough, stop. That setup stays. Checkpoint reached.
4. If a parent says yes, set the router DNS to the helper's private address. VERIFY the menu. Load one page from a device you did not hand-set.
5. Prove the undo: set one device back to the old DNS from the envelope, load a page, then you may point it at the helper again.
6. Checkpoint: either the house loads a page through Pi-hole and the old DNS is in the envelope, or you stopped at one device on purpose.
""",
))

add(dict(
    slug="a3-11-tunnel-home",
    title="A Tunnel in the House",
    description="Bring up WireGuard and connect a phone while it is still on home Wi-Fi. Do not port-forward yet.",
    summary="Connect a phone to WireGuard on the home Wi-Fi. No port forward yet.",
    arc=3, number=11, part="1 of 2", rank="Officer", cost="0 EUR", points=15, order=311,
    mission="Bring up WireGuard and connect the phone on home Wi-Fi. No port forward. The private key goes in the vault and the envelope, never in Git.",
    goal="By the end, a phone on home Wi-Fi connects through WireGuard.",
    analogy="A VPN tunnel is a private corridor between two post offices. WireGuard builds that corridor. A peer is one end, such as the helper or the phone.",
    before="The guest-list lesson and Secrets Stay Out are done. VERIFY the current WireGuard install for your system and the official phone app. A parent installs apps from the official store.",
    parent="You generate the keys and store the private key. You do not commit it. You do not forward a port in this part. " + PILOT,
    wrong="Pasting a private key into the repository to back it up. Fix: remove it using GitHub's own help if it was pushed, and treat that key as burned. Undo: a parent makes a new key pair and deletes the old peer.",
    quiz_q="Which half of the key may sit in the private repository later?",
    quiz_a="The public key. The private key stays in the vault and the envelope.",
    learn="Knocking from outside is the next part, and CGNAT may stop you. That stop is allowed.",
    links=[("/appendix/wireguard/", "WireGuard"), ("/appendix/private-key/", "Private key"), ("/lessons/a3-12-knock-outside/", "Next: Knock From Outside")],
    lead="You build the corridor while everyone is still inside the house.",
    steps="""
1. {% include term.html t="WireGuard" %} is the VPN this course builds. A {% include term.html t="VPN" %} is a private path across a network. A {% include term.html t="tunnel" %} is that wrapped path.
2. A {% include term.html t="peer" %} is one end. A {% include term.html t="private key" %} must stay in the vault and the envelope. A {% include term.html t="public key" %} may be shared.
3. A parent installs WireGuard on the helper from the system packages or the project's official instructions. VERIFY the package name. No stranger's one-line script.
4. A parent creates a server peer and a phone peer. The phone app comes from the official store. Scan or transfer the phone setup without posting it.
5. Connect the phone while it is on home Wi-Fi. Load one page.
6. Checkpoint: the phone shows the tunnel is up, and the router has no new port forward.
""",
))

add(dict(
    slug="a3-12-knock-outside",
    title="Knock From Outside",
    description="Forward only the WireGuard port and try a connection from mobile data. CGNAT is a successful stop.",
    summary="Try WireGuard from mobile data, or write CGNAT and keep the home tunnel.",
    arc=3, number=12, part="2 of 2", rank="Officer", cost="0 EUR", points=15, order=312,
    mission="Forward only the WireGuard port and connect from mobile data. If CGNAT blocks it, write CGNAT and leave the home tunnel working. Do not forward port 53.",
    goal="By the end, the phone connects from mobile data, or the paper says CGNAT and the home tunnel still works.",
    analogy="CGNAT is one shared front door for many houses at the ISP. A visitor on the internet cannot knock straight on your house. Port forward is a rule that lets one knock through, when the front door is actually yours.",
    before="A Tunnel in the House works on Wi-Fi. A parent can use mobile data on the phone. VERIFY how your ISP describes CGNAT without writing your public address on the blog.",
    parent="You add one forward for WireGuard only. You refuse a forward for DNS. " + PILOT,
    wrong="Forwarding port 53 because the tunnel was confusing. Fix: delete that forward immediately. Undo: the forward list is the undo. DNS stays inside the house.",
    quiz_q="What do you do if the outside connection fails and a parent says the ISP uses CGNAT?",
    quiz_a="Write CGNAT on the sketch. Keep the tunnel working at home. The cloud arc is the later door.",
    learn="Saving the shape, not the secrets, finishes the arc.",
    links=[("/appendix/port-forward/", "Port forward"), ("/appendix/cgnat/", "CGNAT"), ("/lessons/a3-13-save-shape/", "Next: Save the Shape, Not the Secrets")],
    lead="You try one knock from outside. A shared front door is an answer, not a failure.",
    steps="""
1. A {% include term.html t="port forward" %} lets an outside knock reach one device inside. This lesson forwards the WireGuard door only.
2. {% include term.html t="CGNAT" %} means the ISP's shared front door. A parent reads the ISP's own explanation.
3. A parent adds one forward to the helper for the WireGuard port from the official WireGuard docs. VERIFY the port number there. Do not add 53.
4. Turn the phone's Wi-Fi off so it uses mobile data. Try the tunnel. Load one page if it connects.
5. If it does not connect, a parent checks for CGNAT. Write CGNAT on the sketch and turn Wi-Fi back on. The home tunnel should still work.
6. Checkpoint: either mobile data connects, or the paper says CGNAT and a page still loads at home. Port 53 is not forwarded.
""",
))

add(dict(
    slug="a3-13-save-shape",
    title="Save the Shape, Not the Secrets",
    description="Commit a sanitized config with placeholders and show that the private key is not in the repository.",
    summary="Save a placeholder config in the private repo and prove the private key is absent.",
    arc=3, number=13, part="1 of 1", rank="Officer", cost="0 EUR", points=15, order=313,
    mission="Commit a sanitized config with placeholders instead of keys and the real prefix. Pull it back. Show a parent that a search does not find the private key.",
    goal="By the end, the private repository has the shape of the setup and does not contain the private key.",
    analogy="A template is a form with blank lines. A script is a short checklist a parent can follow later. The blanks stay blank in Git.",
    before="Secrets Stay Out, Unbound, and Knock From Outside are done. The real keys are already in the vault and the envelope.",
    parent="You search the repository for the private key before you call this done. You do not upload a screenshot of the WireGuard app. " + PILOT,
    wrong="Committing the real WireGuard config because it was faster. Fix: delete it, treat the key as burned, make a new key pair, and commit only the template. Undo: the envelope holds the new private key.",
    quiz_q="What goes into Git at the end of this arc?",
    quiz_a="A template with placeholders. Not the private key, not recovery codes, not the real home prefix.",
    learn="This is the Chief milestone in the course plan when the main-path points are all earned. The certificate is a learning certificate from the CFSO blog, not an official qualification.",
    links=[("/appendix/template/", "Template"), ("/appendix/script/", "Script"), ("/lessons/a4-01-tiny-room/", "Next arc: A Tiny Room Far Away")],
    lead="You save the shape of the fort. You leave the keys in the envelope.",
    steps="""
1. A {% include term.html t="template" %} is a config file with placeholders where secrets would be.
2. A {% include term.html t="script" %} here means a short checklist a parent can repeat. It can be a file of steps with blanks. It is not a place to paste live keys.
3. A parent copies the Pi-hole and WireGuard ideas into a file that uses words like PRIVATE-KEY-HERE and HOME-PREFIX-HERE. Follow Git's own steps to commit and push to the private repository.
4. Clone the repository again, or pull it. Open the file. Search for a real key. You should not find one.
5. Checkpoint: a parent agrees the search is clean. The Chief certificate can be printed from this blog when your points reach this lesson. The sentence on it says it is a learning certificate, not an official qualification.
""",
))
