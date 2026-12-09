---
layout: lesson
title: "A Key That Is Not a Password"
description: "Create an SSH key pair on a computer you already control. The private key stays out of Git."
summary: "Make an SSH key pair before the cloud computer exists."
date: 2026-12-09
arc: 4
number: 4
part: "1 of 2"
rank: "Officer"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Create an SSH key pair. The public key may sit in the private repo. The private key goes in the parent vault and the envelope."
order: 404
last_checked: "2026-12-09"
---

You cut the key before you rent the room.

{% include goal.html text="By the end, an SSH key pair exists, the private key is in the vault and the envelope, and the cloud instance list is still empty." %}

{% include analogy.html text="An SSH key is a key pair, like the WireGuard keys. SSH is the text login that will use it. You still do not recite the private half." %}

{% include before.html text="A Tunnel in the House taught private and public keys. Alarm Bell Before the Computer is done. No virtual machine yet. Use the old computer or the home helper." %}

{% include parentbox.html text="You run the key program from OpenSSH's own manual. You choose the passphrase and store the private key. You do not email it. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Emailing the private key. Fix: delete the email and make a new key. Undo: the old private key is burned if it left the house. 2. Putting the private key in the Git repository. Fix: delete that file and treat the key as burned. Undo: a parent makes a new pair, and only the public half may be saved. 3. Adding extra flags from a video. Fix: stop and follow the manual with no extra flags. Undo: a half-made key file can be deleted before any server exists." %}

{% include quiz.html question="What is a key pair?" answer="A public key you may share and a private key you must not." %}

{% include learnmore.html text="Part 2 creates the computer and turns off password login only after the key works twice." path1="/appendix/ssh/" label1="SSH" path2="/appendix/ssh-key/" label2="SSH key" path3="/lessons/a4-05-step-inside/" label3="Next: Step Into the Room" %}

1. {% include term.html t="SSH" %} is a text login to a far computer. An {% include term.html t="SSH key" %} is a key pair for that login.
2. A {% include term.html t="key pair" %} has a public half and a private half.
3. A parent opens the OpenSSH manual for ssh-keygen: [man7.org/linux/man-pages/man1/ssh-keygen.1.html](https://man7.org/linux/man-pages/man1/ssh-keygen.1.html). Checked 2026-12-09, it says that running ssh-keygen with no extra flags makes an Ed25519 key, asks where to save the private key, and asks for a passphrase. The public file has .pub on the end. There is no way to recover a lost passphrase.
4. A parent runs that program on the old computer or the home helper, with no extra flags. The passphrase goes in the vault and the envelope, with a note of where the private file sits. If the computer says the program is missing, stop. On Windows, turn on the OpenSSH client in the system settings. Do not download a key tool from an ad.
5. The public file may be copied into the private repository as a file named public key, with no private text in it. The private file does not go in Git, chat, or email.
6. Checkpoint: you should now see a parent point at the private file and at the envelope note, and the cloud instance list is still empty.
7. Stuck? Go to the [Arc 4 help page](/arc-4-help/).

{% include progress.html %}
