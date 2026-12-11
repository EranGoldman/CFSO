#!/usr/bin/env python3
"""Write one appendix page per term used in the lessons and the ISO parent page."""
import json
import re
from pathlib import Path

ROOT = Path("/home/user/Projects/CFSO")
OUT = ROOT / "_appendix"
LESSONS = ROOT / "_lessons"

def slugify(text):
    text = text.lower()
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")

def y(text):
    return json.dumps(text, ensure_ascii=False)

# term, definition, analogy, wikipedia title, extra note
TERMS = {}

KEEP_CASE = {"dnsmasq"}


def display_name(name):
    if name in KEEP_CASE:
        return name
    if name[:1].isalpha() and name[:1].islower():
        return name[:1].upper() + name[1:]
    return name


def T(name, definition, analogy, wiki, note=""):
    TERMS[name] = (definition, analogy, wiki, note)

T("3-2-1 rule", "Three copies, two kinds of storage, and one copy somewhere else.", "Three copies of a treasure map: pocket, a different bag, and a grandparent's house.", "Backup")
T("32-bit", "An older way for a CPU to count. This course does not use it for the heavy watch.", "A narrow gate. The heavy watch does not fit.", "32-bit computing")
T("64-bit", "The kind of CPU this course wants for Linux and for Wazuh.", "A wide gate the heavy watch can use.", "64-bit computing")
T("account", "A name on a service that opens when you prove who you are.", "A locker with your name on it.", "User (computing)")
T("administrator", "The user who may change the computer's important settings. A parent is one. You are not the only one.", "The person with the building keys.", "Superuser")
T("agent", "A small watcher program that can send notes to Wazuh.", "A scout who writes to the night watch.", "Software agent")
T("alert", "A note that something changed and a human should look.", "A bell in the night watch notebook.", "Logging (computing)", "This is the course word for a security note. The Wikipedia page is about logs, which is the notebook alerts come from.")
T("attachment", "A file riding along with an email.", "A parcel taped to a letter.", "Email attachment")
T("authenticator app", "An app that shows a short code that changes. It is the second lock this course prefers.", "A bolt in your pocket. The code changes, so a photo of yesterday's code is useless.", "Multi-factor authentication")
T("backup", "Another copy of files you care about, kept so a broken computer is not the end of them.", "A spare key kept somewhere else.", "Backup")
T("billing", "The page where a company shows what it may charge.", "The cafe bill, read before you order a second cake.", "Invoice")
T("blocklist", "A list of names Pi-hole can refuse to look up.", "A list of shop names the librarian will not answer.", "Blacklist (computing)", "Pi-hole says blocklist. The Wikipedia article may use the older word blacklist. They are the same idea here.")
T("boot", "The moment a computer starts and looks for an operating system.", "A shop lifting its shutters in the morning.", "Booting")
T("bot", "A program that sends a message when something happens. A parent owns it.", "A paper plane that only carries the sentence a parent approved.", "Chatbot", "VERIFY before publishing: Signal may not offer an official bot. The lesson stays on paper or uses a parent-owned Telegram bot.")
T("break-glass envelope", "A sealed paper envelope a parent opens only when the family is locked out.", "A glass box in the hall. You do not photograph the inside.", "Disaster recovery", "This is a CFSO word. The Wikipedia page is about disaster recovery in general.")
T("brute force", "Guessing a password by trying huge numbers of them.", "Someone trying every key on a giant ring.", "Brute-force attack")
T("budget alert", "A warning the cloud company sends before a bill grows.", "A smoke alarm for money, hung before the toaster is plugged in.", "Cloud computing", "Providers name this screen differently. VERIFY the clicks on the provider's own billing page. This is a CFSO phrase for that alarm.")
T("certificate", "A real certificate from Aumint Academy, issued after the final exam. The course covers about 90% of the CISSP certificate material.", "A real badge from a real school, sent after the final test.", "Certificate", "Aumint Academy needs the learner's real name and a real postal address. A parent provides them. The first payment of EUR 35 opens the family course and includes one certificate. Each extra certificate for another nickname is another EUR 35.")
T("CFSO", "Chief Family Security Officer: the kid who looks after the family's devices, with a parent as co-pilot.", "The chief of a small fort, with a parent at the gate.", "Information security", "This is a CFSO word. There is no job-title article by this name.")
T("CGNAT", "A shared front door at the ISP, so a visitor on the internet cannot knock straight on your house.", "One lobby door for a whole block of flats.", "Carrier-grade NAT", "Do not publish the family's public address while you figure this out. A failed outside tunnel plus this word is a successful stop.")
T("clone", "A second copy of a Git repository on a computer you control.", "Photocopying the notebook onto your desk.", "Git")
T("cloud", "Somebody else's building, far away, where a parent may rent a tiny computer.", "A locker in another city. Your photos still live at home.", "Cloud computing")
T("cloud firewall", "The guest list on the door of that far-away computer.", "The same door list as at home, hung on the rented room.", "Firewall (computing)")
T("co-pilot", "The parent who sits in the chair for secrets, money, and anything that could lock the family out.", "The adult in the passenger seat who still holds the spare key.", "Parental controls", "This is a CFSO word. Do not open an aircraft co-pilot article. Parental controls are a nearby idea, not the same job.")
T("commit", "A saved snapshot of files in Git, with a note about what changed.", "One page saved in the notebook.", "Commit (version control)")
T("compromised account", "An account a stranger can open because they have the password or a signed-in session.", "A locker whose key was copied.", "Data breach", "VERIFY the article. It is about breaches in general. The lesson practices on a throwaway account, not the family's only email.")
T("consent", "A clear yes from the people whose traffic you are about to look at.", "Asking before you read someone else's diary.", "Consent")
T("control", "On the parent page, one habit a security standard expects, such as backups or locked accounts.", "One house rule on a grown-up checklist.", "Security controls", "Adult word. Not a kids' badge.")
T("CPU", "The chip that does the computer's thinking.", "The cook in the kitchen.", "Central processing unit")
T("dashboard", "A page of charts that shows how a machine is feeling.", "A wall of thermometers.", "Dashboard (computing)")
T("DHCP", "The doorman that hands each device a house number for a while.", "Room numbers lent for the night, not carved on the door.", "Dynamic Host Configuration Protocol")
T("DHCP reservation", "A note that tells the doorman to keep giving one device the same house number.", "A reserved coat hook with your name on it.", "Dynamic Host Configuration Protocol")
T("digest", "A short daily note: what looked fine, and what a human should check.", "A fridge note with two lines.", "Logging (computing)", "This is a CFSO word for the daily note. The Wikipedia page is about logs.")
T("disk", "The part of a computer that keeps files when the power is off.", "A drawer that stays full after the lights go out.", "Disk storage")
T("disk encryption", "A lock on the disk so a stolen computer does not give away its files.", "A diary with a lock.", "Disk encryption", "FileVault, BitLocker, and Linux disk locks differ. VERIFY the steps for the one computer in the room. Encryption can take longer than the lesson.")
T("disk image", "A file that holds a whole operating system, ready to copy onto a disk or a USB stick.", "A packed suitcase that becomes a room when you unzip it in the right place.", "Disk image")
T("disk space", "How much room for files is left on a disk.", "Empty shelves in the cupboard.", "Disk storage")
T("DNS", "The phone book that turns a name into a house number.", "You ask for a shop's name. The book answers with a number.", "Domain Name System")
T("DNS server", "A computer that holds a phone book and answers lookup questions.", "The clerk behind the phone-book desk.", "Name server")
T("dnsmasq", "A small program that can answer DNS on a local network.", "A pocket phone book for one street.", "Dnsmasq", "VERIFY on the day you publish: Pi-hole's log may name dnsmasq or a newer engine. Use the name the screen shows.")
T("domain name", "The words humans type, such as a shop's name, before DNS finds the house number.", "The shop name painted on the window.", "Domain name")
T("email", "A message that waits in an inbox until someone reads it.", "A letter in a mailbox. The name on the envelope can be copied.", "Email")
T("encryption", "Scrambling something so only the person with the key can read it.", "A diary written in a lock.", "Encryption")
T("e-waste", "Old devices that should be wiped and then recycled, not passed on with your files still inside.", "A diary you empty before you give the cover away.", "Electronic waste")
T("ESG", "Environmental, Social, and Governance: three questions to ask before gear leaves the house.", "Three gates at the exit: the planet, the people, and the rules.", "Environmental, social, and governance", "This is a CFSO memory hook, not a company score.")
T("exam", "A scored check from this blog. Arc 1 has a 15-question Cadet exam, and the final exam has 40 questions plus three real missions and leads to the real Aumint Academy certificate.", "A real final test that leads to a real certificate.", "Exam", "The final exam leads to the real Aumint Academy certificate. The course covers about 90% of the CISSP certificate material. Arc 1 passes at 12 of 15; the final exam passes at 32 of 40 plus three missions.")
T("export", "A copy of settings you can carry to another machine.", "Packing the shape of a room, not the keys.", "Backup")
T("factory reset", "Putting a device back to the empty state it had when it was new.", "Emptying the diary after the spare copy has been opened.", "Factory reset")
T("Fail2ban", "A bouncer that temporarily blocks addresses which keep guessing passwords.", "Someone who asks a noisy knocker to wait outside.", "Fail2ban", "Do not test it by locking your own account on purpose. The provider web console is the way back.")
T("false positive", "An alert that looks scary and turns out to be ordinary.", "A smoke alarm that hates toast.", "False positives and false negatives")
T("firewall", "A door with a guest list. Traffic that is not on the list does not come in.", "A door with a guest list.", "Firewall (computing)")
T("firewall rule", "One line on that guest list: who may knock, and on which door.", "One name on the list, and which door they may use.", "Firewall (computing)")
T("free tier", "A cloud offer that costs no money until you cross a limit that can change.", "A free sample with a sign that the shop can rewrite.", "Cloud computing", "VERIFY the limit on the provider's own page the week you publish. Do not copy a number from memory.")
T("Git", "A tool that remembers versions of files.", "A notebook that keeps every saved page.", "Git")
T("GitHub", "A website a parent uses to hold a Git repository.", "A shelf for the notebook. A parent owns the shelf.", "GitHub")
T("GitHub Pages", "GitHub's free way to publish a static site from a repository.", "A shop window. It shows whatever you put on the shelf, so secrets stay off the shelf.", "GitHub", "On 2026-12-09 the English Wikipedia title GitHub Pages redirected to GitHub. VERIFY before publishing. Pages is a feature, and the repository must stay free of secrets.")
T("guest network", "A separate Wi-Fi street for visitors and for gadgets you do not fully trust.", "A side path that does not have a key to every room.", "Wi-Fi", "Some routers have no guest setting. Writing that down is a finished lesson.")
T("host", "A computer that runs a service for other devices. In this course it is usually the helper.", "The clubhouse the other devices visit.", "Host (network)")
T("ignore file", "A list of filenames Git must not save, used here to keep secrets out.", "A do-not-pack list on a suitcase.", "Git")
T("incident", "Something that went wrong and needs the family's written plan.", "A fire drill you already practiced.", "Incident management")
T("inbox", "The place new email waits.", "The tray where letters land.", "Email")
T("IoT", "Ordinary objects with a network connection, such as plugs, cameras, or speakers.", "Furniture that also uses the post office.", "Internet of things")
T("IP address", "The house number of a device on a network.", "A house number.", "IP address", "Lesson examples use documentation addresses such as 192.0.2.1, 198.51.100.10, and 203.0.113.5. A real home number stays on paper.")
T("ISO 27001", "An adult standard for running security as a set of habits. Not a kids' badge and not something this blog certifies.", "A grown-up checklist. The blog only waves at it from the parent page.", "ISO/IEC 27001")
T("ISP", "The company that brings the internet to the house.", "The road company outside the post office.", "Internet service provider")
T("Jekyll", "The tool that turns Markdown files into this kind of blog on your computer.", "A printing press on the desk.", "Jekyll (software)")
T("key pair", "A public key you may share and a private key you must not.", "A padlock everyone can see, and a key that stays in the envelope.", "Public-key cryptography")
T("label", "The word you put on an alert: Ignore, Check, or Act.", "A sticky note with one of three words.", "Logging (computing)", "Ignore, Check, and Act are CFSO words. Act means do the next step with a parent.")
T("link", "Clickable text or a URL. In email, a parent checks it before anyone follows it.", "A string tied to a door. You do not pull a string from a stranger's letter.", "Hyperlink")
T("Linux", "An operating system this course uses on the old computer and on the Pi.", "The floor the helper stands on.", "Linux")
T("listen address", "The house number a service pays attention to. Cloud DNS listens on the tunnel, not on the street.", "The clerk sits in the corridor, not on the pavement.", "Port (computer networking)", "This is a CFSO phrase for that setting. The Wikipedia page is about ports, the doors on a house number.")
T("LLM", "A large language model: software that continues text. It suggests. It does not decide.", "A well-read parrot.", "Large language model")
T("local storage", "A small save-slot in the browser on this computer. CFSO points live here and nowhere else.", "A pencil mark on this desk, not a scoreboard in town.", "Web storage")
T("location sharing", "A phone telling an app where it is. This course leaves it off unless a parent wants it for one app.", "Telling the street which house is yours.", "Location-based service")
T("log", "A written trail of events a program saw.", "The night watch notebook.", "Logging (computing)")
T("login", "The moment an account opens because a username and a secret matched.", "The door opening after the right knock.", "Login")
T("lost-device plan", "The paper steps for a missing gadget: who to tell, how a parent locks it, and how you prove it is yours.", "A fire drill written before the fire.", "Mobile security", "This is a CFSO phrase. One plan covers phones, tablets, consoles, laptops, and e-readers. The Wikipedia page is about mobile security in general.")
T("Markdown", "A simple way to write text that becomes a web page.", "Plain sentences with a few marks that the press understands.", "Markdown")
T("master password", "The one password that opens the vault. A parent knows it. A copy for emergencies lives in the envelope, not in a photo.", "The key to the key ring.", "Password manager")
T("metric", "A number about a computer over time, such as how full the disk is.", "One thermometer on the wall.", "Network monitoring")
T("mission", "A real task in the house. You tick the box only after you do it.", "A chore, not a click.", "Quiz", "This is a CFSO word. The Wikipedia page about quizzes is only a distant cousin.")
T("model", "The file of learned patterns an LLM uses. Bigger ones need more RAM.", "The parrot's memory. If the perch is too small, you use paper.", "Large language model", "VERIFY the RAM on the model library page before a lesson names a model file.")
T("modem", "The box that speaks to the ISP. Sometimes it is stuck to the router in one plastic case.", "The road from the post office to the internet company.", "Modem")
T("monitor", "A check that asks whether something is awake and remembers the answer.", "A poke on the shoulder: are you up?", "Network monitoring")
T("move-out plan", "Written steps to leave a free cloud offer before it becomes a bill, using the Git copy and the envelope.", "The checklist taped inside a rented room.", "Backup", "This is a CFSO phrase. Free tiers change. VERIFY prices and delete buttons on the provider's site.")
T("NAT", "The post office rewriting the return address so replies from the wider internet find your house.", "The post office writing your real flat number on the way out.", "Network address translation")
T("Netdata", "A free tool that draws live charts of a computer's health.", "A wall of thermometers for one machine.", "Netdata", "VERIFY the install docs and the default port. Do not publish the page to the internet.")
T("Ollama", "A tool that runs a language model on a computer you control.", "A perch for the parrot inside the house.", "Ollama", "Wikipedia had an Ollama page on 2026-12-09. VERIFY the install and the model size on the project's own site. No family logs in the prompt.")
T("open resolver", "A DNS server that answers lookups for the whole internet. This course never builds one.", "A phone book left on the pavement for strangers.", "Domain Name System", "No separate Wikipedia article titled open resolver was found on 2026-12-09. VERIFY. Cloud Pi-hole listens on the WireGuard address only.")
T("operating system", "The base software that starts the computer and runs everything else.", "The floor and the doors of the building.", "Operating system")
T("packet", "A small wrapped piece of network traffic.", "One envelope in a stream of mail.", "Network packet")
T("parent check", "A parent confirming a mission was really done. Worth 5 points. Stored only in this browser.", "A nod from the co-pilot.", "Parental controls", "This is a CFSO phrase, not a product called parental controls.")
T("pass mark", "The score that counts as a pass: 12 out of 15 in the Arc 1 Cadet exam, and 32 out of 40 plus the three missions in the final exam.", "A line on the club score sheet.", "Exam", "This is a CFSO rule, not a school grade. In Arc 1, 12 of 15 is 80 percent. A retake reshuffles the choices.")
T("passkey", "A login that uses a key stored on the device, so you do not type a password.", "A house key that stays in your pocket.", "Passkey", "On 2026-12-09 Wikipedia resolved this title to Passkey. Many sites still have no passkey switch. Stopping is a finished lesson. VERIFY the article title.")
T("passphrase", "A long password made of several words. Easier to remember than a short jumble, and harder to guess.", "A silly sentence instead of a short joke.", "Passphrase")
T("password", "A secret you type to prove you are allowed in.", "A spoken door code. Short ones are easy to overhear.", "Password")
T("password manager", "A locked key ring for logins. The parent holds the master password.", "A key ring with one lock.", "Password manager", "The lessons use Bitwarden as the example because a free vault exists and the app is open source. VERIFY the free plan before a family relies on sharing. If sharing is not free, a parent picks another free manager. Do not invent a family plan.")
T("payment card", "The card a parent uses if a site might charge money. A kid does not type it.", "A wallet that stays in a parent's pocket.", "Payment card")
T("peer", "One end of a WireGuard tunnel, such as the helper or the phone.", "One end of the private corridor.", "Virtual private network")
T("phishing", "A fake message dressed like a real company, hoping you will hand over a secret or click.", "A fake letter with a real shop's logo.", "Phishing")
T("physical security", "Locks, doors, and where devices sit, so a stranger cannot just pick them up.", "The fort's walls, not only its passwords.", "Physical security")
T("Pi-hole", "A free DNS filter for a home network. In the cloud it is reached only through WireGuard.", "A picky librarian for the phone book.", "Pi-hole", "VERIFY the installer and the RAM and disk figures. Planning figures to re-check: 512 MB RAM, 2 GB free disk, 4 GB recommended. Do not forward port 53.")
T("points", "Numbers this blog adds in the browser when you finish a lesson, a quiz, a mission, or a parent check.", "Star stickers on this computer only.", "Web storage", "This is a CFSO word. Points are local storage, not an account.")
T("policy", "On the parent page, a written family rule.", "A sentence on the fridge that the adults agreed.", "Information security", "On 2026-12-09 an information-security-policy title redirected to Information security. VERIFY.")
T("port", "An apartment door on a house number. Different programs listen on different doors.", "An apartment door.", "Port (computer networking)")
T("port forward", "A router rule that lets an outside knock reach one device inside. This course forwards the WireGuard door only, and only when CGNAT allows it.", "Telling the post office to walk one kind of letter upstairs.", "Port forwarding", "Never forward port 53.")
T("privacy", "Keeping family information in the family unless a parent chooses otherwise.", "Curtains. The street does not get the diary.", "Privacy")
T("privacy setting", "A switch in an app that limits who sees a profile, a photo, or a location.", "A fence around the street party.", "Privacy", "App menus change. VERIFY the labels on the day you publish.")
T("private address", "A house number used inside the home street. It still does not belong on this public blog.", "A flat number inside the building.", "Private network")
T("private key", "The half of a key pair that stays in the vault and the envelope.", "The key you do not photocopy.", "Public-key cryptography")
T("private repository", "A Git repository only the parent's account can see. Private is still not a place for live keys.", "A drawer, not a park bench. You still do not store the house key in the drawer of a website.", "Git")
T("profile", "The public face of a social account.", "The name badge you wear at the party.", "User profile")
T("public address", "A house number on the wider internet. This blog never prints the family's real one.", "The street address on the outside of the building.", "IP address")
T("public key", "The half of a key pair you may share, including in a private repository.", "The padlock everyone is allowed to see.", "Public-key cryptography")
T("question bank", "The larger pile of exam questions. The paper shows 40 of them.", "A jar of questions. The test scoops 40.", "Exam", "This is a CFSO phrase.")
T("quiz", "The quick check at the end of a lesson, worth up to 5 points, scored in this browser.", "Three breaths and one question.", "Quiz")
T("RAM", "The computer's short-term workspace. Too little, and a heavy tool will not run.", "The counter space, not the cupboard.", "Random-access memory")
T("ransomware", "Malware that locks files and asks for money. The course drills it with a restore, never with real malware.", "A thief who locks a diary. The spare diary is the answer. You do not pay, and you do not download a thief to practice.", "Ransomware")
T("rank", "Cadet, Officer, or Chief, based on main-path points in this browser.", "Badges in a club. Officer means the Arc 1 habits are done. Chief means the home defence is saved without secrets in Git.", "Certificate", "This is a CFSO word. Thresholds in this course are 0, 510, and 1135 on the main path. Side-quest stickers do not move those lines.")
T("Raspberry Pi", "A small computer. This course uses one the family already owns. Buying one costs money a parent approves.", "A tiny helper hut. The old PC is the first hut to check.", "Raspberry Pi", "VERIFY any shelf price in EUR before a post prints one. No price is printed here.")
T("Raspberry Pi Imager", "The official program a parent uses to put a Raspberry Pi system on a card.", "The tool that copies the suitcase onto the card.", "Raspberry Pi OS", "VERIFY the Imager steps on the Raspberry Pi site. No separate Wikipedia page for the Imager was assumed. The link is the operating system article.")
T("recovery code", "A backup code that opens an account if the second lock is lost. It lives in the envelope.", "A spare bolt, written on paper, not photographed.", "Multi-factor authentication")
T("redact", "To black out family details before any note leaves the house.", "A thick pen on a diary page.", "Data anonymization")
T("remote lock", "A parent's way to lock a missing gadget from another screen. You do not press it on the device you are holding.", "Locking the front door from a neighbour's house.", "Smartphone", "Apple says Mark As Lost, Google says Secure Device, and Microsoft says Lock. VERIFY the label on the maker's official finder page. Menus differ and move.")
T("repository", "A project folder that Git remembers.", "The notebook itself.", "Repository (version control)")
T("resolver", "A DNS helper that looks names up. Unbound is the one this course runs itself.", "The clerk who walks to the shelves.", "Domain Name System")
T("restore", "Putting a file back from a backup and opening it to prove the copy is real.", "Using the spare key and opening the door.", "Backup")
T("right to erasure", "The GDPR rule that lets a person in the EU ask a company to delete their personal data.", "Asking the library to remove your name from every old sign-out sheet.", "Right to be forgotten", "Article 17 of the GDPR. Use the account page first, then a written request. A note for parents, not legal advice.")
T("rollback", "The written way to undo a change, tested once before you depend on it.", "A marked trail back to camp.", "Backup", "For house DNS, the rollback is the old DNS line in the envelope.")
T("router", "The post office in the house. It moves traffic between your street and the ISP.", "The post office.", "Router (computing)")
T("screen lock", "The lock on a phone or computer that asks for a secret when it wakes.", "The bedroom door for a screen.", "Computer security", "This is a CFSO phrase. The Wikipedia page is computer security in general.")
T("script", "A short checklist or program that repeats steps the same way. In this course the checklist uses placeholders, not live keys.", "A recipe with blank lines where the secrets would be.", "Scripting language")
T("secret", "A password, a private key, a recovery code, or a real house number. It does not go in Git, a screenshot, or this blog.", "Anything you would not pin to a park bench.", "Password")
T("Secure Boot", "A computer check that only starts systems the firmware trusts. It can stop a Linux USB. The original system should still boot.", "A bouncer at the door who only knows certain guests.", "UEFI", "VERIFY the firmware steps for the computer maker. A Secure Boot stop is an allowed ending.")
T("sender", "The address an email claims to be from. It can be faked.", "The name on an envelope, which anyone can write.", "Email spoofing")
T("service", "A program that stays running so other devices can ask it for something.", "A shop that stays open after you walk away.", "Daemon (computing)")
T("session", "One signed-in visit. Closing other sessions is part of the weird-login drill.", "One visit through the door. You can end the other visits.", "Session (computer networking)")
T("Signal", "A messaging app. The digest prefers it if a parent-approved sending method exists.", "A quiet note to a parent's phone.", "Signal (software)", "VERIFY official bot support before publishing steps. If none exists, do not invent a client. Use Telegram with a parent or stay on paper.")
T("SMS", "A text message. This course treats it as a weaker second lock than an authenticator app.", "A note passed through other people's hands.", "SMS")
T("SOC", "A security operations center: people whose job is to notice and decide. At home it is a parent, a kid, and a few charts.", "A night watch with a notebook.", "Security operations center")
T("social network", "An online place where people post and message.", "A street party.", "Social networking service", "VERIFY privacy menus on the app you mention. They change.")
T("software", "Programs a computer runs, including apps and the operating system.", "The tools on the workbench.", "Software")
T("SSH", "A way to open a text login on a far computer.", "A speaking tube into the rented room.", "SSH")
T("SSH key", "A key pair used for that login, so you do not type a server password.", "A real key for the speaking tube, not a shouted password.", "SSH")
T("static address", "A house number that stays put. This course gets one with a DHCP reservation when the router allows it.", "A coat hook with your name, instead of a hook that changes daily.", "IP address")
T("status page", "A simple up-or-down board. This course keeps it at home.", "A sign on the inside of the clubhouse door.", "Network monitoring", "Uptime Kuma had no Wikipedia article on 2026-12-09. This page covers the idea.")
T("subnet", "The street a group of house numbers belongs to.", "A street.", "Subnet")
T("TCP", "A way of sending packets that checks they arrived, like a tracked parcel.", "A tracked parcel.", "Transmission Control Protocol")
T("Telegram", "A messaging app a parent may use for one test bot if Signal cannot send the digest.", "A backup mailbox for one fake test sentence.", "Telegram (software)", "A parent owns the bot. The token is a secret and stays out of Git.")
T("template", "A config file with placeholders where secrets would have been. Safe to put in Git.", "A form with blank lines.", "Configuration file")
T("third party", "A company or a model that is not this family and not the computer in the house.", "Someone outside the curtains.", "Third-party software component", "The Wikipedia title is about software components. Here the words also mean an outside model. Family logs do not go there unless a parent redacts them first.")
T("triage", "Sorting alerts into Ignore, Check, or Act so a human sees the important one.", "Sorting the night-watch notes into three piles.", "Triage", "The Wikipedia article is medical. This course uses the word for alerts. Act still means with a parent.")
T("trial", "A time-limited free try. AWS, in this course, is a lab, not a permanent home.", "A visitor sticker that expires.", "Cloud computing", "VERIFY the AWS free-plan length on Amazon's page. The course plans for a short lab. The official page wins if the months differ.")
T("tunnel", "A private path between two peers. Traffic is wrapped on the way across the internet.", "A private corridor between two post offices.", "Tunneling protocol")
T("two-factor authentication", "A second lock, so a stolen password is not enough.", "A bolt behind the door key.", "Multi-factor authentication")
T("UDP", "A way of sending packets that does not keep checking they arrived.", "A shout across a room.", "User Datagram Protocol")
T("Unbound", "A resolver you run yourself, so Pi-hole can ask your own clerk first.", "A clerk in the back room.", "Unbound (DNS server)", "VERIFY the current Pi-hole guide. Do not copy an old config from memory.")
T("update", "A newer copy of software that fixes problems and sometimes moves the buttons.", "A newer page in the rule book.", "Patch (computing)")
T("uptime", "How long a service has stayed awake.", "How long the shop has stayed open.", "Uptime")
T("Uptime Kuma", "A free tool that checks whether something is awake and can show it on a status page.", "A friend who pokes the helper and writes yes or no.", "Network monitoring", "No Wikipedia article titled Uptime Kuma was found on 2026-12-09. VERIFY the project's install docs. Do not publish the status page.")
T("user deletion", "Deleting the online account itself, not just the app icon or the files on the device.", "Emptying the locker, not just peeling the name tag off the door.", "User (computing)", "This is a CFSO phrase: a factory reset cleans the device, user deletion cleans the account.")
T("user", "An account on a computer. The kid can have one. The parent also has the administrator.", "A person with a room key, not the building key.", "User (computing)")
T("username", "The name an account goes by. It is not as secret as a password, and it is still not posted on this blog.", "The name on the locker, not the combination.", "User (computing)")
T("vault", "The locked store inside a password manager.", "The box inside the key ring.", "Password manager")
T("Ventoy", "A tool that turns a USB stick into a menu of installer images.", "A menu taped to a USB stick.", "Ventoy", "VERIFY the official download page. A parent reads the device name and size before anything is erased.")
T("virtual machine", "A computer made of software, running inside a cloud company's machine.", "A room built out of software inside someone else's building.", "Virtual machine")
T("VPN", "A private network path across a public one. WireGuard is the VPN this course builds.", "The private corridor.", "Virtual private network")
T("VPS", "A virtual private server: a tiny rented computer in a far building.", "A tiny rented room. Not the place for the only family photos.", "Virtual private server")
T("Wazuh", "A free security platform that collects alerts. It needs a big machine.", "A heavy watch. A Pi is not a big enough wrist.", "Security information and event management", "No Wikipedia article titled Wazuh was found on 2026-12-09. The link is the kind of monitoring it belongs to. VERIFY the quickstart. Planning figures to re-check: about 8 GiB RAM, 4 cores, 50 GB disk, 64-bit. Never a Pi. Never a 1 GB VM.")
T("Wi-Fi", "Wireless networking inside the house. The router is still the post office.", "An invisible street between the sofa and the post office.", "Wi-Fi")
T("WireGuard", "The VPN this course uses for the phone and, later, for reaching the cloud filter.", "The corridor kit.", "WireGuard", "VERIFY the package name and the port on the project's docs. The private key never goes in Git.")
T("WPA", "The lock on Wi-Fi. A parent picks the strongest mode the router actually offers.", "The lock on the wireless door.", "Wi-Fi Protected Access", "VERIFY whether the family router offers WPA2, WPA3, or both. Do not invent a menu path.")

NOTE_FOOTER = "\n\nLast checked: 2026-12-09. Wikipedia is the grown-up link. Tool steps still have to match the project's own page.\n"

T("activation lock", "The maker's lock that keeps a stolen or erased phone useless until the owner's account releases it.", "A padlock a thief can see but cannot open, even after wiping the device.", "Find My", "This is the Apple name. Google's version is Factory Reset Protection. Both live inside the finder service, which is why removing a stolen device from Find My is a bad idea.")
T("deregister", "Removing a gadget from the list of devices allowed on an account, so it no longer has a key to that account.", "Taking a name off the guest list, not just asking the guest to leave.", "Factory reset", "This is a CFSO word. The Wikipedia article covers the wipe half. Deregistering is the account half, and the two are not the same step.")
T("device finder", "The maker's official page that shows where your gadgets are and can lock or erase them.", "The lost-and-found desk run by the shop that made the thing, not a stranger's noticeboard.", "Find My", "Apple calls it Find My (icloud.com/find), Google calls it Find Hub (android.com/find, formerly Find My Device), and Microsoft calls it Find My Device (account.microsoft.com/devices). VERIFY the current page and menu names on the maker's own site.")
T("home tech map", "A paper drawing of the house that marks where every gadget with a CPU sits.", "A fort map with every gate drawn on it, kept inside the fort.", "Floor plan", "This is a CFSO phrase. The drawing pairs with the family asset inventory: the map says where, the list says what. Keep it on paper and off the internet.")
T("IMEI", "The unique number a phone or mobile tablet uses to identify itself on a mobile network.", "The licence plate of a phone. It stays with the device.", "International Mobile Equipment Identity", "Dial *#06# on most phones to show it. A parent writes it on the paper plan. A carrier can block a stolen IMEI from the mobile network.")
T("serial number", "The unique number a maker prints on a gadget so it can be identified later.", "The licence plate of a laptop, tablet, or console.", "Serial number", "The sticker is often on the base, under a cover, or inside the settings screen. Write it on the paper plan, not only in the device.")

# Side quest terms: Secret Codes 101 and the Code Breaker Lab.
T("AES-256", "The strong same-key cipher used by modern disk encryption, with a 256-bit key.", "A padlock with 2 to the power 256 possible keys. Nobody is trying them all.", "Advanced Encryption Standard", "VERIFY the exact mode and key length on the device's own page. FileVault, BitLocker, and LUKS all use AES, but the settings are not identical.")
T("Caesar cipher", "A cipher that moves every letter the same number of steps down the alphabet.", "A dial with 25 clicks. Turn it until the words appear.", "Caesar cipher")
T("Cipher", "A set of rules for scrambling a message so it hides.", "A recipe for secret soup.", "Cipher")
T("Ciphertext", "The scrambled message that comes out of a cipher.", "Secret soup. You need the recipe key to un-mix it.", "Ciphertext")
T("Encryption key", "The secret number or recipe that scrambles a message and unscrambles it again.", "The recipe card for the soup. Without it, there is no un-mixing.", "Key (cryptography)")
T("Frequency analysis", "Counting how often each letter appears, to guess what a substitution cipher means.", "A detective counting footprints to work out who walked through the mud.", "Frequency analysis")
T("Plaintext", "The readable message before encryption turns it into soup.", "The diary page as you wrote it, before the lock and the recipe.", "Plaintext")
T("Recovery key", "A long spare key that opens an encrypted disk when the normal login cannot. It lives on paper in the envelope.", "The spare key to a diary lock, kept in a sealed box in the hall.", "Key (cryptography)", "A system may call it a recovery key or a recovery password. BitLocker shows a 48-digit recovery password; FileVault shows a long recovery key. Either way it goes on paper in the break-glass envelope, never in a photo.")
T("Substitution cipher", "A cipher that swaps each letter for a different one, using a scrambled alphabet.", "A secret code book where A means Q and B means W.", "Substitution cipher")
T("Symmetric encryption", "One key both locks and unlocks the message. Laptop disk encryption uses this kind.", "A diary padlock with one little key that clicks shut and opens.", "Symmetric-key_algorithm")


def collect_uses():
    uses = {name: [] for name in TERMS}
    files = list(LESSONS.glob("*.md")) + [ROOT / "iso-27001.md"]
    for path in files:
        text = path.read_text(encoding="utf-8")
        if path.parent == LESSONS:
            parts = text.split("---", 2)
            if len(parts) > 2 and re.search(r"^published:\s*false\s*$", parts[1], re.M):
                continue
            title = re.search(r'^title:\s*"(.*)"\s*$', parts[1], re.M).group(1)
            permalink = re.search(r'^permalink:\s*"?(/\S*?)"?\s*$', parts[1], re.M)
            url = permalink.group(1) if permalink else f"/lessons/{path.stem}/"
        else:
            title = "CFSO meets ISO 27001"
            url = "/parents/iso-27001/"
        for raw in re.findall(r'term\.html t="([^"]+)"', text):
            if raw not in uses:
                raise SystemExit(f"missing term definition: {raw} in {path.name}")
            pair = (title, url)
            if pair not in uses[raw]:
                uses[raw].append(pair)
    unused = [name for name, rows in uses.items() if not rows]
    if unused:
        raise SystemExit("unused terms: " + ", ".join(unused))
    return uses


def main():
    uses = collect_uses()
    # Remove stale appendix pages so renamed terms do not linger.
    for old in OUT.glob("*.md"):
        if old.name.startswith("_"):
            continue
        old.unlink()
    for name, (definition, analogy, wiki, note) in sorted(TERMS.items(), key=lambda item: item[0].lower()):
        slug = slugify(name)
        lines = ["---", "layout: appendix", f"title: {y(display_name(name))}", f"definition: {y(definition)}", f"analogy: {y(analogy)}"]
        lines.append(f"wikipedia: {y('https://en.wikipedia.org/wiki/' + wiki.replace(' ', '_'))}")
        lines.append("used_in:")
        for label, url in uses[name]:
            lines.append(f"  - label: {y(label)}")
            lines.append(f"    path: {y(url)}")
        lines.append("---")
        if note:
            lines.append("")
            lines.append(note.strip())
            lines.append("")
            lines.append(NOTE_FOOTER.strip())
            lines.append("")
        (OUT / f"{slug}.md").write_text("\n".join(lines), encoding="utf-8")
    print(f"wrote {len(TERMS)} appendix pages")


if __name__ == "__main__":
    main()
