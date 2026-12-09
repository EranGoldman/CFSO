/* Practice certificates for Lesson 1.
   No secret key lives here, and a real name is never put in a token.
   window.CFSO_CERT_SIGN(payload) may replace the preview signer.
   It receives { v, k, d, m, n? } and must not be given a real name.
   Return { token: string, verified: boolean, url?: string }.
   A token that starts with "p." is an unsigned practice link.
   A token that starts with "s." is for a server signer.
   window.CFSO_CERT_VERIFY(token) may check an "s." token.
   Return { ok: boolean, verified: boolean, payload: object }.
*/
(function (root) {
  var MAX_TOKEN = 480;

  function nameOk(name) {
    if (typeof name !== "string") {
      return false;
    }
    var text = name.trim();
    if (text.length < 2 || text.length > 24) {
      return false;
    }
    var letters = 0;
    var i;
    for (i = 0; i < text.length; i += 1) {
      var ch = text.charAt(i);
      var code = text.charCodeAt(i);
      if (code < 32 || ch === "<" || ch === ">" || ch === "&" || ch === "\"" || ch === "\\") {
        return false;
      }
      if (ch !== " " && ch !== "-" && ch !== "'") {
        letters += 1;
      }
    }
    return letters >= 2;
  }

  function dateOk(value) {
    return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
  }

  function sanitize(payload) {
    var mode = payload && payload.m === "paper" ? "paper" : "code";
    if (!dateOk(payload && payload.d)) {
      return null;
    }
    var clean = { v: 1, k: "cadet", d: payload.d, m: mode };
    if (mode === "code") {
      if (!nameOk(payload.n)) {
        return null;
      }
      clean.n = payload.n.trim();
    }
    return clean;
  }

  function b64urlFromBytes(bytes) {
    var bin = "";
    var i;
    for (i = 0; i < bytes.length; i += 1) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function bytesFromB64url(text) {
    if (!/^[A-Za-z0-9_-]+$/.test(text)) {
      return null;
    }
    var pad = text.length % 4 === 0 ? "" : "====".slice(text.length % 4);
    var b64 = text.replace(/-/g, "+").replace(/_/g, "/") + pad;
    var bin;
    try {
      bin = atob(b64);
    } catch (err) {
      return null;
    }
    var out = new Uint8Array(bin.length);
    var i;
    for (i = 0; i < bin.length; i += 1) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  }

  function encodePayload(clean) {
    return b64urlFromBytes(new TextEncoder().encode(JSON.stringify(clean)));
  }

  function decodePayload(encoded) {
    var bytes = bytesFromB64url(encoded);
    if (!bytes) {
      return null;
    }
    try {
      return sanitize(JSON.parse(new TextDecoder().decode(bytes)));
    } catch (err) {
      return null;
    }
  }

  function previewResult(clean) {
    return {
      token: "p." + encodePayload(clean),
      verified: false,
      url: ""
    };
  }

  function signPayload(payload) {
    var clean = sanitize(payload);
    if (!clean) {
      return Promise.reject(new Error("Certificate details are not ready."));
    }
    if (typeof root.CFSO_CERT_SIGN !== "function") {
      return Promise.resolve(previewResult(clean));
    }
    return Promise.resolve()
      .then(function () {
        return root.CFSO_CERT_SIGN(clean);
      })
      .then(function (result) {
        if (!result || typeof result.token !== "string" || result.token.length > MAX_TOKEN) {
          return previewResult(clean);
        }
        return {
          token: result.token,
          verified: result.verified === true,
          url: typeof result.url === "string" ? result.url : ""
        };
      })
      .catch(function () {
        return previewResult(clean);
      });
  }

  function verifyToken(token) {
    if (typeof token !== "string" || token.length < 4 || token.length > MAX_TOKEN) {
      return { ok: false, reason: "unreadable" };
    }
    if (token.indexOf("p.") === 0) {
      var payload = decodePayload(token.slice(2));
      if (!payload) {
        return { ok: false, reason: "unreadable" };
      }
      return { ok: true, verified: false, payload: payload };
    }
    if (token.indexOf("s.") === 0 && typeof root.CFSO_CERT_VERIFY === "function") {
      try {
        return root.CFSO_CERT_VERIFY(token);
      } catch (err) {
        return { ok: false, reason: "unreadable" };
      }
    }
    if (token.indexOf("s.") === 0) {
      return { ok: false, verified: false, unchecked: true, reason: "unchecked" };
    }
    return { ok: false, reason: "unreadable" };
  }

  function qrMatrix(text) {
    if (typeof root.qrcode !== "function" || typeof text !== "string" || !text) {
      return null;
    }
    var qr = root.qrcode(0, "M");
    qr.addData(text);
    qr.make();
    var n = qr.getModuleCount();
    var rows = [];
    var r;
    var c;
    for (r = 0; r < n; r += 1) {
      var row = [];
      for (c = 0; c < n; c += 1) {
        row.push(qr.isDark(r, c) === true);
      }
      rows.push(row);
    }
    return rows;
  }

  function paintQr(host, matrix) {
    while (host.firstChild) {
      host.removeChild(host.firstChild);
    }
    if (!matrix || !matrix.length) {
      return false;
    }
    var svgNS = "http://www.w3.org/2000/svg";
    var n = matrix.length;
    var quiet = 4;
    var span = n + quiet * 2;
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 " + span + " " + span);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "QR code for the certificate check page");
    var bg = document.createElementNS(svgNS, "rect");
    bg.setAttribute("width", String(span));
    bg.setAttribute("height", String(span));
    bg.setAttribute("fill", "#ffffff");
    svg.appendChild(bg);
    var r;
    var c;
    for (r = 0; r < n; r += 1) {
      for (c = 0; c < n; c += 1) {
        if (!matrix[r][c]) {
          continue;
        }
        var cell = document.createElementNS(svgNS, "rect");
        cell.setAttribute("x", String(c + quiet));
        cell.setAttribute("y", String(r + quiet));
        cell.setAttribute("width", "1");
        cell.setAttribute("height", "1");
        cell.setAttribute("fill", "#1c1233");
        svg.appendChild(cell);
      }
    }
    host.appendChild(svg);
    return true;
  }

  function checkUrl(base, token) {
    var rootUrl = base || "/cert/";
    if (rootUrl.charAt(rootUrl.length - 1) !== "/") {
      rootUrl += "/";
    }
    return rootUrl + "?token=" + encodeURIComponent(token);
  }

  function buildPdf(jpegBytes, imgW, imgH) {
    var enc = new TextEncoder();
    var parts = [];
    var size = 0;
    function push(bytes) {
      parts.push(bytes);
      size += bytes.length;
    }
    function pushStr(text) {
      push(enc.encode(text));
    }
    var pageW = 841.89;
    var pageH = 595.28;
    var margin = 28;
    var scale = Math.min((pageW - margin * 2) / imgW, (pageH - margin * 2) / imgH);
    var drawW = imgW * scale;
    var drawH = imgH * scale;
    var x = (pageW - drawW) / 2;
    var y = (pageH - drawH) / 2;
    var content = "q\n" + drawW.toFixed(2) + " 0 0 " + drawH.toFixed(2) + " " + x.toFixed(2) + " " + y.toFixed(2) + " cm\n/Im0 Do\nQ\n";
    var contentBytes = enc.encode(content);
    var offsets = [0];
    function mark() {
      offsets.push(size);
    }
    pushStr("%PDF-1.4\n%");
    push(new Uint8Array([0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
    mark();
    pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
    mark();
    pushStr("2 0 obj\n<< /Type /Pages /Count 1 /Kids [3 0 R] >>\nendobj\n");
    mark();
    pushStr("3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Contents 4 0 R /Resources << /XObject << /Im0 5 0 R >> >> >>\nendobj\n");
    mark();
    pushStr("4 0 obj\n<< /Length " + contentBytes.length + " >>\nstream\n");
    push(contentBytes);
    pushStr("\nendstream\nendobj\n");
    mark();
    pushStr("5 0 obj\n<< /Type /XObject /Subtype /Image /Width " + imgW + " /Height " + imgH + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpegBytes.length + " >>\nstream\n");
    push(jpegBytes);
    pushStr("\nendstream\nendobj\n");
    var xrefAt = size;
    var xref = "xref\n0 6\n0000000000 65535 f \n";
    var i;
    for (i = 1; i <= 5; i += 1) {
      xref += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
    }
    pushStr(xref);
    pushStr("trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" + xrefAt + "\n%%EOF\n");
    var out = new Uint8Array(size);
    var pos = 0;
    for (i = 0; i < parts.length; i += 1) {
      out.set(parts[i], pos);
      pos += parts[i].length;
    }
    return out;
  }

  root.CFSOCert = {
    nameOk: nameOk,
    sanitize: sanitize,
    signPayload: signPayload,
    verifyToken: verifyToken,
    qrMatrix: qrMatrix,
    paintQr: paintQr,
    checkUrl: checkUrl,
    buildPdf: buildPdf
  };
})(typeof window !== "undefined" ? window : globalThis);
