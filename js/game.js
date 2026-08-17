(() => {
  const SAVE_KEY = "shopGoose.v1";
  const TICK_MS = 1000;
  const HOUR = 60 * 60 * 1000;

  const $ = (id) => document.getElementById(id);
  const clamp = (n, a = 0, b = 100) => Math.max(a, Math.min(b, n));

  const audio = {
    on: true,
    ctx: null,
    ensure() {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === "suspended") this.ctx.resume();
      return this.ctx;
    },
    beep(freq, dur = 0.12, type = "square", gain = 0.04) {
      if (!this.on) return;
      const ctx = this.ensure();
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.value = gain;
      osc.connect(g).connect(ctx.destination);
      osc.start();
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      osc.stop(ctx.currentTime + dur);
    },
    honk() {
      this.beep(220, 0.18, "sawtooth", 0.05);
      setTimeout(() => this.beep(180, 0.22, "sawtooth", 0.05), 90);
    },
    weld() {
      if (!this.on) return;
      const ctx = this.ensure();
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.18, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      const src = ctx.createBufferSource();
      const g = ctx.createGain();
      src.buffer = buffer;
      g.gain.value = 0.08;
      src.connect(g).connect(ctx.destination);
      src.start();
    }
  };

  const defaultState = () => ({
    version: 1,
    name: "SHOP GOOSE",
    createdAt: Date.now(),
    lastTick: Date.now(),
    hunger: 72,
    mood: 70,
    energy: 80,
    chaos: 18,
    grind: 0,
    sleeping: false,
    hasChain: false,
    runaway: false,
    eggs: [],
    keMode: false,
    theme: "day",
    muted: false
  });

  let state = defaultState();
  let poseTimer = null;
  let eventTimer = null;
  let konami = [];
  const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
  let typed = "";
  let chainClicks = 0;

  function save() {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    $("save-pill").textContent = "SAVED " + new Date().toLocaleTimeString();
  }

  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const data = { ...defaultState(), ...JSON.parse(raw) };
      if (data.shade && !data.theme) {
        data.theme = data.shade === "inspect" ? "day" : data.shade;
      }
      if (Array.isArray(data.eggs)) {
        data.eggs = data.eggs.map((id) => (id === "ghpc" ? "shop" : id));
      }
      return data;
    } catch {
      return null;
    }
  }

  function showPanel(id) {
    document.querySelectorAll(".panel").forEach((p) => p.classList.add("hidden"));
    $(id).classList.remove("hidden");
    $("action-pad").classList.toggle("hidden", id !== "panel-play");
  }

  function toast(msg, ms = 3200) {
    const el = $("toast");
    el.hidden = false;
    el.textContent = msg;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.hidden = true; }, ms);
  }

  function unlock(id) {
    if (!id || state.eggs.includes(id)) return;
    state.eggs.push(id);
    save();
  }

  function setPose(name, ms = 700) {
    const wrap = $("goose-wrap");
    wrap.classList.remove("idle", "honk", "eat", "weld", "sleep", "sad", "chaos");
    wrap.classList.add(name);
    $("zzz").classList.toggle("hidden", name !== "sleep");
    clearTimeout(poseTimer);
    if (name !== "sleep" && name !== "sad") {
      poseTimer = setTimeout(() => {
        wrap.classList.remove(name);
        wrap.classList.add(moodPose());
      }, ms);
    }
  }

  function moodPose() {
    if (state.sleeping) return "sleep";
    if (state.hunger < 22 || state.mood < 22) return "sad";
    if (state.chaos > 78) return "chaos";
    return "idle";
  }

  function speak(text) {
    const el = $("speech");
    el.textContent = text;
    el.classList.remove("hidden");
    clearTimeout(speak._t);
    speak._t = setTimeout(() => el.classList.add("hidden"), 1400);
  }

  function sparkBurst(count = 10) {
    const layer = $("sparks");
    const rect = $("tama-device").getBoundingClientRect();
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      s.style.left = rect.left + rect.width * (0.35 + Math.random() * 0.3) + "px";
      s.style.top = rect.top + rect.height * (0.4 + Math.random() * 0.2) + "px";
      s.style.setProperty("--dx", (Math.random() * 80 - 40) + "px");
      s.style.setProperty("--dy", (40 + Math.random() * 90) + "px");
      layer.appendChild(s);
      setTimeout(() => s.remove(), 900);
    }
  }

  function applyOffline() {
    const now = Date.now();
    const hours = Math.min(36, (now - state.lastTick) / HOUR);
    if (hours <= 0.01) {
      state.lastTick = now;
      return;
    }
    const factor = hours;
    state.hunger = clamp(state.hunger - 7 * factor);
    state.mood = clamp(state.mood - 5 * factor);
    state.energy = clamp(state.sleeping ? state.energy + 10 * factor : state.energy - 4 * factor);
    state.chaos = clamp(state.chaos + 3 * factor);
    if (state.hunger < 8 && state.mood < 12 && state.energy < 12) state.runaway = true;
    state.lastTick = now;
  }

  function dayNumber() {
    return Math.max(1, Math.floor((Date.now() - state.createdAt) / 86400000) + 1);
  }

  function shopClock() {
    try {
      return new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "America/Los_Angeles"
      });
    } catch {
      return new Date().toTimeString().slice(0, 5);
    }
  }

  function renderMeters() {
    const map = {
      hunger: state.hunger,
      mood: state.mood,
      energy: state.energy,
      chaos: state.chaos,
      grind: Math.min(100, (state.grind % 100))
    };
    Object.entries(map).forEach(([k, v]) => {
      const bar = $("bar-" + k);
      bar.style.width = v + "%";
      bar.parentElement.parentElement.classList.toggle("low", k !== "chaos" && k !== "grind" && v < 22);
    });
  }

  function renderGoose() {
    const stage = stageFor(state.grind);
    const wrap = $("goose-wrap");
    wrap.classList.remove("gosling", "shop", "fancy", "lead", "legend");
    wrap.classList.add(stage.id);
    if (state.hasChain || ["fancy", "lead", "legend"].includes(stage.id)) {
      $("g-chain").classList.remove("hidden");
    } else {
      $("g-chain").classList.add("hidden");
    }
    $("hud-name").textContent = state.name;
    $("hud-stage").textContent = stage.label;
    $("hud-day").textContent = "DAY " + dayNumber();
    $("hud-clock").textContent = "SHOP " + shopClock();
    $("scene").classList.toggle("messy", state.chaos > 62);
    if (!wrap.classList.contains("honk") && !wrap.classList.contains("eat") && !wrap.classList.contains("weld")) {
      wrap.classList.remove("idle", "sleep", "sad", "chaos");
      wrap.classList.add(moodPose());
    }
  }

  function ticker(msg) {
    $("ticker").textContent = msg;
  }

  function bump(stat, amt) {
    state[stat] = clamp(state[stat] + amt, 0, stat === "grind" ? 9999 : 100);
  }

  function maybeRunaway() {
    if (state.hunger <= 2 && state.mood <= 5) {
      state.runaway = true;
      state.sleeping = false;
      showPanel("panel-runaway");
      $("runaway-copy").textContent = pick(LORE.runaway);
      save();
    }
  }

  function evolveCheck() {
    const stage = stageFor(state.grind);
    if (stage.id !== evolveCheck._last && evolveCheck._last) {
      ticker(stage.label + " UNLOCKED. " + stage.blurb);
      speak(stage.label);
      audio.beep(520, 0.15, "square", 0.05);
      if (stage.id === "fancy") state.hasChain = true;
    }
    evolveCheck._last = stage.id;
  }

  function fireEvent(forced) {
    if (state.runaway || $("panel-play").classList.contains("hidden")) return;
    const pool = forced ? LORE.events.filter((e) => e.id === forced) : LORE.events;
    const rareRoll = Math.random();
    let event = pick(pool);
    if (!forced) {
      const rares = LORE.events.filter((e) => e.rare);
      if (rareRoll > 0.97 && rares.length) event = pick(rares);
    }
    if (event.hunger) bump("hunger", event.hunger);
    if (event.mood) bump("mood", event.mood);
    if (event.energy) bump("energy", event.energy);
    if (event.chaos) bump("chaos", event.chaos);
    if (event.grind) bump("grind", event.grind);
    ticker(event.title.toUpperCase() + ": " + event.text);
    unlock(event.egg);
    const scene = $("scene");
    scene.classList.remove("show-barbie", "show-cart", "show-chopper");
    if (event.prop) {
      scene.classList.add("show-" + event.prop);
      setTimeout(() => scene.classList.remove("show-" + event.prop), 5000);
    }
    if (event.sally) {
      const s = $("sally");
      s.hidden = false;
      s.replaceWith(s.cloneNode(true));
      const fresh = $("sally");
      fresh.hidden = false;
      setTimeout(() => { fresh.hidden = true; }, 4500);
    }
    save();
    render();
  }

  function act(kind) {
    if (state.runaway) return;
    audio.beep(380, 0.07, "square", 0.03);
    state.sleeping = kind === "nap";

    if (kind === "feed") {
      if (state.hunger > 92) return ticker("Goose is full. Would still steal a burrito.");
      bump("hunger", 22);
      bump("mood", 6);
      bump("chaos", 4);
      bump("grind", 3);
      setPose("eat");
      speak("CHOMP");
      ticker(pick(LORE.feeds));
    }
    if (kind === "honk") {
      bump("mood", 18);
      bump("energy", -6);
      bump("chaos", 8);
      bump("grind", 4);
      setPose("honk");
      audio.honk();
      speak(pick(LORE.speeches));
      ticker(pick(LORE.honks));
    }
    if (kind === "weld") {
      bump("grind", 14);
      bump("energy", -10);
      bump("chaos", 10);
      bump("mood", 5);
      setPose("weld");
      audio.weld();
      $("weld-flash").classList.remove("go");
      void $("weld-flash").offsetWidth;
      $("weld-flash").classList.add("go");
      sparkBurst(14);
      speak("ARC");
      ticker(pick(LORE.welds));
      applyTheme("grind", false);
      setTimeout(() => applyTheme(state.theme || "day", false), 700);
    }
    if (kind === "nap") {
      bump("energy", 28);
      bump("hunger", -6);
      bump("chaos", -8);
      bump("grind", 2);
      setPose("sleep", 4000);
      ticker(pick(LORE.naps));
    }
    if (kind === "chain") {
      chainClicks += 1;
      if (stageFor(state.grind).minGrind < 90 && !state.hasChain) {
        ticker("Chain unlocks when Goose makes Shop Goose. Keep grinding.");
      } else {
        state.hasChain = true;
        bump("mood", 12);
        bump("grind", 6);
        setPose("honk");
        speak("BLING");
        ticker(pick(LORE.chains));
        if (chainClicks >= 5) {
          unlock("chain5");
          toast("Always in style, wearing his flashy chain.");
        }
      }
    }
    if (kind === "hose") {
      bump("chaos", -26);
      bump("energy", -4);
      bump("mood", state.chaos > 70 ? 8 : -4);
      bump("grind", 3);
      ticker(pick(LORE.hoses));
      $("scene").classList.remove("messy");
    }

    evolveCheck();
    maybeRunaway();
    save();
    render();
  }

  function applyTheme(mode, persist = true) {
    const labels = { day: "DAY MODE", grind: "GRIND MODE", night: "NIGHT MODE" };
    const legacy = { inspect: "day" };
    const next = labels[mode] ? mode : legacy[mode] || "day";
    $("tama-device").dataset.theme = next;
    $("theme-label").textContent = labels[next];
    if (persist) {
      state.theme = next;
      save();
    }
  }

  function cycleTheme(shift) {
    if (shift) {
      state.keMode = !state.keMode;
      document.body.classList.toggle("ke-mode", state.keMode);
      unlock("ke-mode");
      toast(state.keMode
        ? "Keyboard Engineer Mode: according to my calculations this goose needs 0.3 more honks."
        : "Keyboard Engineer Mode disengaged. Building resumes.");
      save();
      return;
    }
    const cycle = { day: "grind", grind: "night", night: "day" };
    applyTheme(cycle[state.theme] || "day");
    audio.beep(260, 0.08, "triangle", 0.03);
  }

  function renderCodex() {
    $("codex-list").innerHTML = LORE.codex.map((entry) => {
      const found = state.eggs.includes(entry.id);
      return `<li class="${found ? "found" : ""}"><strong>${found ? entry.name : "???"}</strong><br>${found ? entry.hint : "Locked shop lore"}</li>`;
    }).join("");
  }

  function render() {
    if (state.runaway) {
      showPanel("panel-runaway");
      return;
    }
    renderMeters();
    renderGoose();
  }

  function startPlay() {
    showPanel("panel-play");
    applyTheme(state.theme || "day", false);
    document.body.classList.toggle("ke-mode", state.keMode);
    $("btn-mute").textContent = state.muted ? "SOUND OFF" : "SOUND ON";
    audio.on = !state.muted;
    evolveCheck._last = stageFor(state.grind).id;
    render();
    ticker(state.grind < 10
      ? "Gosling on deck. Don't roll over it."
      : state.name + " is getting in the way.");
    clearInterval(eventTimer);
    eventTimer = setInterval(() => {
      if (Math.random() < 0.42) fireEvent();
    }, 28000);
  }

  function tick() {
    if ($("panel-play").classList.contains("hidden")) return;
    if (state.runaway) return;
    const step = 0.045;
    bump("hunger", -step * 1.1);
    bump("mood", -step * 0.8);
    bump("energy", state.sleeping ? step * 1.4 : -step * 0.55);
    bump("chaos", step * 0.35);
    state.lastTick = Date.now();
    $("hud-clock").textContent = "SHOP " + shopClock();
    maybeRunaway();
    renderMeters();
    renderGoose();
    if (Math.random() < 0.01) save();
  }

  function hatch() {
    const name = ($("goose-name-input").value || "SHOP GOOSE").trim().toUpperCase().slice(0, 14);
    state = defaultState();
    state.name = name || "SHOP GOOSE";
    save();
    audio.honk();
    sparkBurst(18);
    startPlay();
    ticker("Egg cracked. " + state.name + " is already in the way.");
  }

  function lureHome() {
    state.runaway = false;
    state.hunger = 55;
    state.mood = 48;
    state.energy = 40;
    state.chaos = 30;
    bump("grind", 5);
    save();
    startPlay();
    ticker("Honked them out of the trees. North Idaho almost won.");
    audio.honk();
  }

  function boot() {
    const existing = load();
    $("boot-status").textContent = existing
      ? (existing.name || "SHOP GOOSE") + " IS STILL IN THE EGG"
      : "PRESS B TO WAKE";
    $("btn-clock-in").textContent = existing ? "RESUME" : "WAKE UP";
    showPanel("panel-boot");
  }

  $("btn-clock-in").addEventListener("click", () => {
    audio.ensure();
    const existing = load();
    if (existing) {
      state = existing;
      applyOffline();
      save();
      if (state.runaway) {
        showPanel("panel-runaway");
        $("runaway-copy").textContent = pick(LORE.runaway);
        return;
      }
      startPlay();
    } else {
      showPanel("panel-hatch");
    }
  });

  $("btn-hatch").addEventListener("click", hatch);
  $("goose-name-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") hatch();
  });
  $("btn-lure").addEventListener("click", lureHome);

  document.getElementById("action-pad").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    if (btn) act(btn.dataset.act);
  });

  $("btn-c").addEventListener("click", (e) => cycleTheme(e.shiftKey));

  $("btn-a").addEventListener("click", () => {
    audio.beep(340, 0.06, "square", 0.03);
    if (!$("panel-play").classList.contains("hidden")) act("honk");
  });

  $("btn-b").addEventListener("click", () => {
    audio.beep(400, 0.06, "square", 0.03);
    if (!$("panel-boot").classList.contains("hidden")) $("btn-clock-in").click();
    else if (!$("panel-hatch").classList.contains("hidden")) hatch();
    else if (!$("panel-play").classList.contains("hidden")) act("feed");
    else if (!$("panel-runaway").classList.contains("hidden")) $("btn-lure").click();
  });

  document.querySelectorAll(".sticker").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.egg;
      toast(LORE.stickers[id]);
      audio.beep(300, 0.08, "triangle", 0.03);
    });
  });

  $("btn-codex").addEventListener("click", () => {
    renderCodex();
    showPanel("panel-codex");
  });
  $("btn-codex-back").addEventListener("click", () => {
    if (state.runaway) showPanel("panel-runaway");
    else if (!$("panel-hatch").classList.contains("hidden")) showPanel("panel-hatch");
    else if (localStorage.getItem(SAVE_KEY)) startPlay();
    else showPanel("panel-boot");
  });

  $("btn-mute").addEventListener("click", () => {
    state.muted = !state.muted;
    audio.on = !state.muted;
    $("btn-mute").textContent = state.muted ? "SOUND OFF" : "SOUND ON";
    save();
  });

  let resetHold;
  $("serial").addEventListener("pointerdown", () => {
    resetHold = setTimeout(() => {
      if (confirm("Factory reset the pocket egg? Shop Goose forgets this browser.")) {
        localStorage.removeItem(SAVE_KEY);
        state = defaultState();
        boot();
        toast("Egg memory wiped. Fresh honk incoming.");
      }
    }, 900);
  });
  ["pointerup", "pointerleave"].forEach((ev) => {
    $("serial").addEventListener(ev, () => clearTimeout(resetHold));
  });

  $("goose-wrap").addEventListener("click", () => {
    if (!$("panel-play").classList.contains("hidden")) act("honk");
  });

  window.addEventListener("keydown", (e) => {
    if (e.target.matches("input")) return;
    konami.push(e.key);
    if (konami.length > KONAMI.length) konami.shift();
    if (KONAMI.every((k, i) => konami[i] === k || konami[i] === k.toUpperCase())) {
      unlock("konami");
      document.body.style.setProperty("--lcd", "#10243a");
      toast("Leno Garage theme unlocked. Keep the handshake to yourself.");
      bump("grind", 25);
      bump("mood", 20);
      fireEvent("leno");
      konami = [];
    }
    typed += e.key.toLowerCase();
    if (typed.length > 8) typed = typed.slice(-8);
    if (typed.includes("honk")) {
      unlock("honkcode");
      typed = "";
      act("honk");
      toast("HONK code accepted. The flock heard that.");
    }
  });

  $("g-chain").addEventListener("click", (e) => {
    e.stopPropagation();
    act("chain");
  });

  setInterval(tick, TICK_MS);
  window.addEventListener("beforeunload", save);

  boot();
})();
