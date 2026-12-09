# Arc 2. Streets. Orders 201-209.
# The files in _lessons/a2-*.md are the lessons readers get.
# gen_lessons.py will not overwrite a file that already has an access field.

add(dict(
    slug="a2-01-post-office",
    title="The Post Office in the Hallway",
    description="Point at the modem and the router with a parent. Do not log in.",
    summary="Label the modem and the router on a sketch. Leave the password alone.",
    arc=2, number=1, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=201,
    mission="Label a sketch modem and router by pointing at the real boxes with a parent. Do not log in.",
    goal="By the end, your sketch shows which box talks to the internet company and which box is the house post office.",
    analogy="The router is the post office. The modem is the road from that post office to the internet company.",
    before="Arc 1 is finished, including the envelope and the sketch of where the box sits. You will look, not log in.",
    parent="You point at the leads. You do not read the router password aloud for fun. " + PILOT,
    wrong="Unplugging leads to see what happens. Fix: match each lead to the port it left. Undo: power the box and wait. The internet often needs a few minutes.",
    quiz_q="What is the router in the house story?",
    quiz_a="The post office. It moves traffic between your home and the internet company.",
    learn="House numbers are next.",
    links=[("/appendix/isp/", "ISP"), ("/appendix/modem/", "Modem"), ("/lessons/a2-02-house-numbers/", "Next: House Numbers")],
    lead="Two boxes sometimes hide in one plastic case. Today you learn their jobs.",
    steps="""
1. An {% include term.html t="ISP" %} is the internet service provider, the company that brings the internet to the house.
2. A {% include term.html t="modem" %} speaks to that company. A router, the post office from Arc 1, shares that connection with your phones and computers.
3. Sometimes one plastic box does both jobs. A parent helps you see the labels, or the one lead that comes from the wall.
4. Add the words modem and router to the room sketch. If you cannot tell them apart, write one box, two jobs, and stop. Guessing is not required.
5. Checkpoint: the sketch has a label, nobody logged in, and a phone still loads a page.
""",
))

add(dict(
    slug="a2-02-house-numbers",
    title="House Numbers",
    description="Find this device's private address in settings and write it on paper.",
    summary="Find a private IP address on one device and keep it on paper.",
    arc=2, number=2, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=202,
    mission="Find this device's private address in settings and write it on paper. Blog examples stay on documentation ranges.",
    goal="By the end, you can point at this device's private address and you know not to publish it.",
    analogy="An IP address is a house number. A private address is a number used on your street. A public address is a number on the wider internet.",
    before="The Post Office in the Hallway is done. A parent opens the device settings. Examples in this lesson use documentation addresses such as 192.0.2.1. That number is a teaching example, not your house.",
    parent="You read the settings page. You stop the child from posting the real number. " + PILOT,
    wrong="Typing the family's real address into this public blog or a chat. Fix: close the editor. The blog does not save a draft of your number if you never submitted a form. This site has no form for it. Undo: if you posted it somewhere else, a parent deletes that post.",
    quiz_q="Where does the real private address get written?",
    quiz_a="On paper at home. The lesson examples use documentation addresses only.",
    learn="Streets come next.",
    links=[("/appendix/ip-address/", "IP address"), ("/appendix/private-address/", "Private address"), ("/lessons/a2-03-your-street/", "Next: Your Street")],
    lead="Every device on the home street has a house number. Today you find one.",
    steps="""
1. An {% include term.html t="IP address" %} is the house number of a device on a network.
2. A {% include term.html t="private address" %} is used inside the house. A {% include term.html t="public address" %} is used on the wider internet. You will not look up the public one today.
3. A parent opens the device's network settings or status page. Find the line that shows an address. VERIFY the menu name on this device.
4. Write that private address on paper. The teaching example in this sentence is 192.0.2.10. If your paper matches a real device, keep the paper at home.
5. Checkpoint: the paper has a number, the blog does not, and you can say private means inside the house.
""",
))

add(dict(
    slug="a2-03-your-street",
    title="Your Street",
    description="Draw three devices as houses on one private subnet.",
    summary="Draw the home subnet as a street of houses.",
    arc=2, number=3, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=203,
    mission="Draw the home street: three devices as houses on one private subnet. Keep the real prefix on the paper.",
    goal="By the end, a drawing shows three devices sharing one private street.",
    analogy="A subnet is a street. The houses on that street can talk without going out to the highway.",
    before="House Numbers is done. Paper. You do not change any address.",
    parent="You glance at the drawing before it goes on the fridge. No real prefix on a photo that leaves the house. " + PILOT,
    wrong="Renumbering the street because the drawing looks nicer. Fix: throw away a plan that changes settings. Undo: you did not log in, so the street is unchanged.",
    quiz_q="What is a subnet in the story?",
    quiz_a="The street those house numbers belong to.",
    learn="Apartment doors are next.",
    links=[("/appendix/subnet/", "Subnet"), ("/lessons/a2-04-apartment-doors/", "Next: Apartment Doors"), ("/parents/", "Parent guide")],
    lead="Your phone, the computer, and the router live on one street.",
    steps="""
1. A {% include term.html t="subnet" %} is the street a group of house numbers belongs to.
2. Draw three boxes: phone, computer, router. Put them on one line. That line is the home street.
3. Copy the private address from the last lesson under the computer. You do not need the others yet.
4. Write private street on the line. The real prefix stays on this paper.
5. Checkpoint: a parent can point at the street and name two devices that share it.
""",
))

add(dict(
    slug="a2-04-apartment-doors",
    title="Apartment Doors",
    description="Learn ports as doors on a house number, including a web door and a DNS door.",
    summary="Point at two doors on one house number and name TCP and UDP.",
    arc=2, number=4, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=204,
    mission="Point at a picture of one house number with two doors and say which story uses TCP or UDP for the doors this lesson names.",
    goal="By the end, you can explain a port as a door and name two famous door numbers without opening them.",
    analogy="A port is an apartment door on a house number. Different programs listen behind different doors.",
    before="House Numbers is done. You will not scan any real computer. You will not knock on a stranger's door.",
    parent="You keep this as a paper lesson. No scanner apps. " + PILOT,
    wrong="Downloading a scanning toy to knock on every door in the house or on the internet. Fix: delete the installer. Undo: if you changed a firewall while playing, a parent sets it back to on.",
    quiz_q="What is port 443 in the story?",
    quiz_a="A door used for secure web pages. You do not need to open it by hand.",
    learn="The doorman hands out house numbers next.",
    links=[("/appendix/port/", "Port"), ("/appendix/tcp/", "TCP"), ("/lessons/a2-05-doorman/", "Next: The Doorman's List")],
    lead="One house number can have many doors. Programs pick a door and listen.",
    steps="""
1. A {% include term.html t="port" %} is an apartment door. A {% include term.html t="packet" %} is a small wrapped piece of traffic that knocks on a door.
2. {% include term.html t="TCP" %} is like a tracked parcel: the sender checks that it arrived. {% include term.html t="UDP" %} is more like a shout: fast, and it does not keep asking if you heard.
3. Remember four famous doors as facts, not as buttons: 80 is ordinary web, 443 is secure web, 53 is the phone book (DNS, next arc's tool, not today), 22 is a text login you will meet much later.
4. Draw one house with two doors labeled 443 and 53. Say which one is the web door.
5. Checkpoint: the drawing exists, and you did not install a tool.
""",
))

add(dict(
    slug="a2-05-doorman",
    title="The Doorman's List",
    description="See that the computer got its address by DHCP, and write that the number can change.",
    summary="Show a parent that DHCP handed this computer a house number.",
    arc=2, number=5, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=205,
    mission="Show a parent that the computer got its house number by DHCP. Write our number can change on the street sketch.",
    goal="By the end, you can say DHCP hands out house numbers and NAT helps replies find your house.",
    analogy="DHCP is the doorman who hands each device a house number for a while. NAT is the post office rewriting the return address so replies from the wider internet find your house.",
    before="Your Street and House Numbers are done. You will look at settings, not at the router login.",
    parent="You open the network details. You do not reserve an address today. That job is in Arc 3. " + PILOT,
    wrong="Setting a made-up static address because a video said to. Fix: set the device back to automatic. Undo: if the internet died, automatic plus a reconnect is the way back.",
    quiz_q="Why might your private address change next week?",
    quiz_a="DHCP lends numbers. When the loan ends, the doorman may hand you a different one.",
    learn="The guest list on the computer's own door is next.",
    links=[("/appendix/dhcp/", "DHCP"), ("/appendix/nat/", "NAT"), ("/lessons/a2-06-guest-list/", "Next: The Door With a Guest List")],
    lead="The number on your computer was handed out. It was not carved into the wall.",
    steps="""
1. {% include term.html t="DHCP" %} is the service that lends a private address to a device.
2. {% include term.html t="NAT" %} lets many devices share one public side. You do not configure it today. You only learn the word so the tunnel lessons make sense later.
3. A parent opens the same network page as House Numbers. Look for a word like DHCP or Automatic. VERIFY the label on this device.
4. Write our number can change on the street sketch.
5. Checkpoint: you showed a parent the automatic setting, and you did not type a new address.
""",
))

add(dict(
    slug="a2-06-guest-list",
    title="The Door With a Guest List",
    description="Show that the computer's firewall is on, or turn it on with a parent.",
    summary="Check the computer firewall. Leave the router rules alone.",
    arc=2, number=6, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=206,
    mission="Show that the computer's firewall is on, or turn it on with a parent. Change no router rule.",
    goal="By the end, this computer's firewall is on and you did not edit the router.",
    analogy="A firewall is a door with a guest list. Traffic that is not on the list does not come in.",
    before="Apartment Doors is done. A parent can open the computer's security settings.",
    parent="You approve the on switch. You do not turn the firewall off to make a game work. " + PILOT,
    wrong="Turning the firewall off because an app complained. Fix: turn it back on and tell the app to wait. Undo: the on switch is the undo.",
    quiz_q="What is a firewall rule?",
    quiz_a="One line on the guest list: who may knock, and on which door.",
    learn="The Wi-Fi password changes in the next lesson, with the envelope nearby.",
    links=[("/appendix/firewall/", "Firewall"), ("/appendix/firewall-rule/", "Firewall rule"), ("/lessons/a2-07-wifi-password/", "Next: A New Doorbell Password")],
    lead="The computer has its own door list. The router has another. Today you only check the computer.",
    steps="""
1. A {% include term.html t="firewall" %} is the guest list for network traffic.
2. A {% include term.html t="firewall rule" %} is one line of that list.
3. A parent opens the computer's firewall or security page. VERIFY the menu name. Read the status.
4. If it is off, a parent turns it on. If a prompt appears, a parent chooses the home or private network, not a click that turns the list off.
5. Do not open the router page.
6. Checkpoint: the computer firewall is on, and the internet still loads one page.
""",
))

add(dict(
    slug="a2-07-wifi-password",
    title="A New Doorbell Password",
    description="Change the Wi-Fi passphrase with a parent, reconnect one phone, and store the new secret in the vault.",
    summary="Change the Wi-Fi passphrase with a parent and prove one phone can rejoin.",
    arc=2, number=7, part="1 of 2", rank="Officer", cost="0 EUR", points=15, order=207,
    mission="Change the Wi-Fi passphrase with a parent, reconnect one phone, and store the new passphrase in the vault. Keep the old one in the envelope until every device is back.",
    goal="By the end, the Wi-Fi has a new passphrase and one phone is back on it.",
    analogy="The Wi-Fi passphrase is the doorbell code. WPA is the lock on that wireless door. You pick the strongest lock the router actually has.",
    before="The envelope from Arc 1 is in the room. The Door With a Guest List is done. A parent can log in to the router. Every device you still need today is nearby, because they will disconnect.",
    parent="You type the router admin secret and the new Wi-Fi passphrase. You write the old passphrase in the envelope until the last device reconnects. You choose the strongest WPA mode the router offers. VERIFY WPA2 or WPA3 on this router. " + PILOT,
    wrong="Changing the name and the password and then forgetting the admin login. Fix: the envelope gets the new Wi-Fi passphrase before you stand up. Undo: if you are locked out of the router, a parent uses the recovery method printed on the router or in the envelope, not a guess from a video.",
    quiz_q="Where does the new Wi-Fi passphrase go?",
    quiz_a="In the vault, typed by a parent. The old one stays in the envelope until every device is back.",
    learn="Guest Wi-Fi is part 2.",
    links=[("/appendix/wi-fi/", "Wi-Fi"), ("/appendix/wpa/", "WPA"), ("/lessons/a2-08-guest-street/", "Next: Guests and Gadget Street")],
    lead="You change the doorbell code while a parent still knows the building key.",
    steps="""
1. {% include term.html t="Wi-Fi" %} is the wireless street inside the house. The router is still the post office.
2. {% include term.html t="WPA" %} is the lock on that wireless street. A parent picks the strongest mode this router shows. If the menu is confusing, stop and leave the old passphrase working.
3. A parent writes the current passphrase in the envelope before any change.
4. A parent sets a new long passphrase and saves it in the vault. Follow the router's own page. This lesson does not invent the menu path.
5. Reconnect one phone. Load one page.
6. Checkpoint: that phone is online with the new passphrase, and the old one is still in the envelope until the other devices are back.
""",
))

add(dict(
    slug="a2-08-guest-street",
    title="Guests and Gadget Street",
    description="Turn on a guest network if the router has one. If it does not, write that down and stop.",
    summary="Give guests their own Wi-Fi street, or stop if the router cannot.",
    arc=2, number=8, part="2 of 2", rank="Officer", cost="0 EUR", points=15, order=208,
    mission="Turn on a guest network if the router has one and connect one spare device. If the router has no guest network, write that and stop. The main Wi-Fi still works.",
    goal="By the end, guests have a separate Wi-Fi, or you have a note that this router cannot do that.",
    analogy="A guest network is a side street. Visitors and small gadgets use it. They do not get a key to every room on the main street.",
    before="A New Doorbell Password is done, and one phone is back online. Your Street explained a subnet. IoT gadgets are things like plugs and speakers.",
    parent="You decide if a guest network is worth it. A missing menu is a finished lesson. " + PILOT,
    wrong="Putting the only family computer on a guest network that cannot see the printer you need tonight. Fix: connect that computer back to the main Wi-Fi. Undo: the main passphrase is in the vault.",
    quiz_q="What if the router has no guest setting?",
    quiz_a="You write that on the sketch and stop. The main Wi-Fi stays as it was.",
    learn="The phone book is next. You will not change the house DNS.",
    links=[("/appendix/guest-network/", "Guest network"), ("/appendix/iot/", "IoT"), ("/lessons/a2-09-phone-book/", "Next: The Phone Book")],
    lead="Visitors can use the internet without borrowing the family's main key.",
    steps="""
1. A {% include term.html t="guest network" %} is a separate Wi-Fi for visitors.
2. {% include term.html t="IoT" %} means ordinary objects with a network connection. A parent may put those on the guest street later. You do not have to move them today.
3. A parent looks for a guest Wi-Fi switch on the router. VERIFY the label. Menus differ by brand.
4. If it exists, turn it on, give it its own passphrase, store that passphrase in the vault, and connect one spare device. Load one page.
5. If it does not exist, write our router has no guest network on the sketch. Leave the main Wi-Fi alone.
6. Checkpoint: the main phone still loads a page, and you either joined the guest street once or wrote the missing-menu note.
""",
))

add(dict(
    slug="a2-09-phone-book",
    title="The Phone Book",
    description="Look up one public name with a parent and leave the house DNS unchanged.",
    summary="See DNS turn a name into a number, without changing the house phone book.",
    arc=2, number=9, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=209,
    mission="Look up one public name with a parent and say which answer came back, using a documentation-range story for any address you write down. Do not change the house DNS.",
    goal="By the end, you can explain DNS as a phone book and you have not changed the house settings.",
    analogy="DNS is the phone book. You ask for a shop's name. The book answers with a house number.",
    before="House Numbers is done. A parent sits at the computer. You will not open the router DNS page.",
    parent="You keep the lookup inside a normal browser or the system's own help. You refuse any DNS changer app. " + PILOT,
    wrong="Setting the house DNS to a number from a video. Fix: a parent sets the router back to the ISP default before you forget the old value. Undo: the envelope does not have the old DNS yet. That is why this lesson does not change it. If someone already changed it, a parent uses the ISP's own support page.",
    quiz_q="What does DNS answer with?",
    quiz_a="A house number for a name. The teaching example 203.0.113.5 is not your home.",
    learn="Arc 3 builds a helper that can hold a phone book. Not today.",
    links=[("/appendix/dns/", "DNS"), ("/appendix/domain-name/", "Domain name"), ("/side-quests/", "Side quests before an old PC")],
    lead="Names are for people. Numbers are for computers. The phone book stands between them.",
    steps="""
1. {% include term.html t="DNS" %} is the Domain Name System, the phone book of the internet.
2. A {% include term.html t="domain name" %} is the words humans type, like a shop's name.
3. With a parent, open a normal web page by its name. Say: we asked the phone book, and a house number came back, even though the browser hid the number.
4. If you write an example number, use a documentation address such as 203.0.113.5. Do not write the family's public address.
5. Do not change DNS on the router or the computer.
6. Checkpoint: a page loaded by name, and the router DNS page was not saved.
""",
))
