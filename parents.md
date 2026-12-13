---
layout: page
title: "Parent guide"
description: "The co-pilot rule, the break-glass envelope, and who may approve a payment card."
permalink: /parents/
audience: parent
---

<p>This blog is for a child of 12 or older and a parent together. The child can read. You approve anything that changes the house, spends money, or could lock the family out. The pages are public. Do not let anyone type a home address, a school name, a password, a recovery code, or a real network address into them.</p>

<h2 id="co-pilot">The co-pilot rule</h2>
<aside class="box box-parent">
  <p>The child reads and points. You sit in the chair when a step changes the router, installs a program, erases a disk, creates an account, or shows a price. You type secrets. The child does not inherit your password "just for a minute."</p>
</aside>
<ul>
  <li>Router, Wi-Fi, DNS, and firewall changes are co-pilot work.</li>
  <li>USB tools that can erase a disk are co-pilot work. The side quest about Ventoy says this again.</li>
  <li>If a page feels confusing, you stop. Nothing here is an emergency.</li>
</ul>

<h2 id="break-glass">The break-glass envelope</h2>
<p>A break-glass envelope is a paper envelope you seal and keep. You open it only when the family is locked out and the usual way back in has failed. It stays in the house, not in a photo, not in this repository, and not in a chat.</p>
<p>You write the emergency secrets by hand. This website will not show a sample password, a sample recovery code, or a sample key, because those get copied. The paper can hold things only you should know, such as the router admin password, where the spare backup disk lives, and which email address can reset an account.</p>
<p>Tell your child the envelope exists and who may open it. Do not ask them to memorise what is inside.</p>

<h2 id="payment-cards">Payment cards</h2>
<p>EUR 35 opens every paid chapter to the whole family and includes one real Aumint Academy certificate. Each extra certificate for another nickname is another EUR 35. Arc 1 stays free to read with no account.</p>
<p>The certificate is issued when the learner passes the final exam. The course covers about 90% of the CISSP certificate material. Aumint Academy needs the learner's real name and a real postal address to issue the certificate. You provide those details as the parent. Your child does not type them.</p>
{% if site.accounts_enabled %}
<p>You pay the fee. Your child does not type the card. The payment page belongs to Stripe, and you leave this blog to reach it.</p>
<p>If a lesson page asks anyone to type a card into the lesson, close it. The lessons do not do that.</p>
{% else %}
<aside class="box box-warning">
  <p>A child does not type a payment card, even for a plan that says free. Free limits run out, and a saved card can be charged. You approve every amount in EUR, including a USB stick or a small computer board. If a page on this blog ever asks for a card, close it. The real pages do not.</p>
</aside>
{% endif %}
<p>Cloud servers and free virtual machines belong in the same rule. The lesson <a href="{{ '/lessons/a3-01-choose-shield/' | relative_url }}">Choose Your Shield</a> lists cheaper choices first. Cloud lessons include a cost warning. A parent sets a budget alert before any virtual machine exists.</p>
<p>If you want the adult map from these habits to ISO 27001, read <a href="{{ '/parents/iso-27001/' | relative_url }}">CFSO meets ISO 27001</a>. That page is a grown-up map, not a kids' lesson.</p>

<h2 id="arcs">The six arcs</h2>
<p>The lessons are written. Your child can start at Arc 1. You sit in the chair when a later arc changes the house.</p>
<ol>
  <li><a href="{{ '/roadmap/' | relative_url }}#arc-1">Arc 1, Become the CFSO</a>. Passwords, a second lock, a spare copy, and the paper envelope. No new hardware. You sign the paper. You type secrets.</li>
  <li><a href="{{ '/roadmap/' | relative_url }}#arc-2">Arc 2, The streets under the house</a>. Looking at the home network. You change the Wi-Fi password if you agree.</li>
  <li><a href="{{ '/roadmap/' | relative_url }}#arc-3">Arc 3, Home defence</a>. One helper computer the family already has. You hold the admin login.</li>
  <li><a href="{{ '/roadmap/' | relative_url }}#arc-4">Arc 4, A free room far away</a>. A free cloud computer. You set a budget alarm before any computer is created. You type any card. The child does not.</li>
  <li><a href="{{ '/roadmap/' | relative_url }}#arc-5">Arc 5, A small night watch</a>. Charts that stay at home. The heavy watch is skipped when the computer is too small.</li>
  <li><a href="{{ '/roadmap/' | relative_url }}#arc-6">Arc 6, A parrot that reads, and Incident Day</a>. A local helper may suggest. You decide. The drills use a practice account, a spare phone or a tabletop, and one practice file.</li>
</ol>
{% if site.accounts_enabled %}
<p>Arc 1 stays free. Arcs 2 to 6 are the paid chapters. You pay. The child does not get a login.</p>
{% endif %}
<p>The <a href="{{ '/side-quests/' | relative_url }}">side quests</a> check an old computer or publish a practice blog. They are not required to finish the six arcs.</p>

<h2>What you can skim before a lesson</h2>
<ul>
  <li>The rank badge: Cadet, Officer, or Chief. A higher rank still needs you in the room.</li>
  <li>The cost line. It should say the amount in EUR, or 0 EUR when nothing is bought.</li>
  <li>The parent box and the "what could go wrong" box inside the lesson.</li>
  <li>The <code>last_checked</code> date. If it is old, re-read the steps before you follow them.</li>
</ul>
