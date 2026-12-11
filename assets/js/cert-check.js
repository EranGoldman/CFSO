(function () {
  var status = document.getElementById("cert-status");
  var nameLine = document.getElementById("cert-name");
  var dateLine = document.getElementById("cert-date");
  var extra = document.getElementById("cert-extra");
  if (!status || !window.CFSOCert) {
    return;
  }
  var params = new URLSearchParams(window.location.search);
  var token = params.get("token") || "";
  if (!token) {
    status.textContent = "Open a certificate link to check it. Lesson 1 makes a Cadet certificate link.";
    return;
  }
  var result = window.CFSOCert.verifyToken(token);
  if (result.unchecked) {
    status.textContent = "This link says it was signed. This page cannot check that signature yet.";
    return;
  }
  if (!result.ok || !result.payload) {
    status.textContent = "This link does not match a certificate we can read.";
    return;
  }
  status.textContent = result.verified
    ? "A signer checked this Cadet certificate."
    : "This is a Cadet certificate made in this browser. This website did not store it.";
  if (result.payload.m === "code" && result.payload.n) {
    nameLine.textContent = "Codename: " + result.payload.n;
  } else {
    nameLine.textContent = "The name stayed on the paper. This link does not have it.";
  }
  dateLine.textContent = "Date on the certificate: " + result.payload.d;
  extra.textContent = "Rank: Cadet CFSO.";
})();
