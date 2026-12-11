---
layout: appendix
title: "Subnet mask"
definition: "The magic stencil that tells a device which part of an address is the street name and which part is the house number. Home networks often use 255.255.255.0, nicknamed /24."
analogy: "A stencil laid over a house number, with the street part blocked in blue."
wikipedia: "https://en.wikipedia.org/wiki/Subnetwork"
used_in:
  - label: "Your Street"
    path: "/lessons/a2-03-your-street/"
---
<p>With <code>255.255.255.0</code>, the first three groups are the street and the last group is the house. The street itself is <code>.0</code>, usable houses run from <code>.1</code> to <code>.254</code>, and <code>.255</code> is the broadcast address.</p>
