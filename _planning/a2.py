# Arc 2. Streets. Orders 201-209.
# The files in _lessons/a2-*.md are the lessons readers get.
# gen_lessons.py will not overwrite a file that already has an access field.

add(dict(
    slug="a2-01-post-office",
    title="Welcome to Internet City",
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
    description="Find this device's private IP and the router's address in settings, then keep the real numbers on paper.",
    summary="Read one private IP and the router's gateway on screen, write the router number on paper, and keep the public IP offline.",
    arc=2, number=2, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=202,
    mission="Read your device's private IP and the router's gateway on screen, write the router number on paper for the family folder, and keep the public IP off chats and screenshots.",
    goal="By the end, you can point at this device's private address, you know the router's address, and both stay on paper.",
    analogy="An IP address is a house number. A private IP is the number on your own street. A public IP is the number the city gives the whole building, so post from outside can find you.",
    before="Welcome to Internet City is done, and the Home Tech Map from Lesson 1.17 is nearby. A parent holds the device. You will look and write on paper, and you will not log in to the router or change a setting.",
    parent="You hold the device and read the settings page with the child. You stop any public address from being posted. " + PILOT,
    wrong="Opening a random what-is-my-IP page and sharing a screenshot. Fix: close the tab and do not post the picture. Undo: a parent deletes the post and reports it in the app. Confusing the device address with the router address: fix by writing the line labelled Router or Gateway. A long address full of colons is IPv6, which is normal; look for the dotted IPv4 line.",
    quiz_q="Which layer of the Internet City tower handles IP addresses?",
    quiz_a="Layer 3, the Network Layer. House numbers and routes live there.",
    learn="Streets come next.",
    links=[("/appendix/ip-address/", "IP address"), ("/appendix/private-address/", "Private address"), ("/appendix/ipv6/", "IPv6"), ("/lessons/a2-03-your-street/", "Next: Your Street")],
    lead="Every device on the home street has a house number. Today you find one.",
    steps="""
1. An {% include term.html t="IP address" %} is the house number of a device on a network. The Network Layer, floor 3, hands them out.
2. A {% include term.html t="private address" %} is used inside the house street: 192.168.x.x, 10.x.x.x, or 172.16.x.x to 172.31.x.x. A {% include term.html t="public address" %} is used on the wider internet, and you will not look it up today.
3. A parent opens the network page on the device you are holding. The labels differ. Mac: System Settings, Wi-Fi, Details. Windows: Settings, Network and internet, Wi-Fi, then Properties. iPhone or iPad: Settings, Wi-Fi, the info button. Android: Settings, Network and internet, Internet, then the gear. Last checked 2026-12-11. If the words moved, use the help page.
4. Write the router number, the line labelled Router or Gateway, on paper. It is usually the first house on the street. Do not write the public address anywhere.
5. Checkpoint: the paper has the router number, nothing was typed into a chat, and you can say private means inside the house.
""",
))

add(dict(
    slug="a2-03-your-street",
    title="Your Street",
    description="Read three private IPs, split each into a street name and a house number, and draw the home subnet on paper.",
    summary="Draw the home street: three devices as houses on one private subnet, with the router at the gate.",
    arc=2, number=3, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=203,
    mission="Draw the home street: three devices as houses on one private subnet, with the router at the gate. Keep the real street name on the paper.",
    goal="By the end, a drawing shows three devices sharing one private street, and you can split an address into street and house.",
    analogy="A subnet is a street. The houses on that street can talk without going out to the highway.",
    before="House Numbers is done, and the paper with the router's private address is on the table. A parent holds each device while you read the screen. You will look, point, and draw, and you will not change an address or open the router page.",
    parent="You hold the device and read the settings page with the child. A photo of the real street name does not leave the house. " + PILOT,
    wrong="Changing a device from Automatic to Manual IP so the drawing looks tidy. Fix: turn it back to Automatic and reconnect Wi-Fi. Checking a phone that fell back to mobile data: fix by turning Wi-Fi on and confirming the home network name. Two different streets at home is normal if one device joined the guest Wi-Fi or a second router: write both down and label them.",
    quiz_q="What is a subnet in Internet City?",
    quiz_a="A local street of devices that can talk directly to each other without going out to the ISP highway.",
    learn="Apartment doors are next.",
    links=[("/appendix/subnet/", "Subnet"), ("/appendix/subnet-mask/", "Subnet mask"), ("/appendix/lan/", "LAN"), ("/lessons/a2-04-apartment-doors/", "Next: Apartment Doors")],
    lead="Your phone, the computer, and the router live on one street.",
    steps="""
1. A {% include term.html t="subnet" %} is the street a group of house numbers belongs to. A {% include term.html t="subnet mask" %} decides where the street name ends and the house number begins.
2. Read the router address from Lesson 2.2. It is usually house number .1, the gate at the end of the street.
3. With a parent, look at the private IP of three devices on the home Wi-Fi. Look only, and change nothing.
4. Underline the first three numbers in blue and circle the last number in yellow. Draw one road, put the router at the highway gate, and sketch the three devices as houses.
5. Checkpoint: the paper has one road, three houses, and a street name that never left the house.
""",
))

add(dict(
    slug="a2-04-apartment-doors",
    title="Apartment Doors",
    description="Read an apartment door number on the end of a building address, name the four core ports, and open none of them.",
    summary="Learn ports as doors on a house number: 443, 80, 53, and 22, with TCP and UDP explained.",
    arc=2, number=4, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=204,
    mission="Write the four core doors (443 HTTPS, 80 HTTP, 53 DNS, 22 SSH) on paper, and confirm that no router rule was opened or changed.",
    goal="By the end, you can read a building address with a door number after the colon, name the four core doors, and say why an open door is a risk.",
    analogy="A port is an apartment door on a house number. The address gets the packet to the building, and the door number gets it to the right room.",
    before="House Numbers and Your Street are done, and the street sketch is on the table. A parent walks with you. You look and write on paper, and you never open the router page or add a forwarding rule.",
    parent="You keep this as a paper lesson. No scanner apps, no router logins, no port forwards. " + PILOT,
    wrong="Downloading a port scanner to see what is listening. Fix: close the page and delete the installer. Turning a door number into a router rule: fix is to close the router page, because nothing is saved. Testing 22 because the number looks important: fix is to leave it on the paper, since Arc 4 shows a real SSH login on a machine you own.",
    quiz_q="Which layer of the 7+1 model uses ports and TCP or UDP to reach the right program?",
    quiz_a="Layer 4, the Transport Layer. Layer 3 finds the building and Layer 4 picks the door.",
    learn="The doorman hands out house numbers next.",
    links=[("/appendix/port/", "Port"), ("/appendix/tcp/", "TCP"), ("/appendix/udp/", "UDP"), ("/appendix/https/", "HTTPS"), ("/appendix/dns/", "DNS"), ("/appendix/ssh/", "SSH"), ("/lessons/a2-05-doorman/", "Next: The Doorman's List")],
    lead="One house number can have many doors. The address finds the building and the door number finds the program.",
    steps="""
1. A {% include term.html t="port" %} is an apartment door. A {% include term.html t="packet" %} is a small wrapped piece of traffic that knocks on a door.
2. {% include term.html t="TCP" %} is the signed receipt: every segment is checked and re-sent. {% include term.html t="UDP" %} is the fast postcard: no receipt, which suits DNS and games.
3. Learn four doors as facts, not buttons: 443 is {% include term.html t="HTTPS" %}, 80 is plain HTTP, 53 is {% include term.html t="DNS" %}, and 22 is {% include term.html t="SSH" %}. Port 21 is FTP and port 22 is SSH; keep those two apart.
4. Find the padlock on a real site, notice the browser hides the ":443", and write the four numbers on a sticky note or the street sketch.
5. Checkpoint: the paper lists 443, 80, 53, and 22, and no router rule was opened or changed.
""",
))

add(dict(
    slug="a2-05-doorman",
    title="The Doorman's List",
    description="See how DHCP leases a house number, how NAT rewrites the envelope, and how ARP is fooled, plus the shields that stop a fake doorman and a lying neighbor.",
    summary="Find the IP and MAC nameplate on one device, read how DHCP leases it, and learn why a fake neighbor needs your street first.",
    arc=2, number=5, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=205,
    mission="Confirm the device is set to Automatic or Using DHCP, read its IP address and MAC nameplate on the same screen, and confirm that no IP number was typed or edited.",
    goal="By the end, you can say where a house number comes from, name the MAC nameplate beside it, and explain why a fake neighbor has to stand on your street first.",
    analogy="DHCP is the doorman who hands each device a house number for a while. NAT is the post office rewriting the return address so replies from the wider internet find your house. ARP is the shout down the street that matches a house number to a nameplate.",
    before="Your Street and Apartment Doors are done, and the street sketch is on the table. A parent holds the device. You read settings and write on paper, and you never log in to the router or type an IP.",
    parent="You hold the device and read the page. You do not reserve or fix an address today. " + PILOT,
    wrong="Switching a device to Manual by mistake: set it back to Automatic and reconnect. A second router plugged in LAN-to-LAN with DHCP still on: unplug it, then run it as an access point or use its WAN port. Clicking Proceed Anyway on a red certificate warning: close the tab, reconnect to the right network, and change anything typed there from a trusted network.",
    quiz_q="What is the big catch about BOTH DHCP spoofing and ARP poisoning?",
    quiz_a="The sneaky device must already be on the same local Wi-Fi or wired street as you, so keeping strangers off your street stops it at home.",
    learn="The guest list on the computer's own door is next.",
    links=[("/appendix/dhcp/", "DHCP"), ("/appendix/nat/", "NAT"), ("/appendix/arp/", "ARP"), ("/appendix/mac-address/", "MAC address"), ("/lessons/a2-06-guest-list/", "Next: The Door With a Guest List")],
    lead="The number on your computer was handed out. It was not carved into the wall.",
    steps="""
1. {% include term.html t="DHCP" %} is the doorman that lends a private address, the router gate, and the DNS phonebook. It works on UDP ports 67 and 68, which you met in Lesson 2.4.
2. {% include term.html t="NAT" %} lets many devices share one public side. You do not configure it today. The word is here so the tunnel lessons have a meaning.
3. {% include term.html t="ARP" %} matches a Layer 3 house number to a Layer 2 {% include term.html t="MAC address" %} nameplate, and it trusts whoever answers first.
4. Look for Automatic or Using DHCP on the same page as House Numbers, then read the IP address and the MAC address beside each other. Change nothing.
5. Checkpoint: the page still says Automatic, you typed no address, and you can name the trick that needs a stranger on your street.
""",
))

add(dict(
    slug="a2-06-guest-list",
    title="The Door With a Guest List",
    description="Find the computer's firewall switch, confirm the bouncer is on, and learn default deny inbound plus the stateful return pass.",
    summary="Read the computer's firewall page with a parent, write down whether it is on, and explain why your own replies still get back in.",
    arc=2, number=6, part="1 of 1", rank="Cadet", cost="0 EUR", points=10, order=206,
    mission="Show that the computer's firewall is on, or write that this device has no switch, and confirm that no router rule was opened or edited.",
    goal="By the end, you can say whether this device's firewall is on, name the two golden rules, and you did not edit the router.",
    analogy="A firewall is a door with a guest list. Default deny means no invite, no entry. A stateful firewall remembers the invites you sent out yourself.",
    before="Apartment Doors and The Doorman's List are done. A parent holds the device. You read the firewall page and write the answer on paper, and you never open the router page.",
    parent="You approve the on switch and never turn the firewall off to make a game work. " + PILOT,
    wrong="Turning the firewall off because an app complained: turn it on, then allow that one app on the private network. Clicking Allow on every popup: close it and read the name first. Opening the router to add a rule: close it unsaved. Running sudo ufw enable on a remote server before allowing 22/tcp locks you outside.",
    quiz_q="Why can you still load websites when Default Deny Inbound blocks strangers?",
    quiz_a="Because a stateful firewall remembers replies to requests you sent out, and lets exactly those back in.",
    learn="The Wi-Fi passphrase changes next, with the envelope nearby.",
    links=[("/appendix/firewall/", "Firewall"), ("/appendix/firewall-rule/", "Firewall rule"), ("/appendix/port/", "Port"), ("/appendix/tcp/", "TCP"), ("/appendix/udp/", "UDP"), ("/appendix/wireguard/", "WireGuard"), ("/lessons/a2-07-wifi-password/", "Next: A New Doorbell Password")],
    lead="The computer has its own door list. The router has another. Today you only check the computer.",
    steps="""
1. A {% include term.html t="firewall" %} is the guest list for network traffic. A {% include term.html t="firewall rule" %} is one line on it, matched on a Layer 3 address and a Layer 4 {% include term.html t="port" %} and protocol.
2. Default deny inbound blocks uninvited knockers. The stateful return pass remembers your own outbound requests, which is why pages still load.
3. Find the firewall page with a parent. Windows: Settings, Privacy and security, Windows Security, Firewall and network protection. macOS: System Settings, Network, Firewall. Linux: sudo ufw status, read by a parent. A phone, tablet, or Chromebook has no manual switch because apps are sandboxed, and writing that note counts.
4. Confirm the switch is on, or write the answer word. Open one ordinary page to prove the stateful pass works, and never open the router page.
5. Checkpoint: the firewall status is written down, one page loads, and no router rule was opened or edited.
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
