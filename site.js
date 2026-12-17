// Contact form: opens the visitor's email app with the message filled in (no server).
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");
  var he = document.documentElement.lang === "he";
  var T = he ? {
    bad: "נא למלא שם, כתובת אימייל תקינה והודעה של 10 תווים לפחות.",
    ok: "תודה! תוכנת המייל שלך אמורה להיפתח עכשיו עם ההודעה מוכנה. לוחצים שם על שליחה. אם לא נפתח כלום, כתבו ל-"
  } : {
    bad: "Please fill in your name, a valid email address and a message of at least 10 characters.",
    ok: "Thank you! Your email app should open now with the message ready. Press Send there. If nothing opens, please write to "
  };
  function say(t, c) { status.textContent = t; status.className = c || ""; }
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = form.elements, ok = true;
    var name = f.name.value.trim(), email = f.email.value.trim(), msg = f.message.value.trim();
    [["name", name.length >= 2], ["email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)], ["message", msg.length >= 10]]
      .forEach(function (c) { f[c[0]].classList.toggle("bad", !c[1]); f[c[0]].setAttribute("aria-invalid", c[1] ? "false" : "true"); if (!c[1]) ok = false; });
    if (!ok) { say(T.bad, "err"); return; }
    if (f.website.value) { form.reset(); return; }
    var to = form.getAttribute("data-email"), app = form.getAttribute("data-app"), page = form.getAttribute("data-page");
    var body = msg + "\n\nName: " + name + "\nReply to: " + email + "\nSent from: " + page;
    window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(app + " - message from " + name) +
      "&body=" + encodeURIComponent(body.replace(/\r?\n/g, "\r\n"));
    say(T.ok + to + ".", "ok");
  });
})();
