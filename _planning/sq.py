# Side quests. arc 0 so they stay off the six-arc roadmap.

add(dict(
    slug="sq-a-hardware-fit",
    title="Does This Computer Fit?",
    description="Read RAM, free disk, and 32-bit or 64-bit on an old computer. Keep the numbers on paper.",
    summary="Write three hardware numbers on paper and do not post them.",
    arc=0, number=1, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=901,
    side_quest=True,
    mission="Write RAM, free disk space, and 32-bit or 64-bit on paper. Do not post the numbers.",
    goal="By the end, a paper note says whether this old computer is 64-bit and how much RAM and disk it has.",
    analogy="You measure a doorway before you carry a table through it. The numbers are the width of the door.",
    before="Your CFSO Passport is enough to start. A parent opens the computer's About or system page. This check also works for reading a Pi's printed spec.",
    parent="You read the About page. You stop any purchase. " + PILOT,
    wrong="Posting a screenshot of the About page on the blog. It can show a user name. Fix: do not upload it. Undo: delete it if it was posted somewhere else.",
    quiz_q="What does 32-bit mean for the heavy watch later?",
    quiz_a="It is an older CPU style that this course will not use for Wazuh. 64-bit is the kind the later gate asks for.",
    learn="The Ventoy quest is next if this computer will become the helper.",
    links=[("/appendix/ram/", "RAM"), ("/appendix/64-bit/", "64-bit"), ("/lessons/sq-b1-usb-menu/", "Next: The USB Menu")],
    lead="You read three numbers. The computer does not get erased.",
    steps="""
1. {% include term.html t="RAM" %} is short-term workspace. The {% include term.html t="CPU" %} is the chip that does the thinking. {% include term.html t="disk space" %} is room for files.
2. {% include term.html t="32-bit" %} is an older way for a CPU to count. {% include term.html t="64-bit" %} is the kind this course wants for Linux and for the heavy watch.
3. A parent opens Settings, About, or the system information page. VERIFY the name on this computer.
4. Write the three facts on paper: memory, free disk, 32-bit or 64-bit. If the page does not say 32 or 64, write the processor name and let a parent look up that chip on the maker's site later.
5. Checkpoint: the paper is written, the blog has no numbers, and no disk was erased.
""",
))

add(dict(
    slug="sq-b1-usb-menu",
    title="The USB Menu",
    description="A parent builds a Ventoy stick and copies one Linux disk image. You read the device name aloud.",
    summary="Make a Ventoy USB menu without touching the family's main disk.",
    arc=0, number=2, part="1 of 2", rank="Officer", cost="0 EUR", points=15, order=902,
    side_quest=True,
    mission="A parent builds a Ventoy stick and copies one Linux disk image. You read the device name and size aloud before the erase. Stop before reboot if this is the only family PC.",
    goal="By the end, a USB stick holds a Ventoy menu and one Linux image, or you stopped before erasing the wrong disk.",
    analogy="Ventoy turns a USB stick into a menu of installer discs. A disk image is one disc stored as a file.",
    before="Does This Computer Fit and Three Copies are done. A USB stick you may erase, 8 GB or larger. A new stick costs money. VERIFY the price. Unplug extra disks.",
    parent="You download Ventoy and the Linux image from each project's own site. You read the device name and size. The child does not click the last button. " + PILOT,
    wrong="Selecting the family's main disk in Ventoy's device list. Fix: stop if the size is the big disk. Undo: a wrong choice can erase files. Restore from the Arc 1 spare if that happens, and do not continue the install.",
    quiz_q="What do you read aloud before the erase?",
    quiz_a="The device name and the size. They must match the USB stick, not the computer's main disk.",
    learn="Booting that stick is part 2.",
    links=[("/appendix/ventoy/", "Ventoy"), ("/appendix/disk-image/", "Disk image"), ("/lessons/sq-b2-boot-old/", "Next: Boot the Old Computer")],
    lead="The stick becomes a menu. The family's main disk stays out of the menu.",
    steps="""
1. {% include term.html t="Ventoy" %} is the tool that builds the menu. A {% include term.html t="disk image" %} is the Linux file a parent copies onto the stick after Ventoy prepares it.
2. A parent finds Ventoy's official site and one Linux project's own download page. No random mirror.
3. Close other programs. In Ventoy's device list, match the name and size to the USB stick. Say them aloud.
4. A parent prepares that stick. This erases the stick. Then a parent copies the Linux image onto it like any other file, the way Ventoy's own page describes. VERIFY that page.
5. If this computer is the only family PC, do not reboot yet. Checkpoint: the stick is prepared, or you stopped because the device list was unclear.
""",
))

add(dict(
    slug="sq-b2-boot-old",
    title="Boot the Old Computer",
    description="Boot the USB on the old computer, or stop at a Secure Boot message with the original system still starting.",
    summary="Reach a Linux login on the old computer, or stop safely at Secure Boot.",
    arc=0, number=3, part="2 of 2", rank="Officer", cost="0 EUR", points=15, order=903,
    side_quest=True,
    mission="Boot the USB from the boot menu and reach a Linux login on the old computer, or stop at a Secure Boot message with the original system still booting.",
    goal="By the end, the old computer shows a Linux login, or the original system still boots after a Secure Boot stop.",
    analogy="Boot is the computer waking up. Secure Boot is a bouncer that only lets signed systems start. The bouncer may refuse the USB. The old system should still wake.",
    before="The USB Menu is done. Use the old computer, not the disk that holds the only family photos. A parent drives every install click.",
    parent="You open the boot menu. You refuse any install onto a disk you cannot name. Leaving the try-out without installing is a fine ending. " + PILOT,
    wrong="Installing onto the photo disk. Fix: stop at the disk picker if the names are unclear. Undo: if the wrong disk was erased, use the Arc 1 spare. Do not keep clicking.",
    quiz_q="What if Secure Boot stops the USB?",
    quiz_a="Stop. A parent can read the firmware setting later. The original system should still boot. That stop is allowed.",
    learn="Linux on this old computer is the old-PC path into Arc 3.",
    links=[("/appendix/secure-boot/", "Secure Boot"), ("/appendix/linux/", "Linux"), ("/lessons/a3-02-wake-helper/", "Wake the Helper")],
    lead="You wake the old computer from the stick. A refusal from Secure Boot is an answer.",
    steps="""
1. A {% include term.html t="boot" %} is the start. {% include term.html t="Linux" %} is the system on the image. {% include term.html t="Secure Boot" %} can block an unsigned USB.
2. A parent restarts and opens the boot menu. The key differs by maker. VERIFY the maker's page. Choose the USB stick, not the main disk.
3. If Linux offers a try-out, you may look at the desktop. If it offers to install, a parent stops unless this is the spare computer and the disk name is obvious.
4. If Secure Boot refuses the stick, stop. Restart without the stick and confirm the original system still boots. Write Secure Boot stopped us on the hardware paper.
5. Checkpoint: a Linux login or desktop on the spare computer, or the original system still boots after a written stop.
""",
))

add(dict(
    slug="sq-c1-public-notebook",
    title="A Public Notebook",
    description="Make one harmless commit. This quest teaches Git again so it can stand alone.",
    summary="Put one README in a repository a parent owns, with no secrets.",
    arc=0, number=4, part="1 of 3", rank="Officer", cost="0 EUR", points=15, order=904,
    side_quest=True,
    mission="Make one commit to a repository a parent owns. If the repo is public, the commit is a README with no secrets.",
    goal="By the end, one repository shows a README and nothing secret.",
    analogy="Git remembers versions. A commit is a saved page. GitHub is the shelf. A public shelf is a park bench: do not leave keys on it.",
    before="No earlier Git lesson is required. If you already did Secrets Stay Out, this part is a short repeat. A parent owns the account.",
    parent="You create the account and choose private or public on purpose. Public is only for a site with no secrets. " + PILOT,
    wrong="A public repo that contains a real address or a key. Fix: delete the file, and if a key was pushed, treat it as burned. Undo: make a new key and keep it in the envelope.",
    quiz_q="What may the README contain?",
    quiz_a="A title such as CFSO notes. Not a password, not a private key, not a home address.",
    learn="Jekyll on the desk is part 2. The site is still private to this computer.",
    links=[("/appendix/git/", "Git"), ("/appendix/commit/", "Commit"), ("/lessons/sq-c2-blog-desk/", "Next: The Blog on the Desk")],
    lead="You save one harmless page. The page is allowed to be boring.",
    steps="""
1. {% include term.html t="Git" %} remembers file versions. A {% include term.html t="repository" %} is the folder. A {% include term.html t="commit" %} is one saved snapshot. {% include term.html t="GitHub" %} is the website shelf.
2. A {% include term.html t="secret" %} does not belong here. An {% include term.html t="ignore file" %} can list names you refuse to save. Add one if you already know a filename you must keep out.
3. A parent creates a repository and a README that says this is a CFSO practice page. Follow GitHub's own docs to commit it. VERIFY the current clicks.
4. Open the file on the website and read it. Search for the word key. You want zero real keys.
5. Checkpoint: the README is visible to the parent account, and it is boring on purpose.
""",
))

add(dict(
    slug="sq-c2-blog-desk",
    title="The Blog on the Desk",
    description="Serve this kind of site on the family computer and load the home page locally.",
    summary="See a Jekyll page in a browser on this computer. Nothing is public yet.",
    arc=0, number=5, part="2 of 3", rank="Officer", cost="0 EUR", points=15, order=905,
    side_quest=True,
    mission="Serve the site on this computer and load the home page in a browser. Nothing is public yet.",
    goal="By the end, a browser on this computer shows the local home page.",
    analogy="Jekyll turns Markdown files into pages, like a printing press on the desk. Markdown is the simple writing format. The press is not the shop window yet.",
    before="A Public Notebook is done. VERIFY the current Jekyll install docs. A Pi may be tight. If the install complains about memory, stop and use the family computer. No VPS is required.",
    parent="You install from the official Jekyll docs. You do not open a port on the router. " + PILOT,
    wrong="Following a third-party install script that asks for a card. Fix: close it and use Jekyll's own documentation. Undo: uninstall only if a parent is sure the script changed the machine, using that script's own removal notes if they exist. Prefer not to have run it.",
    quiz_q="Who can see the page at the end of this part?",
    quiz_a="A browser on this computer. Not the public internet.",
    learn="GitHub Pages is the shop window, in the last part.",
    links=[("/appendix/jekyll/", "Jekyll"), ("/appendix/markdown/", "Markdown"), ("/lessons/sq-c3-blog-lights/", "Next: The Blog Lights Up")],
    lead="The press runs on the desk. The shop is still closed.",
    steps="""
1. {% include term.html t="Jekyll" %} builds the site. {% include term.html t="Markdown" %} is the writing format of the lesson files.
2. A parent follows Jekyll's official installation page for this system. VERIFY. This lesson does not add a second command list.
3. A parent starts the local server the way those docs describe. Open the local page they name. You should see a home page.
4. Do not forward a port. Do not put a password in a lesson file.
5. Checkpoint: the browser on this computer shows the page, and a phone on mobile data cannot see it.
""",
))

add(dict(
    slug="sq-c3-blog-lights",
    title="The Blog Lights Up",
    description="A parent turns on GitHub Pages. You open the public URL and search the repo for secrets.",
    summary="Publish the practice site with GitHub Pages and search it for secrets.",
    arc=0, number=6, part="3 of 3", rank="Officer", cost="0 EUR", points=15, order=906,
    side_quest=True,
    mission="A parent turns on GitHub Pages and you open the public URL. Search the repo for the word key and for a documentation address before you celebrate.",
    goal="By the end, a public page loads and a search of the repository shows no secrets.",
    analogy="GitHub Pages is a free shop window for a static site. The window shows whatever you put in the repository. Boring and secret-free is the goal.",
    before="The Blog on the Desk is done. VERIFY GitHub's current Pages documentation. Pages hosting is not a VPS you rent. A paid VPS is not required.",
    parent="You turn Pages on. You confirm the repository has no secrets before it is public. " + PILOT,
    wrong="Publishing the private helper repository by mistake. Fix: turn Pages off and set that repository back to private. Undo: if a key was in a public commit, treat it as burned and make a new key.",
    quiz_q="What do you search for before you celebrate?",
    quiz_a="The word key, and any real address. A documentation example such as 192.0.2.1 in a lesson is a teaching address, not your house. A real home prefix should not be there.",
    learn="This quest is optional. The main course does not require a public blog.",
    links=[("/appendix/github-pages/", "GitHub Pages"), ("/parents/", "Parent guide"), ("/roadmap/", "Roadmap")],
    lead="The window opens. You look for keys on the windowsill before you wave anyone over.",
    steps="""
1. {% include term.html t="GitHub Pages" %} publishes a static site from a repository. A parent follows GitHub's own Pages guide. VERIFY the current clicks.
2. Use a repository that was meant to be public. Do not turn on Pages for the private helper notes.
3. Open the URL GitHub shows. You should see the page.
4. Search the repository for key and for your real home address. Remove anything real. Push the fix.
5. Checkpoint: the public page loads, the search is clean, and the helper's private repository is still private.
""",
))

# Hand-built side quests, not listed here so a fresh run cannot replace them:
#   sq-i-encryption-basics  -> _layouts/codes.html   (/side-quests/encryption-basics/)
#   sq-j-code-breaker       -> _layouts/breaker.html (/side-quests/encryption-basics/code-breaker/)
#   sq-h-fine-print         -> _layouts/detective.html
#   sq-k-port-game          -> _layouts/portgame.html  (/side-quests/port-game/)
#   sq-k-firewall-rulebook  -> _layouts/rulebook.html  (/side-quests/firewall-rulebook/)
