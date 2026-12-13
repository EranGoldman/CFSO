# CFSO course plan

Planning document for writers. Not a lesson. Jekyll ignores this folder because the name starts with `_`.

Rank points below assume every quiz is a full +5, every mission is done, and every parent check is signed. That is the maximum, not a promise.

Formula:

- Cadet post: 10 + 5 quiz + 5 mission + 5 parent = **25**
- Officer post: 15 + 5 + 5 + 5 = **30**
- Chief post: 20 + 5 + 5 + 5 = **35**
- A1-12 only: Cadet 25 + **10** first restore drill = **35**
- Each side quest: its base maximum + **10** side-quest sticker

Main-path cumulative points do not include side quests. Section 5 says why.

Every hands-on post is written with four options in this order: (1) old computer or laptop, (2) Raspberry Pi, (3) free VPS, (4) paid VPS. Talk posts use devices the family already has and say so. EUR 0 is the path that spends nothing. A new disk, a new Pi, or a paid server is extra, a parent approves it, and the price is left blank until someone checks it. Those spots say **VERIFY before publishing**.

Public examples use documentation addresses only (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24). A real house number stays on paper.

The parent box of every post repeats two rules: the kid is never the only admin, and the break-glass envelope is how the family gets back in.

---

## 1. Course overview

A 12-year-old with no IT background becomes the family's Chief Family Security Officer, with a parent as co-pilot: first the daily habits and the paper way back in, then a street-level picture of the home network, then a small helper computer at home, then a free cloud room that can be left safely, then a tiny night watch, then a local helper that labels alerts while a human still decides, ending in a practice emergency that uses the backup from week one. The course is **77 posts**, **38.5 hours** (77 × 30 minutes), and **2,370 maximum points** (2,135 on the main path + 235 from six side quests). The adult ISO page is outside that total.

---

## 2. Dependency map

```
A1-01 Passport
  → A1-02 Passwords → A1-03 Vault 1 → A1-04 Vault 2
  → A1-05 2FA → A1-06 Passkeys
  → A1-07 Email → A1-08 Phishing → A1-09 Updates → A1-10 Social
  → A1-11 3-2-1 copy → A1-12 Restore drill → A1-13 Envelope
  → A1-14 Locks → A1-15 Disk lock → A1-16 Lost-phone plan
  → A1-17 Where the box sits → A1-18 Retire a gadget
  → A1-19 Master checklist → A1-20 Cadet exam
        |
        v
A2-01 Modem and router → A2-02 IP → A2-03 Subnet → A2-04 Ports
  → A2-05 NAT and DHCP → A2-06 Firewall
  → A2-07 Wi-Fi password → A2-08 Guest and IoT → A2-09 DNS
        |
        +---- SQ-A Hardware check (also linked from every later old-PC step)
        +---- SQ-B1 Ventoy USB → SQ-B2 Install Linux
        |     (old-PC path into Arc 3; Pi path skips SQ-B)
        v
A3-01 Choose the helper → A3-02 Boot → A3-03 Parent keeps admin
  → A3-04 DHCP reservation
  → A3-05 Private Git → A3-06 Secrets stay out of Git
  → A3-07 Pi-hole install → A3-08 One device uses it → A3-09 Unbound
  → A3-10 House DNS, with a tested way back
  → A3-11 WireGuard inside the house → A3-12 Outside, or stop on CGNAT
  → A3-13 Sanitized config copy in the private repo
        |
        +---- SQ-C1 Git again (stand-alone) → SQ-C2 Jekyll → SQ-C3 GitHub Pages
        |     (optional; scheduled after A3-06 so a public repo meets the secret rule)
        v
A4-01 What a VPS is → A4-02 Compare three free doors → A4-03 Budget alert
  → A4-04 SSH key on paper and disk → A4-05 Log in, password login off
  → A4-06 Cloud firewall → A4-07 Fail2ban
  → A4-08 WireGuard on the VPS only
  → A4-09 Pi-hole listens on the tunnel only
  → A4-10 Show that DNS is not open to the street
  → A4-11 AWS is a six-month lab sign, not a home
  → A4-12 Move-out drill
        |
        v
A5-01 What a SOC is → A5-02 Netdata install → A5-03 Read one chart
  → A5-04 Uptime Kuma → A5-05 Status page stays at home
  → A5-06 DNS log, with consent
  → A5-07 Wazuh hardware gate → A5-08 Install, if the gate passed → A5-09 One alert
        |
        v
A6-01 Local LLM idea → A6-02 Privacy rules
  → A6-03 Ollama, or a clean stop → A6-04 Label fake alerts
  → A6-05 Paper digest → A6-06 One test message
  → A6-07 Weird login → A6-08 Missing phone → A6-09 Locked files
  → A6-10 Exam briefing
        |
        v
Exam: 40 drawn questions + 3 parent-signed missions

Adult only, off the kids' roadmap, linked from the parent guide:
  ISO sidebar (after Arc 6 exists, so the map has something to point at)
```

A later post may name an earlier idea. It may not be the place that idea is taught. Side quests are optional and each one explains the words it uses, so a reader who skips them still meets those words again on the main path (Linux, boot, and disk image return in A3-02; RAM, CPU, disk space, and 64-bit return in A3-01).

---

## 3. Arc-by-arc plan

Post rank is the difficulty of that post (Cadet 10, Officer 15, Chief 20). It is not the reader's current badge.

Hardware cell: `1` old PC, `2` Pi, `3` free VPS, `4` paid VPS. "Not used" means that slot is the wrong tool for this post, and the steps do not send the reader there.

### Arc 1. Become the CFSO

**Goal.** Build the family habits that every later arc trusts: unique passphrases in a parent-owned vault, a second lock, a skeptical inbox, updates, a 3-2-1 copy that has been restored once, a sealed envelope, and physical locks, including where the router sits and how an old gadget leaves the house.

**Rank level of the arc.** Cadet.

**Needs.** A parent in the room. No new accounts before A1-03. No router login in this arc.

| # | Post title (fun, kid-friendly) | Part | Rank level | Time | Cost (EUR) | Hardware path (old PC / Pi / free VPS / paid VPS) | Mission (real-world task) | Pts (base + bonus) | Cumulative pts | Prerequisite posts | New appendix terms |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A1-01 | Your CFSO Passport | 1 of 1 | Cadet | 10 min | 0 | 1 Family computer or paper · 2 not used · 3 not used · 4 not used | Read the co-pilot rule aloud, write "Cadet" on a paper passport, and have a parent sign it. The name stays on paper. | 25 (10+5+5+5) | 25 · Cadet rank card | None | CFSO, co-pilot, rank, points, mission, quiz, parent check, certificate, local storage |
| A1-02 | Passwords That Don't Suck | 1 of 1 | Cadet | 10 min | 0 | 1 Family computer or paper · 2 not used · 3 not used · 4 not used | Write the three passphrase rules on paper and, with a parent, mark yes or no to "we reuse a password" without saying any password out loud. | 25 (10+5+5+5) | 50 | A1-01 | password, passphrase, account |
| A1-03 | The Family Vault | 1 of 2 | Cadet | 15 min | 0 | 1 Family computer or phone · 2 not used · 3 not used · 4 not used | A parent creates the vault and opens it once. The kid can see that it opens. The kid does not leave the room as the only person who knows the master password. | 25 (10+5+5+5) | 75 | A1-02 | password manager, vault, master password |
| A1-04 | Three Keys Move In | 2 of 2 | Cadet | 15 min | 0 | 1 Family computer or phone · 2 not used · 3 not used · 4 not used | With a parent, save three kid or non-critical logins. Prove one new key works. Do not practice on a parent's bank or main email. | 25 (10+5+5+5) | 100 | A1-03 | username, login |
| A1-05 | The Second Lock | 1 of 1 | Cadet | 15 min | 0 | 1 Family phone plus the vault · 2 not used · 3 not used · 4 not used | Turn on an authenticator-app second lock for the vault or a parent email. Write recovery codes on paper before the page closes. | 25 (10+5+5+5) | 125 | A1-04 | two-factor authentication, authenticator app, recovery code, SMS |
| A1-06 | Tap Instead of Type | 1 of 1 | Cadet | 10 min | 0 | 1 Family phone or computer · 2 not used · 3 not used · 4 not used | Add one passkey on a kid or non-critical account, or write a note when the site has no passkey switch. Keep the old password until the tap works. | 25 (10+5+5+5) | 150 | A1-05 | passkey |
| A1-07 | Mailbox Rules | 1 of 1 | Cadet | 10 min | 0 | 1 Family computer or phone · 2 not used · 3 not used · 4 not used | Point to the sender, the subject, and one attachment or link in a real email. Do not open the attachment or the link. | 25 (10+5+5+5) | 175 | A1-01 | email, inbox, attachment, link, sender |
| A1-08 | Phish Food | 1 of 1 | Cadet | 15 min | 0 | 1 Paper printout of the lesson's fake mail · 2 not used · 3 not used · 4 not used | Label four pretend messages and tell a parent one clue. The examples are fiction. Do not open a real strange letter to test it. | 25 (10+5+5+5) | 200 | A1-07 | phishing |
| A1-09 | Update O'Clock | 1 of 1 | Cadet | 10 min | 0 | 1 One family phone or computer · 2 not used · 3 not used · 4 not used | Show a parent the update screen on one device. Install waiting updates only if the parent agrees and the device is plugged in. | 25 (10+5+5+5) | 225 | A1-01 | update, software, operating system |
| A1-10 | Social Street Smarts | 1 of 1 | Cadet | 10 min | 0 | 1 Family phone · 2 not used · 3 not used · 4 not used | With a parent, tighten one real privacy setting, or write "no social account yet" and the one setting you will check on day one. | 25 (10+5+5+5) | 250 | A1-08, A1-09 | social network, profile, privacy setting, location sharing |
| A1-11 | Three Copies, Two Kinds, One Far Away | 1 of 1 | Cadet | 15 min | 0 | 1 Family computer plus a spare disk already owned · 2 not used · 3 not used · 4 not used | Copy one chosen folder to a second kind of storage and open one file from that copy. A parent picks where the far copy will live later. | 25 (10+5+5+5) | 275 | A1-01 | backup, 3-2-1 rule |
| A1-12 | The Restore Drill | 1 of 1 | Cadet | 10 min | 0 | 1 Same computer and spare copy as A1-11 · 2 not used · 3 not used · 4 not used | Hide a practice copy of one file (never the only copy) and put it back from the spare. A parent watches the file open. | 35 (10+5+5+5+10) | 310 | A1-11 | restore |
| A1-13 | The Break-Glass Envelope | 1 of 1 | Cadet | 10 min | 0 | 1 Paper, envelope, pen, clear tape · 2 not used · 3 not used · 4 not used | Seal recovery codes and the "where the spare disk lives" note in an envelope. A parent stores it. No photo of the paper. | 25 (10+5+5+5) | 335 | A1-05, A1-12 | break-glass envelope, break-glass access |
| A1-14 | Locks You Can Touch | 1 of 1 | Cadet | 10 min | 0 | 1 Family phone or computer · 2 not used · 3 not used · 4 not used | Turn on a screen lock, lock the screen, and unlock it with a parent watching. Name the door that already locks when you leave. | 25 (10+5+5+5) | 360 | A1-01 | screen lock, physical security |
| A1-15 | Lock the Disk | 1 of 1 | Cadet | 15 min | 0 | 1 Family computer · 2 not used · 3 not used · 4 not used | Read the disk-encryption status aloud. If the switch is a single setting and the parent agrees, turn it on and put the unlock note in the envelope. If encryption would take hours, the win is the status plus a date on the envelope. The computer must still boot when you stop. | 25 (10+5+5+5) | 385 | A1-13, A1-14 | disk encryption, recovery key, screen lock, encryption |
| A1-16 | The Lost-Phone Plan (the Lost-Device Plan) | 1 of 1 | Cadet | 15 min | 0 | 1 Any family gadget, looked at, not wiped · 2 not used · 3 not used · 4 not used | Write one paper plan for any lost, stolen, sold, or thrown-away gadget, put it in the envelope, deregister one old device, and agree on the zero-shame rule. | 25 (10+5+5+5) | 410 | A1-13, A1-14 | lost-device plan, device finder, remote lock, deregister, serial number, IMEI, activation lock, factory reset, e-waste |
| A1-17 | The Box Lives Here | 1 of 1 | Cadet | 15–20 min | 0 | 1 Paper home map of every gadget · 2 not used · 3 not used · 4 not used | Draw the home map, stamp every gadget with a CPU, update the Family Device Inventory list, write one guest rule, and keep the map offline. Move the box only with a parent. | 25 (10+5+5+5) | 435 | A1-14, SQ Fort Roll Call | router, CPU, asset inventory, guest network, firmware |
| A1-18 | Goodbye, Old Gadget | 1 of 1 | Cadet | 15 min | 0 | 1 A device the family is already retiring, or paper if there is none · 2 not used · 3 not used · 4 not used | Delete the online account, wipe only after a spare file opens, cross the gadget off the inventory, and recycle it through an official e-waste route. | 25 (10+5+5+5) | 460 | A1-12, A1-13, A1-17 | factory reset, user deletion, right to erasure, e-waste, ESG, asset inventory |
| A1-19 | The Cadet Master Checklist | 1 of 1 | Cadet | 15 min | 0 | 1 Paper or the printable page · 2 not used · 3 not used · 4 not used | Explain all eighteen Arc 1 habits, review any gap, and print the master checklist. | 25 (10+5+5+5) | 485 | A1-01 to A1-18 | co-pilot, break-glass envelope |
| A1-20 | The Cadet CFSO Exam | 1 of 1 | Cadet | 15–20 min | 0 | 1 Browser, no account · 2 not used · 3 not used · 4 not used | Pass at least 12 of 15 scenario questions. A miss lists the lesson to review, and a retake reshuffles the choices. | 25 (10+5+5+5) | 510 · Officer | A1-01 to A1-19 | exam, pass mark |

Arc 1 ends at **510**. A spare disk or a paid vault plan can cost money. The written path spends EUR 0 with gear the family already has. **VERIFY before publishing:** the free password manager used as the example (Bitwarden is the intended example because a free vault exists and the app is open source; confirm what the free vault includes, and whether a family organization is free); passkey clicks for the one site the parent picked; the phone maker's lost-device page; disk-encryption steps for the one operating system in the house.

### Arc 2. The streets under the house

**Goal.** Give just enough network language to make later builds feel like the same story: the router is the post office, an IP address is a house number, a subnet is a street, a port is an apartment door, the firewall is a door with a guest list, and DNS is the phone book. Change only the Wi-Fi password and, if the router has it, a guest network.

**Rank level of the arc.** Cadet for looking, Officer for the two posts that change the router.

| # | Post title (fun, kid-friendly) | Part | Rank level | Time | Cost (EUR) | Hardware path (old PC / Pi / free VPS / paid VPS) | Mission (real-world task) | Pts (base + bonus) | Cumulative pts | Prerequisite posts | New appendix terms |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A2-01 | Welcome to Internet City | 1 of 1 | Cadet | 15 min | 0 | 1 Look at the home box · 2 not used · 3 not used · 4 not used | Draw the 4-stop Internet City map, tag L1, L2, L3, and L8 on it, and pass the quick check. Do not unplug a cable or press a reset button. | 25 (10+5+5+5) | 485 | Arc 1 complete | ISP, modem, router, internet, OSI model, Layer 8, HTTPS, DNS, TLS, port, TCP, UDP, IP address, NAT, subnet, Wi-Fi, Ethernet, MAC address |
| A2-02 | House Numbers | 1 of 1 | Cadet | 10 min | 0 | 1 Family computer settings screen · 2 not used · 3 not used · 4 not used | Read your device's private IP and the router's gateway on screen, write the router number on paper for the family folder, and keep the public IP off chats and screenshots. Examples stay on the documentation ranges. | 25 (10+5+5+5) | 510 | A2-01 | IP address, private address, public address, default gateway, IPv6 |
| A2-03 | Your Street | 1 of 1 | Cadet | 10 min | 0 | 1 Paper · 2 not used · 3 not used · 4 not used | Read three private IPs, split each into a street name and a house number, and draw the home subnet on paper. Keep the real street name on the paper, not in the blog. | 25 (10+5+5+5) | 535 | A2-02 | subnet, subnet mask, LAN |
| A2-04 | Apartment Doors | 1 of 1 | Cadet | 10 min | 0 | 1 Paper · 2 not used · 3 not used · 4 not used | Read a building address with a door number after the colon, find the padlock for 443, write the four core doors (443 HTTPS, 80 HTTP, 53 DNS, 22 SSH) on paper, and confirm no router rule was opened or changed. | 25 (10+5+5+5) | 560 | A2-02, A2-03 | port, TCP, UDP, packet, HTTPS, DNS, SSH, port forwarding |
| A2-05 | The Doorman's List | 1 of 1 | Cadet | 15 min | 0 | 1 Family computer settings screen · 2 not used · 3 not used · 4 not used | Confirm the device is set to Automatic or Using DHCP, read its IP address and MAC nameplate side by side, and explain why a fake doorman or a lying neighbor must first be on your street. Type no address. | 25 (10+5+5+5) | 585 | A2-02, A2-03, A2-04 | DHCP, NAT, ARP, MAC address |
| A2-06 | The Door With a Guest List | 1 of 1 | Cadet | 10 min | 0 | 1 Family computer firewall status · 2 not used · 3 not used · 4 not used | Find the computer's firewall, confirm the switch is on or write that this device has no switch, prove one page still loads, and confirm that no router rule was opened or edited. | 25 (10+5+5+5) | 610 | A2-04, A2-05 | firewall, firewall rule, WireGuard |
| A2-07 | A New Doorbell Password | 1 of 2 | Officer | 30 min | 0 | 1 Family router, parent logged in · 2 not used · 3 not used · 4 not used | Change the Wi-Fi passphrase with a parent, reconnect one phone, and store the new passphrase in the vault. Write the old one in the envelope until every device is back. | 30 (15+5+5+5) | 640 | A1-13, A2-01, A2-06 | Wi-Fi, WPA |
| A2-08 | Guests and Gadget Street | 2 of 2 | Officer | 30 min | 0 | 1 Same router · 2 not used · 3 not used · 4 not used | Turn on a guest network if the router has one, and connect one guest device or a toy IoT device to it. If the router has no guest network, write that on the sketch and stop. The main Wi-Fi still works. | 30 (15+5+5+5) | 670 | A2-03, A2-07 | guest network, IoT |
| A2-09 | The Phone Book | 1 of 1 | Cadet | 30 min | 0 | 1 Family computer · 2 not used · 3 not used · 4 not used | Look up one public name with a parent and say which phone-book answer came back, using a documentation-range story for any address you write down. Do not change the house DNS. | 25 (10+5+5+5) | 695 | A2-02 | DNS, domain name |

Arc 2 ends at **695**. **VERIFY before publishing:** the Wi-Fi security mode the family router actually offers (WPA2 or WPA3); whether that router has a guest network; the exact settings click-path, which differs by brand, so the post shows the idea and the parent matches it to the router manual.

### Arc 3. Home defence

**Goal.** Stand up one helper in the house, old computer first and Raspberry Pi second, that can filter DNS for one device and then, if the parent says yes, for the house, with Unbound answering locally. Add a WireGuard tunnel that works on home Wi-Fi and, if the ISP allows it, from outside. Keep a private Git copy of the shape of the setup. Private keys stay in the envelope and the vault.

**Rank level of the arc.** Officer.

**Working stops.** Each part leaves the house online the way it was at the start of that part, except for the one change the part promised. Port 53 is never forwarded to the internet.

| # | Post title (fun, kid-friendly) | Part | Rank level | Time | Cost (EUR) | Hardware path (old PC / Pi / free VPS / paid VPS) | Mission (real-world task) | Pts (base + bonus) | Cumulative pts | Prerequisite posts | New appendix terms |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A3-01 | Choose Your Shield | 1 of 1 | Officer | 30 min | 0 | 1 Old PC the family already has · 2 Pi already owned · 3 not yet · 4 not yet | Write the chosen machine, its RAM, disk space, and 64-bit or not, on paper. Stop if the only copy of family photos lives on that machine. | 30 (15+5+5+5) | 725 | Arc 2 complete. Old-PC readers also do SQ-A first. | host, Raspberry Pi. RAM, CPU, disk space, 32-bit, and 64-bit are first taught in SQ-A and repeated here. |
| A3-02 | Wake the Helper | 1 of 2 | Officer | 30 min | 0 | 1 Old PC via SQ-B2 · 2 Pi, parent runs Raspberry Pi Imager · 3 not used · 4 not used | Reach a login screen on the helper and stop. No install of Pi-hole yet. Old-PC readers who have no Linux yet do SQ-B first. | 30 (15+5+5+5) | 755 | A3-01. Old PC also needs SQ-B2. | Raspberry Pi Imager. Linux, boot, and disk image are first taught in SQ-B and repeated here for the Pi path. |
| A3-03 | A Parent Holds the Keys | 2 of 2 | Officer | 30 min | 0 | 1 Same helper · 2 same helper · 3 not used · 4 not used | Create a parent admin and a kid account that is not the only admin. Install updates. Both people can log in. The kid's account cannot remove the parent. | 30 (15+5+5+5) | 785 | A3-02 | administrator, user |
| A3-04 | The Same House Number | 1 of 1 | Officer | 30 min | 0 | 1 Router plus helper · 2 same · 3 not used · 4 not used | Make a DHCP reservation so the helper keeps one private address. Reboot the helper once and read the same address back. If the router cannot reserve, stop while DHCP still works and write "we will set it in the cloud arc's notes." | 30 (15+5+5+5) | 815 | A2-05, A3-03 | static address, DHCP reservation |
| A3-05 | A Private Notebook | 1 of 2 | Officer | 30 min | 0 | 1 Helper, or the family computer if Git is easier there · 2 same · 3 not used · 4 not used | A parent creates a private repository and the kid pushes one README that contains no names, no addresses, and no keys. The parent owns the GitHub account. | 30 (15+5+5+5) | 845 | A3-03 | Git, repository, commit, GitHub |
| A3-06 | Secrets Stay Out | 2 of 2 | Officer | 30 min | 0 | 1 Same machine as A3-05 · 2 same · 3 not used · 4 not used | Add an ignore rule, clone the repo into a second folder, and show that a test secret file did not travel. Delete the test secret. | 30 (15+5+5+5) | 875 | A3-05 | private repository, secret, clone, ignore file |
| A3-07 | Pi-hole Moves In | 1 of 3 | Officer | 30 min | 0 | 1 Old PC · 2 Pi · 3 not used · 4 not used | Install Pi-hole and open its admin page from another device on the home street. The house DNS is unchanged. The admin password goes in the vault, not the repo. | 30 (15+5+5+5) | 905 | A2-09, A3-04, A3-06 | Pi-hole, blocklist |
| A3-08 | One Phone Tries the Filter | 2 of 3 | Officer | 30 min | 0 | 1 Same · 2 same · 3 not used · 4 not used | Point one test device at the helper's DNS. Load one ordinary site and find that lookup in the Pi-hole log. Other devices still use the router. | 30 (15+5+5+5) | 935 | A3-07 | DNS server |
| A3-09 | Unbound Answers Quietly | 3 of 3 | Officer | 30 min | 0 | 1 Same · 2 same · 3 not used · 4 not used | Pi-hole asks Unbound on the helper, not a stranger's resolver, for the test device. The test device still loads a page. Port 53 is not forwarded. | 30 (15+5+5+5) | 965 | A3-08 | Unbound, resolver |
| A3-10 | The Whole House, With a Way Back | 1 of 1 | Officer | 30 min | 0 | 1 Router DNS setting · 2 same · 3 not used · 4 not used | Write the current DNS in the envelope, switch the router to the helper, load a page, then switch one device back to prove the undo. If the parent says no, the win is the one-device setup from A3-08, left running. | 30 (15+5+5+5) | 995 | A3-09, A1-13 | rollback |
| A3-11 | A Tunnel in the House | 1 of 2 | Officer | 30 min | 0 | 1 Helper plus a phone on home Wi-Fi · 2 same · 3 not used · 4 not used | Bring up WireGuard and connect the phone while it is still on home Wi-Fi. No port forward yet. The private key goes in the vault and the envelope, never in Git. | 30 (15+5+5+5) | 1025 | A2-04, A2-06, A3-06 | WireGuard, VPN, tunnel, peer, private key, public key |
| A3-12 | Knock From Outside | 2 of 2 | Officer | 30 min | 0 | 1 Same, phone on mobile data · 2 same · 3 not this post · 4 not this post | Forward only the WireGuard port and connect from mobile data. If that fails because of CGNAT, write "CGNAT" on the sketch and leave the tunnel working at home. That stop is success. Do not forward port 53. | 30 (15+5+5+5) | 1055 | A2-05, A3-11 | port forward, CGNAT |
| A3-13 | Save the Shape, Not the Secrets | 1 of 1 | Officer | 30 min | 0 | 1 Helper · 2 same · 3 not used · 4 not used | Commit a sanitized config (placeholders instead of keys and instead of the real prefix) and pull it back from the private repo. Show a parent that a search of the repo does not find the private key. | 30 (15+5+5+5) | 1085 · Chief | A3-06, A3-09, A3-12 | template, script |

Arc 3 ends at **1,085**. Checked 2026-12-09 against the projects' own pages: Pi-hole prerequisites are 512 MB RAM, 2 GB free disk, 4 GB recommended, and a DHCP reservation is enough; the install page still offers a download-first installer beside the one-step pipe; the Unbound guide tests root servers first and then uses 127.0.0.1#5335; WireGuard's quick start example listen port is 51820 and its protocol page describes UDP; RFC 6598 shared space is 100.64.0.0/10. Lessons point at those pages and do not paste the commands. Imager clicks and a clean-machine run are still not tested here. A Pi the family must buy is not EUR 0. Do not publish a shelf price until it is checked, and prefer the old PC.

### Arc 4. A free room far away

**Goal.** Put the same tunnel and the same DNS filter on a free VPS, reachable only through WireGuard, with a budget alarm set before the virtual machine exists, SSH keys instead of a password, a cloud guest list, and Fail2ban. AWS is a six-month lab sign, not the family's home. The last post practices leaving.

**Rank level of the arc.** Officer for choosing and signing up. Chief from the first remote login onward, except the AWS sign, which is a reading-and-calendar post.

**Card rule.** A parent approves any payment card. The kid does not type it. Budget alert first, virtual machine second.

| # | Post title (fun, kid-friendly) | Part | Rank level | Time | Cost (EUR) | Hardware path (old PC / Pi / free VPS / paid VPS) | Mission (real-world task) | Pts (base + bonus) | Cumulative pts | Prerequisite posts | New appendix terms |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A4-01 | A Tiny Room Far Away | 1 of 1 | Officer | 30 min | 0 | 1 Paper · 2 paper · 3 named, not created · 4 named, not created | Sketch home helper and a far room, and say which one holds the family's photos (the home backup, not the VPS). | 30 (15+5+5+5) | 1115 | A3-13 | VPS, cloud |
| A4-02 | Three Free Doors | 1 of 1 | Officer | 30 min | 0 | 1 A parent reads official pages on the family computer · 2 same · 3 compare Oracle Always Free, then GCP free e2-micro; AWS is the lab door only · 4 skip | Write the chosen door and one limit the parent read on the official page today. Create no account. | 30 (15+5+5+5) | 1145 | A4-01 | free tier, trial |
| A4-03 | Alarm Bell Before the Computer | 1 of 1 | Officer | 30 min | 0 | 1 Family computer, parent account · 2 not the server · 3 account plus budget alert, no VM yet · 4 do not pick a paid plan in this post | A parent sets a budget alert and shows the kid the alert screen. No virtual machine exists when you stop. | 30 (15+5+5+5) | 1175 | A4-02 | budget alert, payment card, billing |
| A4-04 | A Key That Is Not a Password | 1 of 2 | Officer | 30 min | 0 | 1 Make the key pair on the old PC or helper · 2 or on the Pi · 3 no server yet · 4 not used | Create an SSH key pair. The public key may sit in the private repo. The private key goes in the parent vault and the envelope. | 30 (15+5+5+5) | 1205 | A3-11, A4-03 | SSH, SSH key, key pair |
| A4-05 | Step Into the Room | 2 of 2 | Chief | 30 min | 0 | 1 Old PC is the client · 2 Pi can be the client · 3 create one free VM · 4 paid VM only if 3 is impossible, with the cost box | Log in with the key, turn off password login, and log in a second time to prove the key works. Provider web console login goes in the envelope before password login is turned off. | 35 (20+5+5+5) | 1240 | A4-04 | virtual machine |
| A4-06 | The Cloud Door's Guest List | 1 of 1 | Chief | 30 min | 0 | 1 Client · 2 client · 3 cloud firewall · 4 same idea if they landed on a paid VPS | Leave SSH as the only open door, limited the way the provider allows (home address button, not a number typed into the blog). Confirm the parent can still open the web console. | 35 (20+5+5+5) | 1275 | A2-06, A4-05 | cloud firewall |
| A4-07 | The Bouncer | 1 of 1 | Chief | 30 min | 0 | 1 Client · 2 client · 3 Fail2ban on the VPS · 4 same | Show Fail2ban running. Do not lock the account on purpose. The undo is the provider console from A4-05. | 35 (20+5+5+5) | 1310 | A4-06 | Fail2ban, brute force |
| A4-08 | Move the Tunnel | 1 of 3 | Chief | 30 min | 0 | 1 Phone plus old PC as client · 2 or Pi as client · 3 WireGuard on the VPS · 4 same | Connect the phone to the VPS tunnel. Nothing else is listening. DNS port stays closed. | 35 (20+5+5+5) | 1345 | A3-12, A4-06 | — |
| A4-09 | The Phone Book Through the Tunnel | 2 of 3 | Chief | 30 min | 0 | 1 Client · 2 client · 3 Pi-hole and Unbound on the VPS, bound to the tunnel address · 4 same | From the phone, on the tunnel, load a page through the VPS Pi-hole. From off the tunnel, the phone still uses some other DNS and the VPS does not answer DNS. | 35 (20+5+5+5) | 1380 | A3-09, A4-08 | listen address, open resolver |
| A4-10 | Prove the Book Is Not on the Street | 3 of 3 | Chief | 30 min | 0 | 1 Client · 2 client · 3 read the cloud firewall page · 4 same | A parent reads the firewall page with you and you both point at "DNS is not allowed from the internet." Update the sanitized Git template. Do not run a scan against anybody else's machine. | 35 (20+5+5+5) | 1415 | A4-09, A3-13 | — |
| A4-11 | The Six-Month Lab Sign | 1 of 1 | Officer | 30 min | 0 | 1 Family computer · 2 not used · 3 no AWS VM required · 4 not used | Put a dated note in the envelope: AWS is a lab, not the home of the family DNS. If a parent already opened AWS, the mission includes a calendar date to delete the lab. | 30 (15+5+5+5) | 1445 | A4-03 | — |
| A4-12 | The Move-Out Drill | 1 of 1 | Chief | 30 min | 0 | 1 Old PC can hold the restored shape · 2 Pi can · 3 export from the free VPS if you have one · 4 include cancel steps if money is involved | Follow the sanitized repo and a restore script far enough to see the shape come back on a machine you already control, or, if there is no VPS, do the same with the home helper's template. Write the "free tier ended" steps on one page in the private repo. | 35 (20+5+5+5) | 1480 | A3-13, A4-03. A4-10 if a VPS exists. | move-out plan, export |

Arc 4 ends at **1,480**. Checked 2026-12-09: Oracle Always Free lists the AMD micro shape at 1 GB of memory and an Arm allowance of 2 OCPUs and 12 GB, and the FAQ says most new accounts need a card for identity, not as a charge unless the account is upgraded. GCP's free tier lists one e2-micro in us-west1, us-central1, or us-east1, and the network pricing page lists 0.005 USD per hour for an in-use external IPv4 on a standard VM after one free hour per month. AWS's free plan page says the account closes six months after opening or when the credits run out, and it is not charged unless it becomes a Paid plan. Fail2ban's Debian package name is fail2ban. Lessons point at those pages. A paid monthly EUR figure is still written only after a parent reads it on the provider's own page.

### Arc 5. A small night watch

**Goal.** Show what a SOC is with three free tools, cheapest machine first. Netdata and Uptime Kuma stay on the home network. DNS logs are read only with the family knowing. Wazuh is the advanced track: about 8 GiB RAM, an old PC or an Oracle Arm VM only if the current free shape is that big, never a Pi and never a 1 GB VM.

**Rank level of the arc.** Chief.

| # | Post title (fun, kid-friendly) | Part | Rank level | Time | Cost (EUR) | Hardware path (old PC / Pi / free VPS / paid VPS) | Mission (real-world task) | Pts (base + bonus) | Cumulative pts | Prerequisite posts | New appendix terms |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A5-01 | The Night Watch | 1 of 1 | Chief | 30 min | 0 | 1 Paper · 2 paper · 3 paper · 4 paper | Write three sentences a family alert is allowed to cause: ignore, check with a parent, act with a parent. No software yet. | 35 (20+5+5+5) | 1515 | A4-12 | SOC, alert, log |
| A5-02 | The Helper's Heartbeat | 1 of 2 | Chief | 30 min | 0 | 1 Netdata on the old PC or home helper · 2 Pi if the current Netdata docs allow this board · 3 VPS only on the tunnel, not a public page · 4 paid VPS last | Open the Netdata page from another home device. A phone on mobile data, off the tunnel, must not reach it. | 35 (20+5+5+5) | 1550 | A3-03, A5-01. A4-06 if you put it on the VPS. | Netdata, metric, dashboard |
| A5-03 | Read the Heartbeat | 2 of 2 | Chief | 30 min | 0 | 1 Same dashboard · 2 same · 3 same · 4 same | Show a parent one chart and say what would make you call them (disk filling up, or the helper offline). Change nothing. | 35 (20+5+5+5) | 1585 | A5-02 | — |
| A5-04 | Is It Awake? | 1 of 2 | Chief | 30 min | 0 | 1 Uptime Kuma on the home helper · 2 Pi if it fits · 3 on the VPS, tunnel only · 4 paid last | Add one check for the Pi-hole host. See it go green. No public status page. | 35 (20+5+5+5) | 1620 | A5-01, A3-07 | Uptime Kuma, monitor, uptime |
| A5-05 | A Status Page That Stays Home | 2 of 2 | Chief | 30 min | 0 | 1 Same · 2 same · 3 same · 4 same | Open the status page on the home street and fail to open it from mobile data with the tunnel off. | 35 (20+5+5+5) | 1655 | A5-04 | status page |
| A5-06 | What the Phone Book Remembered | 1 of 1 | Chief | 30 min | 0 | 1 Read the log on the helper · 2 or the Pi · 3 or the VPS, through the tunnel · 4 same | With everyone at home told, find one known device in the DNS log and explain one line. The sample line in the post uses a fake name, not a family name. | 35 (20+5+5+5) | 1690 | A3-08, A5-01 | dnsmasq, consent |
| A5-07 | The Heavy Watch Looks at the Door | 1 of 3 | Chief | 30 min | 0 | 1 Old PC only if it has about 8 GiB RAM, 4 cores, 50 GB disk, 64-bit · 2 Pi: stop, do not install · 3 Oracle Arm VM only if VERIFY shows at least 8 GiB · 4 paid only with the cost box. Never a 1 GB VM. | Write "fits" or "does not fit" on paper. If it does not fit, Netdata remains the watch and this is a finished post. | 35 (20+5+5+5) | 1725 | A5-02, A3-01, SQ-A | Wazuh, agent |
| A5-08 | The Heavy Watch Wakes Up | 2 of 3 | Chief | 30 min | 0 | 1 Same machine that passed A5-07 · 2 not used · 3 only the VM that passed · 4 only if A5-07 passed | Open the Wazuh page on the home street or through the tunnel. It is not open to the internet. If A5-07 failed, this post is a guided re-read of the gate, and the mission is explaining why you stopped. | 35 (20+5+5+5) | 1760 | A5-07 | service |
| A5-09 | One Alert, Explained | 3 of 3 | Chief | 30 min | 0 | 1 One test agent on a second old computer if you have one · 2 do not put the agent requirement on a tiny Pi unless VERIFY says the agent fits · 3 agent through the tunnel · 4 same | Read one alert aloud and put it in Ignore, Check, or Act. Take no blocking action. If you have no second machine, the mission is labeling a sample alert printed in the post. | 35 (20+5+5+5) | 1795 | A5-08, A5-01 | false positive |

Arc 5 ends at **1,795**. Checked 2026-12-09: Netdata's local dashboard is port 19999, and its resource page says about 200 MB of memory and about 4 GiB of disk for a typical agent. Uptime Kuma's install page uses port 3001, and uptimekuma.co is not the official site. Pi-hole's query log is the web page; the engine is pihole-FTL with an embedded dnsmasq. Wazuh's quickstart table for 1 to 25 agents is 4 vCPU, 8 GiB, and 50 GB, 64-bit only, on the operating systems that page lists. The free Oracle Arm allowance is 2 OCPUs, so it does not fit that table.

### Arc 6. A parrot that reads, and Incident Day

**Goal.** Let a local model suggest Ignore, Check, or Act on fake alerts. Privacy rules come before any install. A daily note can be paper, then one test message on Signal or Telegram from a parent-owned bot. Humans approve every action. Incident Day runs a compromised account, a lost phone, and ransomware as drills, using the Arc 1 envelope and the restore drill. No real malware.

**Rank level of the arc.** Chief, then a Cadet-level exam briefing.

| # | Post title (fun, kid-friendly) | Part | Rank level | Time | Cost (EUR) | Hardware path (old PC / Pi / free VPS / paid VPS) | Mission (real-world task) | Pts (base + bonus) | Cumulative pts | Prerequisite posts | New appendix terms |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A6-01 | A Parrot That Reads Alerts | 1 of 1 | Chief | 30 min | 0 | 1 Paper · 2 paper · 3 paper · 4 paper | Explain to a parent, without a computer, why the parrot suggests and the human decides. | 35 (20+5+5+5) | 1830 | A5-01 | LLM, model, Ollama |
| A6-02 | Family Rules for Robot Helpers | 1 of 1 | Chief | 30 min | 0 | 1 Paper on the fridge · 2 not used · 3 not used · 4 not used | Sign a family rule sheet: no family logs to a third-party model unless a parent redacts them first; the default is the local model or paper. | 35 (20+5+5+5) | 1865 | A6-01 | privacy, third party, redact |
| A6-03 | The Parrot Moves In | 1 of 2 | Chief | 30 min | 0 | 1 Old PC if the chosen model's RAM fits · 2 Pi only if VERIFY says that model fits · 3 a free VM only if VERIFY shows enough RAM and the model stays private · 4 paid last, with the cost box | Install Ollama and complete one hello prompt that contains no family data. If the machine is too small, write "paper parrot" and stop. That stop is success. | 35 (20+5+5+5) | 1900 | A6-02, A3-01 | — |
| A6-04 | Ignore, Check, or Act | 2 of 2 | Chief | 30 min | 0 | 1 Local model or paper · 2 same · 3 same · 4 same | Label three fake alerts from the post. If the model is installed, the prompt is those fake lines only. Show the labels to a parent. | 35 (20+5+5+5) | 1935 | A6-03 | triage, label |
| A6-05 | The Paper Digest | 1 of 1 | Chief | 30 min | 0 | 1 Paper · 2 not used · 3 not used · 4 not used | Fill today's digest by hand: one green line, one thing to check, zero family names. Put the blank template in the private repo. | 35 (20+5+5+5) | 1970 | A6-04, A5-03 | digest |
| A6-06 | One Test Message | 1 of 1 | Chief | 30 min | 0 | 1 A parent phone · 2 not the server · 3 bot hosted only if it stays inside the tunnel or on a parent account · 4 not used | Send one message that says "test alert: CHECK — fake example." A parent receives it. No raw DNS log in the message. | 35 (20+5+5+5) | 2005 | A6-02, A6-05 | bot, Signal, Telegram |
| A6-07 | Incident Day: The Weird Login | 1 of 3 | Chief | 30 min | 0 | 1 A practice account the parent created, or a tabletop script · 2 not used · 3 not used · 4 not used | Change the practice account's password from the vault, turn on or confirm 2FA, and sign out other sessions. Do not practice on the family's only email. | 35 (20+5+5+5) | 2040 | A1-05, A1-08, A1-13, A6-04 | incident, compromised account, session |
| A6-08 | Incident Day: The Missing Phone | 2 of 3 | Chief | 30 min | 0 | 1 The paper plan from A1-16 · 2 not used · 3 not used · 4 not used | Walk the lost-phone plan with a parent using a spare phone or a tabletop. End with the phone still recoverable from the envelope. | 35 (20+5+5+5) | 2075 | A1-16, A6-07 | — |
| A6-09 | Incident Day: The Locked Files | 3 of 3 | Chief | 30 min | 0 | 1 The spare copy from A1-11 · 2 not used · 3 not used · 4 not used | Restore one practice file from the off-machine copy and say, out loud, that the family does not pay a stranger for files. No malware file, no download. | 35 (20+5+5+5) | 2110 | A1-12, A6-08 | ransomware |
| A6-10 | How the Exam Works | 1 of 1 | Cadet | 30 min | 0 | 1 Paper · 2 not used · 3 not used · 4 not used | Read the pass mark and the three missions aloud. A parent agrees to be the examiner. A child does not create the account. | 25 (10+5+5+5) | 2135 | Arc 6 posts A6-01 through A6-09, plus the arcs they drill | exam, question bank, pass mark |

Main path ends at **2,135**. Checked 2026-12-09: Ollama's download page offers a local install and also cloud models whose names end in :cloud. This course stays local, and a model is named only after a parent reads that model's library page. Signal's support page describes one official one-way chat, not a family bot. Telegram's BotFather page is the official way to create a bot, and the paper digest remains a finished delivery. The exam stays closed until the bank has at least 80 questions. The pass mark is 32 of 40, plus the three parent missions.

### Adult sidebar (not a kids' post, not in the totals)

**CFSO meets ISO 27001.** One parent-guide page, published after A6-10. It maps the course to control themes: access (Arc 1 vault and 2FA), backups (A1-11, A1-12, A1-13), physical security and disposal (A1-14 through A1-18), network doors (Arc 2 and the firewalls in Arcs 3 and 4), configuration copies (A3-13), supplier and leaving (Arc 4), monitoring (Arc 5), incident and privacy (Arc 6). New terms, adult page only: ISO 27001, control, policy. Points: 0. It is not on the kids' roadmap.

---

## 4. Side quests

Same columns. Side-quest cumulative is sticker points only. Add them on top of the main path. They do not move the Officer or Chief line (section 5).

Each one is linked from every later "old computer" step. SQ-C is also linked from the site footer as the optional "how this blog was built" path.

| # | Post title (fun, kid-friendly) | Part | Rank level | Time | Cost (EUR) | Hardware path (old PC / Pi / free VPS / paid VPS) | Mission (real-world task) | Pts (base + bonus) | Cumulative pts | Prerequisite posts | New appendix terms |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SQ-A | Does This Computer Fit? | 1 of 1 | Cadet | 30 min | 0 | 1 The old PC you might reuse · 2 you may read a Pi's printed spec the same way · 3 not used · 4 not used | Write RAM, free disk space, and 32-bit or 64-bit on paper. Do not post the numbers. | 35 (10+5+5+5+10) | 35 stickers | A1-01. Do this before any old-PC install. | RAM, CPU, disk space, 32-bit, 64-bit |
| SQ-B1 | The USB Menu | 1 of 2 | Officer | 30 min | 0 | 1 A USB stick you may erase, 8 GB or larger · 2 not how a Pi is flashed · 3 not used · 4 not used | A parent builds a Ventoy stick and copies one Linux disk image onto it. The kid reads the device name and size aloud before the erase. The stick shows its menu, or you stop before reboot if this is the only family PC. | 40 (15+5+5+5+10) | 75 stickers | SQ-A, A1-11 | Ventoy, disk image |
| SQ-B2 | Boot the Old Computer | 2 of 2 | Officer | 30 min | 0 | 1 The old computer, not the disk that holds the only family photos · 2 not used · 3 not used · 4 not used | Boot the USB from the boot menu and reach a Linux login on the old computer, or stop at a Secure Boot message with the original system still booting. A parent clicks any install step. | 40 (15+5+5+5+10) | 115 stickers | SQ-B1 | boot, Linux, Secure Boot |
| SQ-C1 | A Public Notebook | 1 of 3 | Officer | 30 min | 0 | 1 Any family computer · 2 possible · 3 not used · 4 not used | Make one commit to a repository a parent owns. If the repo is public, the commit is a README with no secrets. This post teaches Git again so it stands alone. | 40 (15+5+5+5+10) | 155 stickers | None required. If Arc 3 is underway, do A3-06 first. | — (Git, repository, commit, GitHub, secret, and ignore file are taught here again; first catalogue post for those words is A3-05 / A3-06) |
| SQ-C2 | The Blog on the Desk | 2 of 3 | Officer | 30 min | 0 | 1 Family computer · 2 a Pi is a tight fit, VERIFY · 3 not used · 4 not used | Serve the site on this computer and load the home page in a browser. Nothing is public yet. | 40 (15+5+5+5+10) | 195 stickers | SQ-C1 | Jekyll, Markdown |
| SQ-C3 | The Blog Lights Up | 3 of 3 | Officer | 30 min | 0 | 1 Family computer · 2 same caution · 3 GitHub Pages is the host, not a VPS you rent · 4 not used | A parent turns on GitHub Pages and the kid opens the public URL. Search the repo for the word "key" and for a documentation address before you celebrate. | 40 (15+5+5+5+10) | 235 stickers | SQ-C2 | GitHub Pages |

Extra optional stickers outside this table, with no rank effect and no place in the 2,370 total: Doorbell Dash (`/side-quests/port-game/`), Code Breaker (`/side-quests/encryption-basics/code-breaker/`), and Bouncer's Rulebook (`/side-quests/firewall-rulebook/`).

Side quests add **235** maximum points. **VERIFY before publishing:** Ventoy's current download page and Secure Boot notes; the Linux image's own download page (no random mirror); Jekyll and GitHub Pages steps against the current Pages docs. A new USB stick costs money a parent approves. **VERIFY before publishing** any price.

---

## 5. Rank milestones

| Badge | Threshold this course uses | Post that awards it | What the reader has just proved |
| --- | --- | --- | --- |
| Cadet | 0 points to hold the rank. The Cadet rank card is awarded at the end of A1-01 (25 on the meter) so it marks a signed passport, not an empty browser. | A1-01 Your CFSO Passport | Co-pilot rule, said aloud, parent signature on paper. |
| Officer | **510** main-path points | A1-20 The Cadet CFSO Exam | Habits, a tested restore, a sealed envelope, locks, a disposal checklist, and a passed Cadet exam. The streets come next. |
| Chief | **1,135** main-path points | A3-13 Save the Shape, Not the Secrets | Home DNS filter, a tunnel or a written CGNAT stop, and a private repo with no private keys in it. |

Each of those three posts ends by printing that rank's card in the browser. The real certificate from Aumint Academy is issued when the final exam is finished. The course covers about 90% of the CISSP certificate material.

**Why 510 and 1,135, instead of 250 and 600.** The brief's thresholds do not land on a finished skill.

- 250 main-path points is the last line of **A1-10 Social Street Smarts**. The reader would become an Officer with no restore drill and no envelope.
- 600 main-path points falls inside **A2-06 The Door With a Guest List** (cumulative 610). The reader would become a Chief having never booted the helper.

510 is the last point of Arc 1. 1,135 is the last point of Arc 3. Officer means "the family habits are real." Chief means "the house defence is up and the copy of it has no secrets in Git."

**Side quests do not move those two lines.** SQ-A through SQ-B2 are worth 115 sticker points and are scheduled before A3-13. If they counted toward Chief, a reader would cross 1,135 at **A3-10** (1,045 + 115), during house DNS week, before the tunnel and before the sanitized backup. The passport still shows sticker points. A reader who does every bonus and every side quest finishes at **2,420**.

A reader who skips quizzes reaches the same posts later. The meter stores the points they actually earned. The table is the maximum.

---

## 6. Exam plan

Platform note, 2026-12-09. Arc 1 can still be read with no account, and logged-out ticks stay in that browser. A parent may register, verify an email, and pay. A child does not get a login and does not type a card. Paid chapters, the exam, and server-side ticks need that parent account and a selected nickname. The certificate wording below is current.

Unlocked by finishing A6-10. Taken in the browser. Scored on the server once the question bank has at least 80 questions. The bank in the repo starts empty, so the exam page stays closed until those questions exist.

**Question paper.** 40 multiple-choice questions drawn from a bank of at least 80 (two bank questions per exam slot, so a retake can differ). One correct answer, three distractors, kid language, no trick negatives. Every question links to the post it came from. Pass mark **80% (32 of 40)**. A retake draws a new 40. Mission signatures from a previous attempt stay valid.

| Section | Questions on the paper | Posts they come from |
| --- | --- | --- |
| Arc 1 habits, backups, physical | 10 | A1-02 through A1-18 |
| Arc 2 streets | 5 | A2-01 through A2-09 |
| Arc 3 home defence | 8 | A3-01 through A3-13, with at least two on "DNS is not open" and "keys are not in Git" |
| Arc 4 cloud and leaving | 7 | A4-02 through A4-12, with at least two on budget alerts, SSH keys, and the closed resolver |
| Arc 5 night watch | 5 | A5-01 through A5-09, including one Wazuh "this machine is too small" question |
| Arc 6 parrot and incidents | 5 | A6-02 through A6-09, including one "the human decides" question |
| Total | 40 | |

**Three practical missions,** all required, each a real action a parent watches and signs on paper. The site only stores a local checkbox, not the signature.

1. **Bring a file back.** The parent hides a practice file. The reader restores it from the spare copy made in A1-11 / drilled in A1-12 and opens it. Maps to A1-12.
2. **Show the phone book is not on the street.** The reader shows DNS working for one device and shows the router or cloud firewall page where port 53 is not open to the internet. Home-only readers use the home helper. Cloud readers also show that the path is WireGuard. Maps to A3-10 or A4-10.
3. **One incident card.** The parent draws weird login, missing phone, or locked files. The reader follows that Incident Day post using the envelope, and does not paste a family log into a third-party model. Maps to A6-07, A6-08, or A6-09.

**Certificate, after a pass.**

1. The real certificate is issued by Aumint Academy when the final exam is finished.
2. The first payment of EUR 35 opens the full course to the whole family and includes one certificate. Each extra certificate is another EUR 35.
3. Aumint Academy needs the learner's real name and a real postal address. A parent provides them. A child does not type them.

---

## 7. Appendix plan

Alphabetical. Each entry, when written, uses the appendix template: one-line definition, the series analogy if it has one, the posts that use it, then "Learn more on Wikipedia" with the article named here. Writers open that article and fix the URL. The line under the link is: "Wikipedia is written for grown-ups, so ask a parent if it gets hard."

Course-only words have no honest one-to-one article. They link to the closest article that will not teach the wrong idea, and the entry says "This is a CFSO word." Lookalikes to avoid are listed in section 9.

| Term | One-line definition | First post | Wikipedia article to open |
| --- | --- | --- | --- |
| 3-2-1 rule | Three copies, two kinds of storage, one copy somewhere else. | A1-11 | Backup |
| 32-bit | An older way for a CPU to count that cannot run the heavy watch. | SQ-A | 32-bit computing |
| 64-bit | The kind of CPU this course wants for Linux and for Wazuh. | SQ-A | 64-bit computing |
| account | A name on a service that opens when you prove who you are. | A1-02 | User (computing) |
| administrator | The user who is allowed to change the computer's important settings. A parent is one. You are not the only one. | A3-03 | Superuser |
| agent | A small watcher program that sends notes to Wazuh. | A5-07 | Software agent |
| alert | A note that something changed and a human should look. | A5-01 | Alert message |
| attachment | A file riding along with an email. | A1-07 | Email attachment |
| authenticator app | An app that shows a short code that changes, used as the second lock. | A1-05 | Authentication app — VERIFY the article title; the idea lives under Multi-factor authentication |
| backup | Another copy of files you care about, kept so a broken computer is not the end of them. | A1-11 | Backup |
| billing | The page where a company shows what it will charge. | A4-03 | Invoice |
| blocklist | A list of names Pi-hole refuses to look up. | A3-07 | Blacklist (computing) — VERIFY; Pi-hole's own word is blocklist, and the Wikipedia title may differ |
| boot | The moment a computer starts and looks for an operating system. | SQ-B2 | Booting |
| bot | A program that sends a message when something happens. A parent owns it. | A6-06 | Chatbot — VERIFY; a Telegram bot article may fit better |
| break-glass access | One deliberately slow, offline way back into an account, kept for the day every normal key is gone. | A1-13 | Disaster recovery. This is a CFSO word. |
| break-glass envelope | A sealed paper envelope a parent opens only when the family is locked out. | A1-13 | Disaster recovery. This is a CFSO word. |
| brute force | Guessing a password by trying huge numbers of them. | A4-07 | Brute-force attack |
| budget alert | A warning the cloud company sends before a bill grows. | A4-03 | No single article. Closest: Cloud computing. VERIFY. |
| certificate | A real certificate from Aumint Academy, issued after the final exam. The course covers about 90% of the CISSP certificate material. | A1-01 | Certificate. Aumint Academy needs the learner's real name and a real postal address. A parent provides them. |
| CFSO | Chief Family Security Officer: the kid who looks after the family's devices, with a parent as co-pilot. | A1-01 | Information security. This is a CFSO word. |
| CGNAT | A shared front door at the ISP, so a visitor on the internet cannot knock straight on your house. | A3-12 | Carrier-grade NAT |
| clone | A second copy of a Git repository on a computer you control. | A3-06 | Clone (computing) — VERIFY; Git documents this under Git |
| cloud | Somebody else's building, far away, where you rent a tiny room for a computer. | A4-01 | Cloud computing |
| cloud firewall | The guest list on the door of that far-away room. | A4-06 | Firewall (computing) |
| co-pilot | The parent who sits in the chair for secrets, money, and anything that could lock the family out. | A1-01 | No article. Do not link "Co-pilot" the aircraft page. This is a CFSO word. Closest honest article: Parental controls, and only if the sentence says it is not the same thing. |
| commit | A saved snapshot of files in Git, with a note about what changed. | A3-05 | Commit (version control) |
| compromised account | An account a stranger can open because they have the password or the session. | A6-07 | Data breach — VERIFY; "Account takeover" may be a better title if the article exists |
| consent | A clear yes from the people whose traffic you are about to look at. | A5-06 | Consent |
| control | In the adult page, one formal habit a security standard expects. | Adult ISO page | Security control — VERIFY the article title (Control (management) is the wrong door) |
| CPU | The chip that does the computer's thinking. | SQ-A | Central processing unit |
| dashboard | A page of charts that shows how a machine is feeling. | A5-02 | Dashboard (computing) — VERIFY; many articles are about cars or business |
| default gateway | The router's address on the house street. The door a device uses when a message has to leave the home network. | A2-02 | Default gateway |
| DHCP | The doorman that hands each device a house number for a while. | A2-05 | Dynamic Host Configuration Protocol |
| ARP | The shout down the local street that matches an IP house number to a MAC nameplate, trusting whoever answers first. | A2-05 | Address Resolution Protocol |
| DHCP reservation | A note that tells the doorman to keep giving one device the same house number. | A3-04 | Dynamic Host Configuration Protocol |
| digest | A short daily note: what looked fine, what a human should check. | A6-05 | No single article. This is a CFSO word. Closest: Log file. |
| disaster recovery testing | Testing a backup on purpose, while things are calm, so you know it will work on a bad day. | A1-12 | Disaster recovery |
| disk | The part of a computer that keeps files when the power is off. | A1-15 | Disk storage |
| disk encryption | A lock on the disk so a stolen computer does not give away its files. | A1-15 | Disk encryption |
| disk image | A file that holds a whole operating system, ready to be copied onto a disk or a USB stick. | SQ-B1 | Disk image |
| disk space | How much room for files is left on a disk. | SQ-A | Disk storage |
| DNS | The phone book that turns a name into a house number. | A2-09 | Domain Name System |
| DNS server | The computer that holds a phone book and answers lookup questions. | A3-08 | Name server |
| dnsmasq | A small program that answers DNS on a local network. VERIFY that the Pi-hole version you installed still shows this name. | A5-06 | Dnsmasq |
| domain name | The words humans type, like a shop's name, before DNS finds the house number. | A2-09 | Domain name |
| email | Messages that wait in an inbox until someone reads them. | A1-07 | Email |
| encryption | Scrambling something so only the person with the key can read it. | A1-15 | Encryption |
| Ethernet | The wired way to join a local network: a cable and the port it clicks into. | A2-01 | Ethernet |
| e-waste | Old devices that should be wiped and then recycled, not thrown in a drawer forever or sold with your files still on them. | A1-18 | Electronic waste |
| ESG | Environmental, Social, and Governance: three questions before gear leaves the house. | A1-18 | Environmental, social, and governance |
| exam | The scored check. Arc 1 has 15 questions; the final exam has 40 plus three parent missions and leads to the real Aumint Academy certificate. | A1-20, A6-10 | Exam. The course covers about 90% of the CISSP certificate material. |
| export | A copy of settings you can carry to another machine. | A4-12 | No single article. Closest: Backup. |
| factory reset | Putting a device back to the empty state it had when it was new. | A1-18 | Factory reset |
| Fail2ban | A bouncer that temporarily blocks addresses which keep guessing passwords. | A4-07 | Fail2ban |
| false positive | An alert that looks scary and turns out to be ordinary. | A5-09 | False positives and false negatives |
| firewall | A door with a guest list. Traffic not on the list does not come in. | A2-06 | Firewall (computing) |
| firewall rule | One line on that guest list: who may knock, and on which door. | A2-06 | Firewall (computing) |
| free tier | A cloud offer that costs no money until you cross a limit that can change. | A4-02 | No stable article. Closest: Cloud computing. VERIFY the provider's own page before the post states a limit. |
| Git | A tool that remembers versions of files. | A3-05 | Git |
| GitHub | A website a parent uses to hold a Git repository. | A3-05 | GitHub |
| GitHub Pages | GitHub's free way to publish a static site from a repository. | SQ-C3 | GitHub Pages |
| guest network | A separate Wi-Fi street for visitors and for gadgets you do not fully trust. | A2-08 | No single article. Closest: Wi-Fi. |
| host | A computer that runs a service for other devices. In this course it is usually the helper. | A3-01 | Host (network) |
| HTTPS | The padlocked web request: the page travels over an encrypted connection. | A2-01 | HTTPS |
| ignore file | A list of filenames Git must not save, used here to keep secrets out. | A3-06 | Git |
| incident | Something that went wrong and needs the family's written plan. | A6-07 | Incident management |
| inbox | The place new email waits. | A1-07 | Email |
| internet | A network of networks: thousands of ISPs linked together across countries and undersea cables. No single computer runs it. | A2-01 | Internet |
| IoT | Ordinary objects with a network connection: plugs, cameras, speakers. | A2-08 | Internet of things |
| IPv6 | The newer, much longer address system, written with letters and colons. It exists because the world ran out of four-number IPv4 addresses. | A2-02 | IPv6 |
| IP address | The house number of a device on a network. | A2-02 | IP address |
| ISO 27001 | An adult standard for running security as a set of habits. Not a kids' badge. | Adult ISO page | ISO/IEC 27001 |
| ISP | The company that brings the internet to the house. | A2-01 | Internet service provider |
| Jekyll | The tool that turns Markdown files into this blog on your computer. | SQ-C2 | Jekyll (software) |
| key pair | A public key you can share and a private key you must not. | A4-04 | Public-key cryptography |
| label | The word you put on an alert: Ignore, Check, or Act. | A6-04 | No article for this trio. This is a CFSO word. Closest: Alert message. |
| LAN | Local Area Network. The devices on your own street at home, talking to each other without going out to the internet. | A2-03 | LAN |
| Layer 8 | An old IT joke name for the human layer above the seven OSI layers. Not an official layer. It is the person holding the phone. | A2-01 | Layer 8 |
| link | Clickable text or a URL. In email, a parent checks it before anyone follows it. | A1-07 | Hyperlink |
| Linux | An operating system this course uses on the old computer and on the Pi. | SQ-B2 | Linux |
| listen address | The house number a service pays attention to. DNS in the cloud listens on the tunnel, not on the street. | A4-09 | No single article. Closest: Port (computer networking). |
| LLM | A large language model: software that continues text. It suggests. It does not decide. | A6-01 | Large language model |
| local storage | A small save-slot in the browser on this computer. CFSO points live here and nowhere else. | A1-01 | Web storage |
| location sharing | A phone telling an app where it is. The course turns this down unless a parent wants it on. | A1-10 | Location-based service |
| log | A written trail of events a program saw. | A5-01 | Log file |
| login | The moment an account opens because a username and a secret matched. | A1-04 | Login |
| lost-device plan | The paper steps for a missing phone: who to tell, how a parent locks it, how you prove it is yours. | A1-16 | No single article. Closest: Mobile security. |
| MAC address | The hardware name built into a network chip, used between devices on one local network. | A2-01 | MAC address |
| Markdown | A simple way to write text that becomes a web page. | SQ-C2 | Markdown |
| master password | The one password that opens the vault. A parent knows it. It is also written for the envelope, not photographed. | A1-03 | Password manager |
| metric | A number about a computer over time, such as how full the disk is. | A5-02 | Network monitoring — VERIFY; "Metric (unit)" is the wrong article |
| mission | A real task in the house, checked off only after you do it, not after you click a lesson. | A1-01 | No article. This is a CFSO word. |
| model | The file of learned patterns an LLM uses. Bigger ones need more RAM. | A6-01 | Large language model |
| modem | The box that speaks to the ISP. Sometimes it is stuck to the router in one plastic case. | A2-01 | Modem |
| monitor | A check that asks "are you awake?" and remembers the answer. | A5-04 | Network monitoring |
| move-out plan | Written steps to leave a free cloud offer before it becomes a bill, using the Git copy. | A4-12 | No article. This is a CFSO word. Closest: Backup. |
| NAT | The post office rewriting the return address so replies find your house from the wider internet. | A2-05 | Network address translation |
| Netdata | A free tool that draws live charts of a computer's health. | A5-02 | Netdata |
| Ollama | A free tool that runs a language model on a computer you control. | A6-01 | Ollama — VERIFY that a Wikipedia article exists; if it does not, link Large language model and say the product name in the entry |
| open resolver | A DNS server that answers lookups for the whole internet. This course never builds one. | A4-09 | Open resolver |
| operating system | The base software that starts the computer and runs everything else. | A1-09 | Operating system |
| OSI model | A seven-layer teaching map of the jobs a message passes through. Real networks follow TCP/IP, so this is a map for talking, not a pipe. | A2-01 | OSI model |
| packet | A small wrapped piece of network traffic. | A2-04 | Network packet |
| parent check | A parent confirming a mission was really done. Worth +5. Stored only in this browser. | A1-01 | No article. This is a CFSO word. |
| pass mark | The score that counts as a pass: 32 out of 40, plus the three missions. | A6-10 | No article. This is a CFSO word. |
| passphrase | A long password made of several words, easier to remember than a short jumble. | A1-02 | Passphrase |
| passkey | A login that uses a key stored on the device, so you do not type a password. | A1-06 | Passkey (authentication) — VERIFY the article title |
| password | A secret you type to prove you are allowed in. | A1-02 | Password |
| password manager | A locked key ring for logins. The parent holds the master password. | A1-03 | Password manager |
| payment card | The card a parent uses if a site might charge money. A kid does not type it. | A4-03 | Payment card |
| peer | One end of a WireGuard tunnel, such as the helper or the phone. | A3-11 | No single article. Closest: Virtual private network. |
| phishing | A fake message dressed like a real company, hoping you will hand over a secret. | A1-08 | Phishing |
| physical security | Locks, doors, and where devices sit, so a stranger cannot just pick them up. | A1-14 | Physical security |
| Pi-hole | A free DNS filter for a home network. In the cloud it is reached only through WireGuard. | A3-07 | Pi-hole |
| points | Numbers this blog adds in the browser when you finish a lesson, a quiz, a mission, or a parent check. | A1-01 | No article. This is a CFSO word. |
| policy | On the adult page, a written family rule. | Adult ISO page | Security policy |
| port | An apartment door on a house number. Different programs listen on different doors. | A2-04 | Port (computer networking) |
| port forward | A router rule that lets an outside knock reach one device inside. This course forwards the WireGuard door only, and only when CGNAT allows it. | A3-12 | Port forwarding |
| privacy | Keeping family information in the family unless a parent chooses otherwise. | A6-02 | Privacy |
| privacy setting | A switch in an app that limits who sees a profile, a photo, or a location. | A1-10 | Privacy setting — VERIFY; "Privacy" may be the real article |
| private address | A house number used only inside the home street. It is not a name to publish, even so. | A2-02 | Private network |
| private key | The half of a key pair that must stay in the vault and the envelope. | A3-11 | Public-key cryptography |
| private repository | A Git repository only the parent's account can see. | A3-06 | No single article. Closest: Git. |
| profile | The public face of a social account. | A1-10 | User profile |
| public address | A house number on the wider internet. The blog never prints the family's real one. | A2-02 | IP address |
| public key | The half of a key pair you may share, including in a private repo. | A3-11 | Public-key cryptography |
| question bank | The larger pile of exam questions. The paper shows 40 of them. | A6-10 | No article. This is a CFSO word. |
| quiz | Three questions at the end of a post, worth up to +5, scored in the browser. | A1-01 | Quiz |
| RAM | The computer's short-term workspace. Too little, and a heavy tool will not run. | SQ-A | Random-access memory |
| ransomware | Malware that locks files and asks for money. The course drills it with a restore, never with real malware. | A6-09 | Ransomware |
| rank | Cadet, Officer, or Chief, based on main-path points. | A1-01 | No article. This is a CFSO word. |
| Raspberry Pi | A small cheap computer. This course uses one the family already owns. Buying one is optional and costs money. | A3-01 | Raspberry Pi |
| Raspberry Pi Imager | The official program a parent uses to put Raspberry Pi OS on a card. | A3-02 | Raspberry Pi OS — VERIFY; Imager may not have its own article |
| recovery code | A backup code that opens an account if the second lock is lost. It lives in the envelope. | A1-05 | Recovery code — VERIFY; Multi-factor authentication is the fallback article |
| redact | To black out family details before any note leaves the house. | A6-02 | Sanitization (classified information) — VERIFY; the article may be too adult. Data anonymization is the other candidate. |
| remote lock | A parent's way to lock a missing phone from another device. | A1-16 | No single article. Closest: Smartphone. |
| repository | A project folder that Git remembers. | A3-05 | Repository (version control) |
| resolver | A DNS helper that looks names up for you. Unbound is the one this course runs itself. | A3-09 | Domain Name System |
| restore | Putting a file back from a backup and opening it to prove the copy is real. | A1-12 | Backup |
| right to erasure | The GDPR rule that lets a person in the EU ask a company to delete their personal data. | A1-18 | Right to be forgotten. Article 17 of the GDPR. |
| rollback | The written way to undo a change, tested once before you depend on it. | A3-10 | No single article. Closest: Backup. |
| router | The post office in the house: it moves traffic between your street and the ISP. | A1-17 | Router (computing) |
| screen lock | The lock on a phone or computer that asks for a secret when it wakes. | A1-14 | No single article. Closest: Computer security. |
| script | A short program that repeats steps the same way, used here to restore a sanitized setup. | A3-13 | Script (computing) — VERIFY the article title |
| secret | A password, a private key, a recovery code, or a real house number. It does not go in Git, in a screenshot, or in the blog. | A3-06 | Secret (cryptography) — VERIFY; the article may be too abstract. Password is the fallback. |
| Secure Boot | A computer check that only starts systems the manufacturer signed. It can stop a Linux USB until a parent changes a setting. | SQ-B2 | UEFI Secure Boot — VERIFY the article title |
| sender | The address an email claims to be from. It can be faked. | A1-07 | Email spoofing |
| service | A program that stays running so other devices can ask it for something. | A5-08 | Daemon (computing) |
| session | One signed-in visit. Closing other sessions is part of the weird-login drill. | A6-07 | Session (computer science) |
| Signal | A messaging app. The digest prefers it if a parent-approved sending method still exists. | A6-06 | Signal (software) |
| SMS | A text message. This course treats SMS as a weaker second lock than an authenticator app. | A1-05 | SMS |
| SOC | A security operations center: people and screens whose job is to notice and decide. At home it is a parent, a kid, and a few charts. | A5-01 | Security operations center |
| social network | An online place where people post and message. | A1-10 | Social network |
| software | Programs a computer runs, including apps and the operating system. | A1-09 | Software |
| SSH | A way to open a text login on a far computer. | A4-04 | Secure Shell |
| SSH key | A key pair used for that login, so you do not type a server password. | A4-04 | Secure Shell |
| static address | A house number that stays put. This course gets one with a DHCP reservation when the router allows it. | A3-04 | IP address |
| status page | A simple "up or down" board. This course keeps it at home. | A5-05 | No single article. Closest: Network monitoring. |
| subnet | The street a group of house numbers belongs to. | A2-03 | Subnetwork |
| subnet mask | The stencil that tells a device which part of an address is the street name and which part is the house number. Homes often use 255.255.255.0, nicknamed /24. | A2-03 | Subnetwork |
| TCP | A way of sending packets that checks they arrived, like a tracked parcel. | A2-04 | Transmission Control Protocol |
| Telegram | A messaging app with bots a parent can create. Used if Signal cannot send the digest. | A6-06 | Telegram (software) |
| template | A config file with placeholders where secrets would have been. Safe to put in Git. | A3-13 | No single article. Closest: Configuration file. |
| third party | A company or model that is not this family and not the computer in the house. | A6-02 | Third party |
| TLS | The rules that lock a connection between two devices so the messages cannot be read on the way. | A2-01 | Transport Layer Security |
| triage | Sorting alerts into Ignore, Check, or Act so the important one gets a human. | A6-04 | Triage. The medical article is the analogy; the entry must say the course uses the word for alerts. |
| trial | A time-limited free try. AWS, in this course, is a trial lab, not a permanent home. | A4-02 | No single article. Closest: Cloud computing. |
| tunnel | A private path between two peers, so traffic is wrapped on the way across the internet. | A3-11 | Tunneling protocol |
| two-factor authentication | A second lock, so a stolen password is not enough. | A1-05 | Multi-factor authentication |
| Unbound | A resolver you run yourself, so Pi-hole does not have to ask a stranger first. | A3-09 | Unbound (DNS server) |
| update | A newer copy of software that fixes problems and sometimes adds buttons. | A1-09 | Patch (computing) |
| uptime | How long a service has stayed awake. | A5-04 | Uptime |
| Uptime Kuma | A free tool that checks whether something is awake and shows it on a status page. | A5-04 | No Wikipedia article may exist. VERIFY. Closest: Network monitoring. |
| user | A person-shaped account on a computer. The kid has one. The parent has the admin one too. | A3-03 | User (computing) |
| user deletion | Deleting the online account itself, not just the app icon or the files on the device. | A1-18 | User (computing) |
| username | The name an account goes by. It is not a secret, and it is still not posted on the blog. | A1-04 | User (computing) |
| vault | The locked store inside a password manager. | A1-03 | Password manager |
| Ventoy | A tool that turns a USB stick into a menu of installer images. | SQ-B1 | Ventoy — VERIFY the article exists; otherwise the entry links Live USB |
| virtual machine | A computer made of software, running inside a cloud company's machine. | A4-05 | Virtual machine |
| VPN | A private network path across a public one. WireGuard is the VPN this course builds. | A3-11 | Virtual private network |
| VPS | A virtual private server: a tiny rented computer in a far building. | A4-01 | Virtual private server |
| Wazuh | A free security platform that collects alerts. It needs a big machine. | A5-07 | Wazuh — VERIFY the article exists |
| Wi-Fi | Wireless networking inside the house. The router is still the post office. | A2-07 | Wi-Fi |
| WireGuard | A modern VPN this course uses for the phone and, later, for reaching the cloud filter. | A3-11 | WireGuard |
| WPA | The lock on Wi-Fi. The post tells a parent to pick the strongest mode the router actually has. | A2-07 | Wi-Fi Protected Access |

**Count: 168 terms.** Minimum asked: 80.

Locked analogies, reused whenever the word appears:

| Word | Analogy |
| --- | --- |
| router | post office |
| firewall, cloud firewall | door with a guest list |
| subnet | street |
| IP address | house number |
| port | apartment door |
| DNS | phone book |
| NAT | the post office rewriting the return address |
| DHCP | the doorman handing out house numbers |
| VPN / tunnel | a private corridor between two post offices |
| CGNAT | one shared front door for many houses |
| open resolver | a phone book left on the pavement for strangers |
| backup | three copies of a treasure map |
| break-glass access | a glass box with a hammer beside it |
| password manager | a key ring |
| passkey | a house key that stays in your pocket |
| phishing | a fake letter with a real shop's logo |
| disk encryption | a diary with a lock |
| disaster recovery testing | a fire drill, before there is any smoke |
| SOC | a night watch with a notebook |
| LLM | a well-read parrot that suggests and never decides |

---

## 8. Production schedule

26 weeks. Arc 1 first, because it needs no hardware and it creates the envelope every later post trusts. About three posts a week. Two cloud or Wazuh weeks stay at three only if the writer has already done the install once; otherwise that week's third post slips into week 26 and the ISO page waits.

Status, 2026-12-11. The main path is on the site: A1-01 through A1-18, A2-01 through A2-09, A3-01 through A3-13, A4-01 through A4-12, A5-01 through A5-09, and A6-01 through A6-10, plus the six side quests. The Passbolt Docker quest at `/side-quests/passbolt-docker/` is an extra optional sticker. It is not inside the 2,370 planning total above. A1-03 on the site is 15 minutes. The older samples `welcome-chief`, `backups-3-2-1`, and `family-shield` stay `published: false`, so they do not appear beside those lessons.

### Phase 1. Habits (weeks 1–6) — Arc 1

No purchases, no router login.

| Week | Publish |
| --- | --- |
| 1 | A1-01, A1-02, A1-03 |
| 2 | A1-04, A1-05, A1-06 |
| 3 | A1-07, A1-08, A1-09 |
| 4 | A1-10, A1-11, A1-12 |
| 5 | A1-13, A1-14, A1-15 |
| 6 | A1-16, A1-17, A1-18 and the Officer rank card |

### Phase 2. Streets and a helper that boots (weeks 7–12)

| Week | Publish |
| --- | --- |
| 7 | A2-01, A2-02, A2-03 |
| 8 | A2-04, A2-05, A2-06 |
| 9 | A2-07, A2-08, A2-09 |
| 10 | SQ-A, SQ-B1, SQ-B2 |
| 11 | A3-01, A3-02, A3-03 |
| 12 | A3-04, A3-05, A3-06 |

### Phase 3. The house filter, then the far room (weeks 13–19)

| Week | Publish |
| --- | --- |
| 13 | A3-07, A3-08, A3-09 |
| 14 | A3-10, A3-11, A3-12 |
| 15 | A3-13 and the Chief rank card, SQ-C1, SQ-C2 |
| 16 | SQ-C3, A4-01, A4-02 |
| 17 | A4-03, A4-04, A4-05 |
| 18 | A4-06, A4-07, A4-08 |
| 19 | A4-09, A4-10, A4-11 |

### Phase 4. Leave safely, then watch, then the drill (weeks 20–26)

| Week | Publish |
| --- | --- |
| 20 | A4-12, A5-01, A5-02 |
| 21 | A5-03, A5-04, A5-05 |
| 22 | A5-06, A5-07, A5-08 |
| 23 | A5-09, A6-01, A6-02 |
| 24 | A6-03, A6-04, A6-05 |
| 25 | A6-06, A6-07, A6-08 |
| 26 | A6-09, A6-10, exam bank live, adult ISO page |

Week 26 is also the slip week if Wazuh or the cloud DNS proof overruns.

---

## 9. Risks and open questions

**VERIFY before publishing (limits, prices, steps, names):**

- Bitwarden free vault: what is included, and whether a family organization costs money. If the free vault cannot be shared with a parent as owner, pick another free manager and say so. Do not invent a family plan.
- Passkeys: the exact screen on the one site the parent uses. Many sites still have no passkey switch. The post's safe stop covers that.
- WPA2 versus WPA3, and guest Wi-Fi, on a generic router. Write the idea. Do not write one brand's menu as if it were universal.
- Phone-maker lost-device pages (Apple, Google, and others differ).
- Disk encryption: FileVault, BitLocker, and LUKS are different. Encryption can run for hours. The 30-minute win is "status known, computer still boots."
- Raspberry Pi Imager and Raspberry Pi OS download steps.
- Pi-hole current installer, RAM, and disk minimums. Planning figures to re-check: 512 MB RAM, 2 GB free disk, 4 GB recommended.
- Unbound plus Pi-hole: follow the current Pi-hole guide. Do not copy an old config from memory.
- Whether Pi-hole's log still says dnsmasq.
- WireGuard: package name, default port, phone app names.
- How a parent recognizes CGNAT from the ISP's own explanation, without publishing the home address.
- Oracle Always Free: shapes, RAM, regions, account limits, and whether a card is required.
- GCP free e2-micro: regions, what "free" includes, and whether a public IPv4 address is billed on its own.
- AWS free plan: length and what is deleted or charged at the end. The course calls it a six-month lab. Confirm before printing "six months."
- Budget alerts: the clicks differ per provider.
- Fail2ban package and service name.
- Netdata and Uptime Kuma install and default ports. Confirm a Pi can run the version you document.
- Wazuh quickstart hardware. Planning figures to re-check: 4 vCPU, 8 GiB RAM, 50 GB disk, 64-bit, extra free space for its data directory. Never a Pi. Never a 1 GB VM.
- Ollama install and the RAM of one named small model. Do not name the model until the library page is open.
- Signal: whether a parent can send the digest without an unofficial client. If not, Telegram or paper.
- Telegram bot steps, on a parent account.
- Ventoy, Secure Boot behavior, and the chosen Linux image's download URL.
- Jekyll and GitHub Pages current workflow. This repo deploys with GitHub Pages; the side quest must match the live method.
- Any EUR amount: spare disk, USB stick, Raspberry Pi, paid VPS monthly price, certificate delivery. No number goes in a post until it is checked. Paid posts also show how to cancel and how to delete resources.
- Wikipedia titles marked VERIFY in section 7, especially coined CFSO words. Do not link "Co-pilot" to the aircraft article.

**Could confuse a 12-year-old:**

- Rank of a post versus rank of the reader. Say "this lesson is Officer work" and "your badge is still Cadet" as two different sentences.
- Side-quest stickers versus the Officer and Chief lines. The passport needs two numbers or a kid will think the site lost their points.
- Modem and router living in one plastic box.
- Private addresses are "private" and still do not belong on the blog.
- Guest Wi-Fi missing on the router is a finished lesson, not a failure.
- CGNAT means "the outside tunnel waits for the cloud arc," not "you broke it."
- House DNS change can take the internet away. The envelope's old DNS line is the story, told before the click.
- Sanitized Git backup feels pointless until they search the repo and do not find the key. The mission is that search.
- Wazuh and Ollama both have a proud stop: "this computer is too small, the lighter tool stays." Write that stop as a win.
- Ignore / Check / Act must not sound like the kid is allowed to block a sibling. Act means "do the next step with a parent."
- Incident Day must not use the only family email, the only phone, or a real malware sample.
- The real Aumint Academy certificate statement has to be on the exam result page too.
- The existing roadmap on the site names different arcs (passwords as Arc 2, backups as Arc 3, the shield as Arc 6). Publishing both maps will strand readers.

**Open questions for the editor:**

- Which single password manager is the worked example if Bitwarden's free sharing does not match the co-pilot rule?
- Is the home helper allowed to be the family's old Windows PC with Pi-hole in a virtual machine, or is Linux required on the metal? This plan requires Linux (SQ-B or Pi OS) so the later commands match.
- Does a reader without any spare disk skip A1-11's copy and only write the 3-2-1 plan? The post needs that fork or some families stop cold.
- Who pays if a "free" GCP address starts billing mid-course? The move-out post has to be written before kids are sent to GCP, and the parent guide has to say "check the bill this week."

---

## 10. Self-check

**Time.** 77 posts, each planned as one 30-minute sitting. Longer jobs are parts. Each part has a stop where something already works: a vault that opens, one device on Pi-hole, a tunnel that works on home Wi-Fi, a budget alert with no virtual machine yet, a Wazuh gate that can say "too small," an Ollama hello with no family data, or a paper digest. Arc 1 disk encryption is the awkward one: turning encryption on can outlast 30 minutes, so the sitting ends at "status known and the computer still boots," with the unlock note in the envelope if they started it.

**Template.** Every post in this plan is to be written with Goal, Time, Cost, Analogy, Steps, Parent box, What could go wrong, Rank badge, Points, and Learn more, in that order. "Before you start" from the repo skill is the opening of Steps (hardware, accounts, earlier posts), not a new kind of lesson. Hands-on posts list old PC, Pi, free VPS, paid VPS in that order. Talk posts say when a slot is not used.

**Safety.** The kid is never the only admin (A1-03, A1-13, A3-03, A4-05, and every parent box). The envelope is built in A1-13 and used again for Wi-Fi rollback, old DNS, WireGuard keys, the cloud console, and Incident Day. DNS is taught as a lookup in A2-09, installed for one device in A3-08, and only later pointed at the house, with a tested undo. The cloud copy listens on the tunnel (A4-09) and the next post proves the street door is shut (A4-10). No post tells the reader to scan someone else's machine. Examples stay on documentation addresses. Family data does not go to a third-party model; that rule is a signed sheet in A6-02, before Ollama and before the bot. Payment cards appear first in A4-03, parent only, after the reader has practiced the co-pilot rule since A1-01.

**Order.** Checked forward:

- Passwords before the vault, vault before 2FA, 2FA before passkeys and before the envelope.
- Email before phishing. Phishing and updates before social settings.
- A copy before a restore. A restore before the envelope (so nobody photographs codes "as a backup"). Envelope before Wi-Fi changes, disk encryption, the lost-phone plan, house DNS, and cloud SSH.
- Router as a physical box (A1-17) before modem, IP, subnet, port, NAT, DHCP, firewall, Wi-Fi edits, and DNS.
- Those words before any Pi-hole, reservation, port forward, or cloud firewall.
- Private Git and the ignore-file lesson before Pi-hole, so the config backup is not the first time Git appears. Public blog side quest is scheduled after that secret lesson and also repeats the rule so it can stand alone.
- Public and private keys appear with WireGuard (A3-11) before SSH keys (A4-04).
- Budget alert and parent card (A4-03) before a virtual machine (A4-05). Firewall before Fail2ban. Tunnel up before cloud Pi-hole. Closed-DNS proof before the move-out drill. AWS sign does not have to be built; it is a warning.
- SOC idea before Netdata and Uptime Kuma. Hardware gate before the Wazuh install. Alerts exist before the parrot. Privacy rules before any model prompt and before any bot message. Incident Day after the envelope, the restore, and the three labels.
- Exam briefing last, so the question bank is not a surprise.

**Points, main path.**

| Block | Posts | Maximum |
| --- | --- | --- |
| Arc 1 | 19 × 25, plus A1-12 at 35 | 510 |
| Arc 2 | 7 × 25 + 2 × 30 | 235 |
| Arc 3 | 13 × 30 | 390 |
| Arc 4 | 5 × 30 + 7 × 35 | 395 |
| Arc 5 | 9 × 35 | 315 |
| Arc 6 | 9 × 35 + A6-10 at 25 | 340 |
| Main path | 73 | **2,185** |
| Side quests | 1 × 35 + 5 × 40 | 235 |
| Everything | 79 | **2,420** |

Running totals at arc boundaries: 510, 745, 1,135, 1,530, 1,845, 2,185. Officer is marked on A1-20 at 510. Chief is marked on A3-13 at 1,135. Cadet is held from 0 and the Cadet rank card prints at A1-01. The real Aumint Academy certificate is issued after the final exam. The 250 and 600 marks from the original brief fall at A1-10 (250) and inside A2-06 (610), which is why section 5 moves them.

**Hours.** 79 × 30 minutes = 39.5 hours, plus the adult ISO page which is not in the kids' total.

**Not written here.** No lesson body, no command, no price, no free-tier number presented as fact. Figures that the course needs (Wazuh RAM, Pi-hole minimums, AWS as a six-month lab) are labeled as planning figures to verify.
