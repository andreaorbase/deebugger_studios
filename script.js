(function () {
  "use strict";

  // ---------------------------------------------------------------
  // Settings: fill these in when the real accounts are ready.
  // Leave a value empty ("") to keep the placeholder behaviour.
  // ---------------------------------------------------------------
  var CONFIG = {
    reddit: "",       // e.g. "https://www.reddit.com/message/compose/?to=yourusername"
    messenger: "",    // e.g. "https://m.me/yourpage"
    instagram: "",    // e.g. "https://ig.me/m/yourusername"
    discord: "",      // e.g. "https://discord.gg/yourinvite"
    quoteUrl: "",     // main "Get a quote" button. Empty = scroll to the form. Could be the Messenger link.
    pesosPerDollar: 64, // used by the "Show in US dollars" button. Update it now and then.
    formEndpoint: ""  // e.g. a Formspree or Getform URL that accepts file uploads
  };

  var toastEl = document.getElementById("toast");
  var toastTimer;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2600);
  }

  // ---------------------------------------------------------------
  // Quote button and DM links
  // ---------------------------------------------------------------
  if (CONFIG.quoteUrl) {
    document.querySelectorAll(".js-quote").forEach(function (a) {
      a.href = CONFIG.quoteUrl;
      a.target = "_blank";
      a.rel = "noopener";
    });
  }
  var DM_NAMES = { reddit: "Reddit", messenger: "Messenger", instagram: "Instagram", discord: "Discord" };
  document.querySelectorAll(".js-dm").forEach(function (a) {
    var url = CONFIG[a.getAttribute("data-dm")];
    if (url) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.addEventListener("click", function () {
        toast(DM_NAMES[a.getAttribute("data-dm")] + " link coming soon. Use the quick form for now.");
      });
    }
  });

  // ---------------------------------------------------------------
  // Before / after sliders
  // ---------------------------------------------------------------
  document.querySelectorAll(".ba-frame").forEach(function (fig) {
    var range = fig.querySelector(".ba-range");
    function set() { fig.style.setProperty("--pos", range.value + "%"); }
    range.addEventListener("input", set);
    set();
  });

  // ---------------------------------------------------------------
  // Services: per-service links, quote buttons, copy link
  // ---------------------------------------------------------------
  var select = document.getElementById("service-select");
  var HASH_TO_SERVICE = {
    "photo-editing": "Photo editing",
    "video-editing": "Video editing",
    "multimedia-editing": "Multimedia editing",
    "landing-page": "Landing page",
    "business-website": "Small business website",
    "web-apps": "Web or mobile app",
    "launch-kit": "Launch kit bundle"
  };
  function applyHash() {
    var h = location.hash.replace("#", "");
    if (HASH_TO_SERVICE[h]) select.value = HASH_TO_SERVICE[h];
  }
  window.addEventListener("hashchange", applyHash);
  applyHash();

  document.querySelectorAll(".js-service").forEach(function (a) {
    a.addEventListener("click", function () { select.value = a.getAttribute("data-service"); });
  });

  // ---------------------------------------------------------------
  // Prices: set in pesos in index.html (data-php), shown in dollars on request
  // ---------------------------------------------------------------
  var currency = "php";
  var currencyBtn = document.getElementById("currency");
  function money(pesos) {
    return currency === "php"
      ? "\u20b1" + pesos.toLocaleString("en-US")
      : "$" + Math.max(1, Math.round(pesos / CONFIG.pesosPerDollar)).toLocaleString("en-US");
  }
  function priceOf(id) {
    return money(Number(document.querySelector("#" + id + " .price").getAttribute("data-php")));
  }
  function showPrices() {
    document.querySelectorAll(".price").forEach(function (el) {
      el.querySelector(".amount").textContent = money(Number(el.getAttribute("data-php")));
    });
    currencyBtn.textContent = currency === "php" ? "Show in US dollars" : "Show in pesos";
  }
  currencyBtn.addEventListener("click", function () {
    currency = currency === "php" ? "usd" : "php";
    showPrices();
  });
  showPrices();

  // ---------------------------------------------------------------
  // Drop form
  // ---------------------------------------------------------------
  var form = document.getElementById("drop-form");
  var status = document.getElementById("form-status");
  var drop = document.getElementById("drop");
  var fileInput = document.getElementById("file-input");
  var fileNames = document.getElementById("file-names");

  function showFiles() {
    var n = fileInput.files.length;
    fileNames.textContent = n === 0 ? "Drop files here or click to upload"
      : n === 1 ? fileInput.files[0].name
      : n + " files selected";
  }
  fileInput.addEventListener("change", showFiles);
  ["dragenter", "dragover"].forEach(function (ev) {
    drop.addEventListener(ev, function () { drop.classList.add("is-over"); });
  });
  ["dragleave", "drop"].forEach(function (ev) {
    drop.addEventListener(ev, function () { drop.classList.remove("is-over"); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = form.elements.email;
    var details = form.elements.details;
    var bad = false;
    [email, details].forEach(function (el) {
      var ok = el.value.trim() !== "" && el.checkValidity();
      el.classList.toggle("is-invalid", !ok);
      if (!ok) bad = true;
    });
    status.className = "form-status";
    if (bad) {
      status.textContent = "Please add your email and what you want done.";
      status.classList.add("err");
      return;
    }
    if (!CONFIG.formEndpoint) {
      status.textContent = "Thanks! Online sending is not switched on yet, so please DM us your files for now.";
      status.classList.add("err");
      return;
    }
    status.textContent = "Sending...";
    fetch(CONFIG.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        showFiles();
        status.textContent = "Got it! We will email you a quote soon.";
        status.classList.add("ok");
      })
      .catch(function () {
        status.textContent = "Something went wrong. Please try again or DM us.";
        status.classList.add("err");
      });
  });

  // ---------------------------------------------------------------
  // Chat (secondary). Canned replies for now.
  // To add AI price quotation later, replace getReply() with a call
  // to your quote endpoint. It already returns a Promise.
  // ---------------------------------------------------------------
  var QUICK = [
    { label: "How much does it cost?", key: "price" },
    { label: "Do you build websites and apps?", key: "build" },
    { label: "How long does it take?", key: "time" },
    { label: "How do I send my files?", key: "files" },
    { label: "How do I pay?", key: "payment" },
    { label: "Talk to a person", key: "human" }
  ];

  var REPLIES = {
    greeting: "Hi! How can we help you? Pick a question below or type your own.",
    services: "Two kinds of work:\n- Create: photo, video and multimedia editing\n- Build: landing pages, small business websites, and web or mobile apps",
    build: "Yes! We build landing pages (from {landing-page}), small business websites (from {business-website}) and web or mobile apps (from {web-apps}). Describe your idea in the form below for a quote.",
    price: "Starting prices:\n- Photo editing from {photo-editing} per photo\n- Video editing from {video-editing} per video\n- Multimedia from {multimedia-editing} per project\n- Landing page from {landing-page}\n- Business website from {business-website}\n- Apps from {web-apps}\nSend your files with the form below for an exact quote.",
    time: "Photo and video edits are usually done in 24 to 48 hours. Websites and apps get a timeline we agree on before we start.",
    files: "Use the Get a quote form on this page. Upload files or paste a Google Drive or Dropbox link.",
    payment: "We accept PayPal, GCash and bank transfer. You get a quote first, then pay to start.",
    revisions: "Small revisions are free. Just tell us what to change.",
    human: "Sure. Leave your email in the form below, or message us on Reddit, Messenger, Instagram or Discord, and one of us will reply directly.",
    thanks: "You're welcome! Anything else?",
    fallback: "Thanks for your message. For an exact quote, send your files with the form below and we will reply soon."
  };

  var RULES = [
    { key: "build", words: ["website", "web site", "app", "landing", "code", "program", "develop", "build", "site"] },
    { key: "price", words: ["price", "cost", "how much", "magkano", "pila", "rate", "quote", "budget"] },
    { key: "time", words: ["how long", "time", "days", "deadline", "rush", "kailan", "when", "fast"] },
    { key: "files", words: ["send", "file", "upload", "drive", "dropbox", "link"] },
    { key: "payment", words: ["pay", "gcash", "bank", "paypal", "bayad"] },
    { key: "revisions", words: ["revision", "revise", "change", "redo"] },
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
      setTimeout(function () { 
        var reply = REPLIES[key] || REPLIES.fallback;
        resolve(reply.replace(/\{([a-z-]+)\}/g, function (_, id) { return priceOf(id); }));
      }, 550);
    });
  }

  var chat = document.getElementById("chat");
  var toggle = document.getElementById("chat-toggle");
  var closeBtn = document.getElementById("chat-close");
  var log = document.getElementById("chat-log");
  var quick = document.getElementById("chat-quick");
  var chatForm = document.getElementById("chat-form");
  var input = document.getElementById("chat-input");
  var history = [];
  var busy = false;
  var started = false;

  function addMessage(text, who) {
    var el = document.createElement("div");
    el.className = "msg " + who;
    el.textContent = text;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    history.push({ role: who, text: text });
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

  function setOpen(open) {
    chat.hidden = !open;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open && !started) {
      started = true;
      addMessage(REPLIES.greeting, "bot");
    }
    if (open) input.focus();
  }
  toggle.addEventListener("click", function () { setOpen(chat.hidden); });
  closeBtn.addEventListener("click", function () { setOpen(false); toggle.focus(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !chat.hidden) setOpen(false); });

  QUICK.forEach(function (q) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = q.label;
    b.addEventListener("click", function () { ask(q.label, q.key); });
    quick.appendChild(b);
  });

  chatForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    input.value = "";
    ask(text);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
