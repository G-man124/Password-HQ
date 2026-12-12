const $ = selector => document.querySelector(selector);
const passwordInput = $("#password");

function evaluate(password) {
  if (!password) {
    return {
      score: 0,
      label: "Waiting for input",
      message: "Longer, unique passwords are generally harder to guess.",
      types: 0,
      repeated: false
    };
  }

  let score = 0;
  const types = [
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password)
  ].filter(Boolean).length;
  const repeated = /(.)\1{2,}/.test(password);

  if (password.length >= 12) score++;
  if (password.length >= 16) score++;
  if (types >= 3) score++;
  if (!repeated) score++;

  score = Math.max(0, Math.min(4, score));
  const labels = ["Very weak", "Weak", "Fair", "Good", "Strong"];

  let message = "Good basics. Make sure it’s unique to this account.";
  if (password.length < 12) message = "Try using at least 12 characters.";
  else if (repeated) message = "Avoid long runs of repeated characters.";
  else if (types < 3) message = "Using a mix of character types may help.";

  return { score, label: labels[score], message, types, repeated };
}

function updateCheck() {
  const password = passwordInput.value;
  const result = evaluate(password);
  const colors = ["#ff6b6b", "#ff9f43", "#ffd166", "#73d69a", "#94f0c3"];

  // Update progress bar width and color
  $("#meterFill").style.width = `${result.score * 25}%`;
  $("#meterFill").style.background = colors[result.score];

  // Update aria-valuenow for accessibility
  const progressBar = $('[role="progressbar"]');
  progressBar.setAttribute("aria-valuenow", result.score);

  // Update other UI elements
  $("#strength").textContent = result.label;
  $("#feedback").textContent = result.message;
  $("#lengthLabel").textContent =
    `${password.length} ${password.length === 1 ? "character" : "characters"}`;

  // Update checklist
  $("#ruleLength").classList.toggle("pass", password.length >= 12);
  $("#ruleLong").classList.toggle("pass", password.length >= 16);
  $("#ruleTypes").classList.toggle("pass", result.types >= 3);
  $("#ruleRepeat").classList.toggle("pass", password.length > 0 && !result.repeated);
}

// Ensure the updateCheck function is called on input
passwordInput.addEventListener("input", updateCheck);

$("#revealButton").addEventListener("click", event => {
  const show = passwordInput.type === "password";
  passwordInput.type = show ? "text" : "password";
  event.currentTarget.textContent = show ? "Hide" : "Show";
});

function randomInt(max) {
  const values = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / max) * max;
  let value;
  do {
    crypto.getRandomValues(values);
    value = values[0];
  } while (value >= limit);
  return value % max;
}

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function generatePassword(length) {
  const skip = $("#skipAmbiguous").checked;
  const clean = set => skip ? set.replace(/[iloILO01]/g, "") : set;
  const lower = clean("abcdefghijklmnopqrstuvwxyz");
  const upper = clean("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  const digits = clean("0123456789");
  const symbols = clean("!@#$%^&*()-_=+?");

  let pool = lower;
  const required = [lower];

  if ($("#useUpper").checked) { pool += upper; required.push(upper); }
  if ($("#useDigits").checked) { pool += digits; required.push(digits); }
  if ($("#useSymbols").checked) { pool += symbols; required.push(symbols); }

  const chars = required.map(set => set[randomInt(set.length)]);
  while (chars.length < length) chars.push(pool[randomInt(pool.length)]);
  return shuffle(chars).join("");
}

$("#length").addEventListener("input", event => {
  $("#lengthValue").textContent = event.target.value;
});

document.querySelectorAll("[data-length]").forEach(button => {
  button.addEventListener("click", () => {
    $("#length").value = button.dataset.length;
    $("#lengthValue").textContent = button.dataset.length;
  });
});

$("#generateButton").addEventListener("click", () => {
  $("#generated").textContent = generatePassword(Number($("#length").value));
});

const wordList = [
  "amber","anchor","apricot","badger","bamboo","beacon","birch","breeze",
  "cactus","candle","cedar","cinder","clover","comet","coral","cricket",
  "daisy","delta","dolphin","drift","eagle","echo","elm","ember","falcon",
  "fern","fig","flint","forest","frost","garden","glacier","harbor","hazel",
  "heron","honey","island","ivory","jasmine","juniper","kiwi","lantern",
  "lemon","lotus","maple","marble","meadow","meteor","mint","moon","moss",
  "nectar","ocean","olive","orchid","otter","panda","pebble","pepper",
  "planet","plum","pocket","quartz","rabbit","rainbow","raven","river",
  "rocket","saffron","sailor","shadow","silver","sparrow","spruce","star",
  "stone","summer","tiger","timber","velvet","violet","walnut","willow",
  "winter","yonder"
];

$("#phraseButton").addEventListener("click", () => {
  const count = Number($("#wordCount").value);
  if (!Number.isInteger(count) || count < 4 || count > 8) {
    $("#phraseOutput").textContent = "Choose between 4 and 8 words.";
    return;
  }

  const words = Array.from({ length: count }, () => {
    let word = wordList[randomInt(wordList.length)];
    if ($("#titleCase").checked) {
      word = word[0].toUpperCase() + word.slice(1);
    }
    return word;
  });

  $("#phraseOutput").textContent = words.join($("#separator").value);
});

let toastTimer;

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1700);
}

async function copyText(text) {
  if (!text || text.includes("will appear here") || text.includes("Click generate")) {
    showToast("Generate something first");
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    showToast("Copied to clipboard");
  } catch {
    showToast("Clipboard access unavailable");
  }
}

$("#copyButton").addEventListener("click", () => copyText($("#generated").textContent));
$("#copyPhraseButton").addEventListener("click", () => copyText($("#phraseOutput").textContent));

$("#themeButton").addEventListener("click", event => {
  const root = document.documentElement;
  const light = root.dataset.theme !== "light";
  root.dataset.theme = light ? "light" : "dark";
  event.currentTarget.textContent = light ? "🌙 Dark mode" : "☀️ Light mode";
});
