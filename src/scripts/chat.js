// Typed questions go to the AI in worker/index.ts. The buttons use the prepared answers below,
// and so does a typed question when the AI is off, busy or not reachable.
import { priceOf } from "./prices.js";

var QUICK = [
  { label: "How much does it cost?", key: "price" },
  { label: "Do you build websites?", key: "build" },
  { label: "How long does it take?", key: "time" },
  { label: "How do I send my files?", key: "files" },
  { label: "How do I pay?", key: "payment" },
  { label: "Talk to a person", key: "human" }
];

var REPLIES = {
  greeting: "Hi! How can we help you? Pick a question below or type your own.",
  services: "Two kinds of work:\n- Create: photo, video and multimedia editing\n- Build: small business websites and custom software",
  build: "Yes! We build small business websites. The price starts at {business-website}. We also make custom software, such as booking systems and internal tools. Its price depends on what you need, so describe your idea in the quote form and we will send you a price.",
  price: "Starting prices:\n- Photo editing starts at {photo-editing} per photo\n- Video editing starts at {video-editing} per video\n- Multimedia starts at {multimedia-editing} per project\n- Small business website starts at {business-website}\n- Custom software: ask us for a quote\nSend the details with the quote form for an exact price.",
  time: "Photo and video edits take less than 24 hours, or sooner if it is urgent. Tell us your deadline in the form. Websites get a timeline we agree on before we start.",
  files: "Use the Get a quote form. Paste a link to your files from Google Drive, Dropbox or anywhere else.",
  payment: "We accept PayPal, GCash, Maya, GoTyme and bank transfer. We show you a preview first. If you like it, you pay, then we send the final files.",
  revisions: "Small revisions are free. Just tell us what to change.",
  human: "Sure. Leave your email in the quote form, or message us on Reddit, Messenger, Instagram or Discord, and one of us will reply directly.",
  thanks: "You're welcome! Anything else?",
  fallback: "Thanks for your message. For an exact quote, send us the details with the quote form and we will reply soon."
};

var RULES = [
  { key: "build", words: ["website", "web site", "app", "software", "system", "landing", "code", "program", "develop", "build", "site"] },
  { key: "price", words: ["price", "cost", "how much", "magkano", "pila", "rate", "quote", "budget"] },
  { key: "time", words: ["how long", "time", "days", "deadline", "rush", "kailan", "when", "fast"] },
  { key: "files", words: ["send", "file", "upload", "drive", "dropbox", "link"] },
  { key: "payment", words: ["pay", "gcash", "maya", "gotyme", "bank", "paypal", "bayad"] },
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

function preparedReply(key) {
  return (REPLIES[key] || REPLIES.fallback).replace(/\{([a-z-]+)\}/g, function (_, id) { return priceOf(id); });
}

function askAI(history) {
  var messages = history.slice(-11).map(function (m) {
    return { role: m.role === "user" ? "user" : "assistant", content: m.text };
  });
  while (messages[0].role !== "user") messages.shift(); // the API needs a visitor message first
  return fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: messages }),
    signal: AbortSignal.timeout(25000)
  }).then(function (res) {
    if (!res.ok) throw new Error("Chat error " + res.status);
    return res.json();
  }).then(function (data) { return data.reply; });
}

// Input: { key, text, history }. The key is set only for the buttons.
function getReply(input) {
  if (!input.key) {
    return askAI(input.history).catch(function () { return preparedReply(matchKey(input.text)); });
  }
  return new Promise(function (resolve) {
    setTimeout(function () { resolve(preparedReply(input.key)); }, 550);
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
