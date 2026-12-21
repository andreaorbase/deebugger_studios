(function () {
  "use strict";

  // ---------------------------------------------------------------
  // Chat: canned replies for now.
  // To add AI price quotation later, replace getReply() with a call
  // to your quote endpoint. It already returns a Promise, so the rest
  // of the chat (typing indicator, rendering) keeps working as is.
  // ---------------------------------------------------------------

  var QUICK = [
    { label: "What services do you offer?", key: "services" },
    { label: "How much does it cost?", key: "price" },
    { label: "How long does it take?", key: "time" },
    { label: "How do I send my files?", key: "files" },
    { label: "Talk to a person", key: "human" }
  ];

  var REPLIES = {
    greeting:
      "Hi! Welcome to Deebugger Studios. How can we help you today? Pick a question below or type your own.",
    services:
      "We do three kinds of work:\n- Photo editing: retouch, color grading, background removal\n- Video editing: event reels, short-form content, captions\n- Multimedia editing: montages, slideshows, social content packs",
    price:
      "Pricing depends on the size of the project, like the number of photos or the length of the video. Tell us what you have and we will send a quote. Instant price quotes are coming soon.",
    time:
      "Most photo sets are done in 1 to 3 days. Videos usually take 3 to 7 days depending on length. Rush jobs are possible, just ask.",
    files:
      "You can share your files through Google Drive, Dropbox or any download link. Send us the link and a short note on what you want done.",
    payment:
      "We accept GCash, bank transfer and PayPal. A down payment starts the project and the balance is due on delivery.",
    revisions:
      "Every project includes revisions so you get exactly what you want. Just tell us what to change.",
    human:
      "Sure. Leave your name and how to reach you (email or Facebook) and one of us will message you directly.",
    thanks: "You're welcome! Anything else we can help with?",
    fallback:
      "Thanks for your message. One of us will get back to you soon. In the meantime, you can pick one of the quick questions below."
  };

  // Keyword rules for typed messages. First match wins.
  var RULES = [
    { key: "price", words: ["price", "cost", "how much", "magkano", "pila", "rate", "quote", "budget"] },
    { key: "time", words: ["how long", "time", "days", "deadline", "rush", "kailan", "san-o", "when"] },
    { key: "files", words: ["send", "file", "upload", "drive", "dropbox", "link"] },
    { key: "payment", words: ["pay", "gcash", "bank", "paypal", "bayad"] },
    { key: "revisions", words: ["revision", "revise", "change", "edit again", "redo"] },
    { key: "services", words: ["service", "offer", "photo", "video", "multimedia", "edit", "reel", "montage"] },
    { key: "human", words: ["person", "human", "agent", "contact", "call", "talk"] },
    { key: "thanks", words: ["thank", "salamat", "ty"] },
    { key: "greeting", words: ["hi", "hello", "hey", "good morning", "good evening", "maayong"] }
  ];

  function matchKey(text) {
    var t = " " + text.toLowerCase() + " ";
    for (var i = 0; i < RULES.length; i++) {
      for (var j = 0; j < RULES[i].words.length; j++) {
        var w = RULES[i].words[j];
        var hit = w.length <= 3 ? new RegExp("\\b" + w + "\\b").test(t) : t.indexOf(w) !== -1;
        if (hit) return RULES[i].key;
      }
    }
    return "fallback";
  }

  // Hook for the future AI quote. Input: { key, text, history }.
  function getReply(input) {
    var key = input.key || matchKey(input.text);
    return new Promise(function (resolve) {
      setTimeout(function () { resolve(REPLIES[key] || REPLIES.fallback); }, 550);
    });
  }

  var log = document.getElementById("chat-log");
  var quick = document.getElementById("chat-quick");
  var form = document.getElementById("chat-form");
  var input = document.getElementById("chat-input");
  var history = [];
  var busy = false;

  function addMessage(text, who) {
    var el = document.createElement("div");
    el.className = "msg " + who;
    el.textContent = text;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    history.push({ role: who, text: text });
    return el;
  }

  function ask(text, key) {
    if (busy || !text) return;
    busy = true;
    addMessage(text, "user");
    var typing = document.createElement("div");
    typing.className = "msg bot typing";
    typing.textContent = "...";
    log.appendChild(typing);
    log.scrollTop = log.scrollHeight;
    getReply({ key: key, text: text, history: history.slice() }).then(function (reply) {
      typing.remove();
      addMessage(reply, "bot");
      busy = false;
    });
  }

  QUICK.forEach(function (q) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = q.label;
    b.addEventListener("click", function () { ask(q.label, q.key); });
    quick.appendChild(b);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    input.value = "";
    ask(text);
  });

  addMessage(REPLIES.greeting, "bot");

  // ---------------------------------------------------------------
  // Portfolio filter
  // ---------------------------------------------------------------
  var filters = document.querySelectorAll(".filter");
  var works = document.querySelectorAll(".work");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      works.forEach(function (w) {
        w.classList.toggle("is-hidden", f !== "all" && w.getAttribute("data-type") !== f);
      });
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
