(function () {
  var script = document.currentScript;
  if (!script) {
    var matches = document.querySelectorAll("script[src*='booking-dialog.js']");
    script = matches[matches.length - 1];
  }
  if (!script || document.getElementById("bk-overlay")) return;

  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = script.src.replace(/booking-dialog\.js(\?.*)?$/, "booking-dialog.css");
  document.head.appendChild(css);

  var root = document.createElement("div");
  root.id = "bk-overlay";
  root.className = "bk-overlay";
  root.hidden = true;
  root.innerHTML =
    '<div class="bk-dialog" role="dialog" aria-modal="true" aria-labelledby="bk-title">' +
    '<button type="button" class="bk-close" data-bk-close aria-label="Close booking dialog">' +
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
    "</button>" +
    '<div class="bk-form-panel">' +
    '<div class="bk-form-head">' +
    '<div class="bk-form-mark" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div>' +
    "<div><h2 id=\"bk-title\">Book an intro</h2>" +
    '<p id="bk-lead">Share your requirements to request a focused 30-minute intro with the Maple AI team.</p></div>' +
    "</div>" +
    '<form class="bk-form" id="bk-form">' +
    '<div class="bk-row">' +
    '<div class="bk-field"><label for="bk-name">Full name and role <span class="bk-req">*</span></label><input id="bk-name" name="name" type="text" autocomplete="name" maxlength="120" required placeholder="Alex Morgan, IT Director"></div>' +
    '<div class="bk-field"><label for="bk-email">Email <span class="bk-req">*</span></label><input id="bk-email" name="email" type="email" autocomplete="email" maxlength="254" required placeholder="Enter your email address"><p class="bk-hint">Work email preferred.</p></div>' +
    "</div>" +
    '<div class="bk-field"><label for="bk-company">Company name</label><input id="bk-company" name="company" type="text" autocomplete="organization" maxlength="160" placeholder="Enter your company name"></div>' +
    '<div class="bk-field"><span class="bk-label" id="bk-phone-label">Phone / WhatsApp number</span>' +
    '<div class="bk-phone">' +
    '<select id="bk-code" name="code" aria-label="Calling code">' +
    '<option value="+91" selected>India +91</option>' +
    '<option value="+1">United States +1</option>' +
    '<option value="+1">Canada +1</option>' +
    '<option value="+44">United Kingdom +44</option>' +
    '<option value="+971">UAE +971</option>' +
    '<option value="+65">Singapore +65</option>' +
    '<option value="+61">Australia +61</option>' +
    '<option value="+49">Germany +49</option>' +
    '<option value="+33">France +33</option>' +
    '<option value="+81">Japan +81</option>' +
    '<option value="+966">Saudi Arabia +966</option>' +
    '<option value="+974">Qatar +974</option>' +
    "</select>" +
    '<input id="bk-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" aria-labelledby="bk-phone-label" placeholder="WhatsApp / mobile number">' +
    "</div>" +
    '<p class="bk-hint">Choose a calling code, then enter the mobile number.</p></div>' +
    '<div class="bk-field"><label for="bk-service">Select service or solution <span class="bk-req">*</span></label>' +
    '<select id="bk-service" name="service" required>' +
    '<option value="">Select your service or solution</option>' +
    "<option>Communicator</option>" +
    "<option>Omniscient</option>" +
    "<option>Treasure Hunter</option>" +
    "<option>AI application development</option>" +
    "<option>AI consulting</option>" +
    "<option>Custom software</option>" +
    "<option>Not sure yet</option>" +
    "</select></div>" +
    '<div class="bk-field"><label for="bk-budget">Estimated project budget <span class="bk-req">*</span></label>' +
    '<select id="bk-budget" name="budget" required>' +
    '<option value="">Select your estimated budget</option>' +
    "<option>Under ₹5 lakh</option>" +
    "<option>₹5–15 lakh</option>" +
    "<option>₹15–40 lakh</option>" +
    "<option>₹40 lakh–1 crore</option>" +
    "<option>Above ₹1 crore</option>" +
    "<option>Not sure yet</option>" +
    "</select></div>" +
    '<div class="bk-field"><label for="bk-brief">Project brief and target timeline</label>' +
    '<textarea id="bk-brief" name="brief" maxlength="2000" placeholder="e.g. WhatsApp follow-ups for a sales team, or a knowledge assistant on company documents"></textarea></div>' +
    '<button class="bk-submit" type="submit">Send request</button>' +
    '<p class="bk-hint">This opens a draft in your email app to hello@mapleaitechnologies.com.</p>' +
    "</form></div>" +
    '<aside class="bk-aside" aria-label="Other ways to connect">' +
    '<p class="bk-kicker"><span aria-hidden="true"></span>Fast-track direct touchpoints</p>' +
    "<h3>Prefer to speak directly?</h3>" +
    '<p class="bk-aside-lead">Choose a convenient channel to connect with our product engineering team.</p>' +
    '<div class="bk-tiles">' +
    '<article class="bk-tile">' +
    '<div class="bk-tile-top"><div class="bk-ico bk-ico--talk" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M22 16.9v2a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 3.2 2 2 0 0 1 4.1 1h2a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L7.1 8.5a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></div>' +
    "<div><h4>Talk to us</h4><p>Call Maple AI and speak with someone who can scope the product, timeline, and next step.</p></div></div>" +
    '<a class="bk-tile-btn" href="tel:+919619060302">Talk to us <span aria-hidden="true">→</span></a>' +
    "</article>" +
    '<article class="bk-tile">' +
    '<div class="bk-tile-top"><div class="bk-ico bk-ico--wa" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11 11 0 0 0 2.1 16.8L1 23l6.4-1.1A11 11 0 0 0 20.5 3.5zm-8.5 17a9.1 9.1 0 0 1-4.6-1.3l-.3-.2-3.8.6.6-3.7-.2-.3A9.1 9.1 0 1 1 12 20.5zm5-6.8c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.2-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.2-.3a.5.5 0 0 0 0-.5c0-.1-.6-1.4-.8-1.9s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.8 11.8 0 0 0 4.5 4 15 15 0 0 0 1.5.6 3.6 3.6 0 0 0 1.7.1 2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.6-.3z"/></svg></div>' +
    "<div><h4>Chat with us</h4><p>Share your project scope on WhatsApp and get guided on the right next step.</p></div></div>" +
    '<a class="bk-tile-btn" href="https://wa.me/919619060302?text=Hi%20Maple%20AI%2C%20I%20would%20like%20to%20talk%20about%20a%20project." target="_blank" rel="noopener noreferrer">Chat with us <span aria-hidden="true">→</span></a>' +
    "</article>" +
    '<article class="bk-tile bk-tile--expert">' +
    '<div class="bk-tile-top"><div class="bk-ico bk-ico--cal" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div>' +
    "<div><h4>Schedule a 30-minute meeting</h4><p>Choose a time for a 30-minute meeting with the team that will ship the product.</p></div></div>" +
    '<a class="bk-tile-btn" href="mailto:hello@mapleaitechnologies.com?subject=30-minute%20meeting&body=I%20would%20like%20to%20schedule%20a%2030-minute%20meeting.%0A%0APreferred%20days%20and%20times%3A%20">Choose a meeting time <span aria-hidden="true">→</span></a>' +
    "</article>" +
    "</div></aside></div>";

  document.body.appendChild(root);

  var dialog = root.querySelector(".bk-dialog");
  var form = document.getElementById("bk-form");
  var title = document.getElementById("bk-title");
  var lead = document.getElementById("bk-lead");
  var lastFocus = null;
  var lockedScrollY = 0;

  function isTrigger(el) {
    if (!el || el.closest("#bk-overlay")) return false;
    var text = (el.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
    return (
      text.indexOf("book an intro") === 0 ||
      text.indexOf("book your demo") === 0 ||
      text.indexOf("request demo") === 0
    );
  }

  function lockScroll() {
    lockedScrollY = window.scrollY || window.pageYOffset || 0;
    var gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.position = "fixed";
    document.body.style.top = "-" + lockedScrollY + "px";
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    if (gap > 0) document.body.style.paddingRight = gap + "px";
  }

  function unlockScroll() {
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";
    document.body.style.paddingRight = "";
    window.scrollTo(0, lockedScrollY);
  }

  function openDialog(trigger) {
    var label = (trigger && trigger.textContent ? trigger.textContent : "").toLowerCase();
    var demo = label.indexOf("demo") !== -1;
    title.textContent = demo ? "Book your demo" : "Book an intro";
    lead.textContent = demo
      ? "Share your requirements to request a focused product demo with the Maple AI team."
      : "Share your requirements to request a focused 30-minute intro with the Maple AI team.";
    lastFocus = trigger || document.activeElement;
    root.hidden = false;
    lockScroll();
    var name = document.getElementById("bk-name");
    if (name) name.focus();
  }

  function closeDialog() {
    if (root.hidden) return;
    root.hidden = true;
    unlockScroll();
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("a, button");
    if (isTrigger(trigger)) {
      event.preventDefault();
      openDialog(trigger);
      return;
    }
    if (event.target.closest("[data-bk-close]")) {
      event.preventDefault();
      closeDialog();
      return;
    }
    if (event.target === root) closeDialog();
  });

  document.addEventListener("keydown", function (event) {
    if (root.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeDialog();
      return;
    }
    if (event.key !== "Tab") return;
    var nodes = dialog.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])");
    if (!nodes.length) return;
    var first = nodes[0];
    var last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var phone = String(data.get("phone") || "").trim();
    var code = String(data.get("code") || "").trim();
    var lines = [
      "Request: " + title.textContent,
      "Name and role: " + data.get("name"),
      "Email: " + data.get("email"),
      "Company: " + (data.get("company") || "—"),
      "Phone: " + (phone ? code + " " + phone : "—"),
      "Service: " + data.get("service"),
      "Budget: " + data.get("budget"),
      "Brief: " + (data.get("brief") || "—")
    ];
    var subject = title.textContent + " — Maple AI";
    window.location.href =
      "mailto:hello@mapleaitechnologies.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(lines.join("\n"));
  });
})();
