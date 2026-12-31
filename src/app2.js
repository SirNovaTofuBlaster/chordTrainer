// ---- Keys, trainer, songs, tuning, reference, startup ----
let keyRoot = "G", keyMode = "major", progIdx = 0;
const MAJOR_RING = ["C","G","D","A","E","B","F#","Db","Ab","Eb","Bb","F"];
const MINOR_RING = ["A","E","B","F#","C#","G#","Eb","Bb","F","C","G","D"];
function arcPath(cx, cy, r0, r1, a0, a1) {
  const p = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)].map(n => n.toFixed(1)).join(" ");
  return `M ${p(r1, a0)} A ${r1} ${r1} 0 0 1 ${p(r1, a1)} L ${p(r0, a1)} A ${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
}
function renderCircle() {
  const cx = 170, cy = 170, onMajor = keyMode === "major";
  const idx = (onMajor ? MAJOR_RING : MINOR_RING).indexOf(keyRoot);
  let s = `<svg viewBox="0 0 340 340" role="img" aria-label="Circle of fifths">`;
  [["maj", MAJOR_RING, 112, 160, ""], ["min", MINOR_RING, 66, 110, " inner"]].forEach(([kind, names, r0, r1, cls]) => {
    names.forEach((name, i) => {
      const a0 = (i * 30 - 105) * Math.PI / 180, a1 = (i * 30 - 75) * Math.PI / 180, am = (i * 30 - 90) * Math.PI / 180, rm = (r0 + r1) / 2;
      const on = idx === i && (kind === "maj") === onMajor, rel = idx === i && !on;
      s += `<path class="seg${cls}${on ? " on" : ""}${rel ? " rel" : ""}" data-root="${name}" data-mode="${kind === "maj" ? "major" : "minor"}" d="${arcPath(cx, cy, r0, r1, a0, a1)}"/>`;
      s += `<text class="${kind === "min" ? "in" : ""}" x="${(cx + rm * Math.cos(am)).toFixed(1)}" y="${(cy + rm * Math.sin(am) + 4).toFixed(1)}" text-anchor="middle">${name}${kind === "min" ? "m" : ""}</text>`;
    });
  });
  $("circle").innerHTML = s + `</svg>`;
  $("circle").querySelectorAll("path").forEach(p => {
    p.setAttribute("tabindex", "0"); p.setAttribute("role", "button"); p.setAttribute("aria-label", p.dataset.root + " " + p.dataset.mode);
    const go = () => { keyRoot = p.dataset.root; keyMode = p.dataset.mode; syncKeyControls(); renderKeys(); };
    p.addEventListener("click", go);
    p.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  });
  // Count the sharps or flats from the key's own notes, so the text always matches the chords above.
  const names = scaleNotes(keyRoot, keyMode).map(n => n.name), acc = names.filter(n => n.length > 1), sharp = acc.some(n => n[1] === "#");
  const list = (sharp ? ["F#","C#","G#","D#","A#","E#","B#"] : ["Bb","Eb","Ab","Db","Gb","Cb","Fb"]).filter(n => acc.includes(n));
  const rel = spell(keyRoot, onMajor ? "6" : "b3"), ring = onMajor ? MINOR_RING : MAJOR_RING;
  const relAlt = ring.includes(rel) ? "" : ` (same as ${ring.find(r => pcOf(r) === pcOf(rel))})`;
  $("circle-note").textContent = `${keyRoot} ${keyMode}: ` + (acc.length ? `${acc.length} ${sharp ? "sharp" : "flat"}${acc.length > 1 ? "s" : ""} (${list.join(" ")})` : "no sharps or flats") + `. Its partner is ${rel}${relAlt} ${onMajor ? "minor" : "major"}, which uses the same notes.`;
}
function syncKeyControls() {
  keyRoot = bestRoot(keyRoot, SCALE[keyMode].f);
  $("key-root").innerHTML = rootOptions(SCALE[keyMode].f); $("key-root").value = keyRoot;
  if (PROGRESSIONS[progIdx].mode !== keyMode) progIdx = PROGRESSIONS.findIndex(p => p.mode === keyMode);
  $("prog").innerHTML = PROGRESSIONS.map((p, i) => p.mode === keyMode ? `<option value="${i}">${p.name}</option>` : "").join(""); $("prog").value = progIdx;
  document.querySelectorAll("[data-mode]").forEach(b => { if (b.classList.contains("chip")) b.setAttribute("aria-pressed", b.dataset.mode === keyMode); });
}
function renderKeys() {
  const chords = keyChords(keyRoot, keyMode), sev = $("sevenths").checked;
  $("keychords").innerHTML = chords.map(c => {
    const tid = sev ? c.seventh : c.tri, nm = chordName(c.root, tid), v = chordVoicings(c.root, tid)[0];
    return `<button type="button" class="kc" data-chord="${nm}" title="Open ${nm} in the chord finder"><span class="num">${sev && c.seventh === "m7b5" ? c.numeral.replace("°", "ø") : c.numeral}</span><span class="cname">${nm}</span>${v ? chordSVG(v, { names: false, label: nm }) : ""}</button>`;
  }).join("");
  const p = PROGRESSIONS[progIdx];
  $("prog-out").innerHTML = p.steps.map((st, i) => {
    const c = chords[st - 1], big5 = p.major5 && st === 5;
    const tid = big5 ? (sev ? "7" : "maj") : p.name.startsWith("12-bar") ? "7" : p.sevenths || sev ? c.seventh : c.tri;
    return `<button type="button" class="pc" data-chord="${chordName(c.root, tid)}"><b>${chordName(c.root, tid)}</b><small>${big5 ? "V" : c.numeral}</small></button>`;
  }).join("");
  $("prog-note").textContent = p.note;
  renderCircle();
}
function renderCapo() {
  const shape = $("capo-shape").value, pc = pcOf(shape);
  $("capo-table").innerHTML = Array.from({ length: 10 }, (_, c) => {
    const nm = PCBOTH[(pc + c) % 12].replace("/", " / ");
    return `<div><small>${c === 0 ? "No capo" : "Capo " + c}</small><b>${nm}</b></div>`;
  }).join("");
}
// Show any chord by name in the chord finder.
function openChord(name) { goTab("chords"); $("cfind").value = name; $("cfind").dispatchEvent(new Event("input")); $("res-name").scrollIntoView({ block: "center" }); }
function initKeys() {
  $("key-root").addEventListener("change", e => { keyRoot = e.target.value; renderKeys(); });
  $("sevenths").addEventListener("change", renderKeys);
  document.querySelectorAll("button[data-mode]").forEach(b => b.addEventListener("click", () => { keyMode = b.dataset.mode; syncKeyControls(); renderKeys(); }));
  $("prog").addEventListener("change", e => { progIdx = +e.target.value; renderKeys(); });
  ["keychords", "prog-out"].forEach(id => $(id).addEventListener("click", e => { const b = e.target.closest("[data-chord]"); if (b) openChord(b.dataset.chord); }));
  $("capo-shape").innerHTML = optionsOf(["C","A","G","E","D"], v => v + " shapes");
  $("capo-shape").value = "G"; $("capo-shape").addEventListener("change", renderCapo);
  syncKeyControls(); renderCapo();
}

// ---- Trainer ----
const PATTERNS = {
  four:    { lvl: 1, name: "Four downs  ↓ ↓ ↓ ↓", note: "The simplest one. A single strum on every beat. Start here.", songs: "Achy Breaky Heart, lots of slow songs", s: ["D","","D","","D","","D",""] },
  waltz:   { lvl: 1, name: "Waltz  ↓ ↓ ↓", note: "Three beats to the bar. Good for waltzes and other songs in three.", songs: "Silent Night", s: ["D","","D","","D",""] },
  eights:  { lvl: 1, name: "Eight downs  ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓", note: "A down on every half beat, with your hand swinging up in between and missing the strings. Fast, so start slow.", songs: "Three Little Birds, Yellow, Blitzkrieg Bop", s: ["D","D","D","D","D","D","D","D"] },
  rose:    { lvl: 2, name: "Four and a flick  ↓ ↓ ↓ ↓↑", note: "Four downs with one up at the very end of the bar. Good first step into adding ups.", songs: "Every Rose Has Its Thorn", s: ["D","","D","","D","","D","U"] },
  dud:     { lvl: 2, name: "Down, down-up  ↓ ↓↑ ↓↑ ↓↑", note: "A good next step once four downs feel easy.", songs: "", s: ["D","","D","U","D","U","D","U"] },
  eighths: { lvl: 2, name: "Steady eighths  ↓↑ ↓↑ ↓↑ ↓↑", note: "Constant down-up. Good for fast songs.", songs: "", s: ["D","U","D","U","D","U","D","U"] },
  wtwo:    { lvl: 2, name: "Waltz with ups  ↓ ↓↑ ↓↑", note: "Three beats to the bar, with ups on beats 2 and 3.", songs: "Norwegian Wood, The Only Exception", s: ["D","","D","U","D","U"] },
  ring:    { lvl: 3, name: "Gallop  ↓ ↓↑ ↓ ↓↑", note: "Down, down-up, down, down-up. Repeats twice a bar, so it feels like a horse trotting.", songs: "Ring of Fire, Sweet Home Alabama (verse)", s: ["D","","D","U","D","","D","U"] },
  riptide: { lvl: 3, name: "Riptide verse  ↓ ↓ ↑↓↑", note: "Down on 1, down on 2, miss beat 3 and then up, down, up. Count 1 2 (3) & 4 & and keep your hand swinging the whole time. Listen to the song and adjust, as people play it a few ways.", songs: "Riptide (verse), Radioactive (verse), Take Me Home, Country Roads", s: ["D","","D","","","U","D","U"] },
  folk:    { lvl: 3, name: "Folk strum  ↓ ↓↑ ↑↓↑", note: "The classic. Keep your hand swinging down and up the whole time and just miss the strings where there is a gap. If you only learn one, learn this one.", songs: "Brown Eyed Girl, Hotel California, Good Riddance, All of Me, Summer of 69, Riptide (chorus)", s: ["D","","D","U","","U","D","U"] },
  offbeat: { lvl: 3, name: "Offbeat  · ↑ · ↑ · ↑ · ↑", note: "Strum only on the 'and'. Gives a reggae feel.", songs: "", s: ["","U","","U","","U","","U"] },
};
// Extra patterns. The name's arrows are worked out from the pattern itself.
function arrowName(title, s) {
  const g = x => x === "D" ? "↓" : x === "U" ? "↑" : "";
  const out = [];
  for (let i = 0; i < s.length; i += 2) { const x = g(s[i]), y = g(s[i + 1]); out.push(!x && !y ? "·" : !x ? "·" + y : x + y); }
  return title + "  " + out.join(" ");
}
const mk = (lvl, title, note, songs, s) => ({ lvl, name: arrowName(title, s), note, songs, s });
const _ = "";
Object.assign(PATTERNS, {
  one:     mk(1, "One per bar", "A single down on beat 1 and let it ring. Good for very slow songs, and a gentle way to practise changing chords on time.", "", ["D",_,_,_,_,_,_,_]),
  two:     mk(1, "Two per bar", "Down on 1 and on 3. Slow ballad feel.", "", ["D",_,_,_,"D",_,_,_]),
  back:    mk(1, "Backbeat", "Strum only on beats 2 and 4, the way a snare drum does. Common in soul, reggae and pop.", "", [_,_,"D",_,_,_,"D",_]),
  three:   mk(1, "Three and a rest", "Three downs and a gap on beat 4. A gap gives you time to change chord.", "", ["D",_,"D",_,"D",_,_,_]),
  wdown:   mk(1, "Waltz eighths", "Three beats to the bar with a down-up on every beat. Count 1 and 2 and 3 and.", "", ["D","U","D","U","D","U"]),
  twoon:   mk(2, "Two on, two off", "Down-up-down-up for two beats, then rest for two. Good for learning to stop your hand without losing the rhythm.", "", ["D","U","D","U",_,_,_,_]),
  push:    mk(2, "Push strum", "Down on 1, down on 2, then an up that lands just before beat 4's down. It leans into the next beat.", "", ["D",_,"D",_,_,"U","D",_]),
  tres:    mk(2, "3-3-2", "Strums land on beat 1, the 'and' of 2 and beat 4 (counting 1 and 2 AND 3 and 4). Gives a Latin, bouncy feel.", "", ["D",_,_,"D",_,_,"D",_]),
  wflick:  mk(2, "Waltz and flick", "Downs on 1, 2 and 3 with an up at the end of the bar.", "", ["D",_,"D",_,"D","U"]),
  hang:    mk(3, "Down then ups", "One strong down on 1, then three ups spread over the bar. Light and fast.", "", ["D",_,_,"U",_,"U",_,"U"]),
  ballad:  mk(3, "Pop ballad", "The folk strum with the last up left out. Softer and a bit less busy.", "", ["D",_,"D","U",_,"U","D",_]),
  syncop:  mk(3, "Syncopated", "A down on 1, then ups on the 'and' of 2, 3 and 4, and a down on the 4. Lots of gaps, so keep the hand moving.", "", ["D",_,_,"U",_,"U","D","U"]),
  gaps:    mk(3, "Eighths with gaps", "Steady down-up, but you skip the downs on beats 2 and 4 and only play the ups.", "", ["D","U",_,"U","D","U",_,"U"]),
  wpush:   mk(3, "Waltz folk", "The folk strum squeezed into three beats. Down, down-up, then an up.", "", ["D",_,"D","U",_,"U"]),
});
Object.entries(PATTERNS).sort((x, y) => x[1].lvl - y[1].lvl).forEach(([k, v]) => { delete PATTERNS[k]; PATTERNS[k] = v; });
let running = false, timer = null, slot = 0, bar = 0, current = 0, audio = null;
function slotsHTML(pat, active = -1, tap = false) {
  return pat.map((s, i) => {
    const beat = i % 2 === 0, label = beat ? (pat.length === 16 ? i / 2 % 4 + 1 : i / 2 + 1) : "&", arrow = s === "D" ? "↓" : s === "U" ? "↑" : "·";
    const inner = `<div>${arrow}<small>${label}</small></div>`, cls = `slot ${beat ? "beat" : ""} ${i === active ? "on" : ""}`;
    return tap ? `<button type="button" class="${cls} tap" data-i="${i}" aria-label="Count ${label}: ${s === "D" ? "down" : s === "U" ? "up" : "rest"}. Tap to change">${inner}</button>` : `<div class="${cls}">${inner}</div>`;
  }).join("");
}
let work = [...PATTERNS.four.s];
function trainerChords() { return [{ root: $("c1r").value, type: $("c1t").value }, { root: $("c2r").value, type: $("c2t").value }]; }
function renderStage() {
  const cs = trainerChords(), now = cs[current], next = cs[1 - current];
  $("now-name").textContent = niceName(now.root, now.type); $("next-name").textContent = niceName(next.root, next.type);
  $("now-svg").innerHTML = chordSVG(chordVoicings(now.root, now.type)[0], { label: niceName(now.root, now.type) });
  $("next-svg").innerHTML = chordSVG(chordVoicings(next.root, next.type)[0], { names: false, label: niceName(next.root, next.type) });
}
function renderStrum(active = -1) { $("strum").innerHTML = slotsHTML(work, active, true); }
function click(strong) {
  if (!audio) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.frequency.value = strong ? 1500 : 1000;
  g.gain.setValueAtTime(strong ? 0.35 : 0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  o.connect(g).connect(volOut(audio)); o.start(t); o.stop(t + 0.06);
}
let nextAt = 0;
function tick() {
  const pat = work, barsPer = +$("bars").value, barLen = pat.length === 16 ? 8 : pat.length;
  if (slot >= pat.length) slot = 0;
  if (slot % 2 === 0) click(slot % barLen === 0);
  renderStrum(slot);
  const left = barsPer - (bar % barsPer);
  $("count").textContent = `Bar ${bar % barsPer + 1} of ${barsPer} · change in ${left} bar${left > 1 ? "s" : ""}`;
  slot++;
  if (slot % barLen === 0) { bar++; if (bar % barsPer === 0) { current = 1 - current; setTimeout(() => { if (running) renderStage(); }, 30000 / +$("tempo").value - 20); } }
  if (slot >= pat.length) slot = 0;
  // Aim at a fixed clock instead of "wait again after the work is done", so the beat does not drift.
  const step = 60000 / +$("tempo").value / 2, now = performance.now();
  nextAt = nextAt && now - nextAt < step ? nextAt + step : now + step;
  timer = setTimeout(tick, Math.max(0, nextAt - now));
}
function stopTrainer() {
  if (!running) return;
  clearTimeout(timer); running = false; nextAt = 0; renderStage(); renderStrum(); $("go").textContent = "Start metronome"; $("count").textContent = "Stopped.";
}
function bestKey() { const [a, b] = trainerChords(); return "ct-best-" + chordName(a.root, a.type) + "-" + chordName(b.root, b.type); }
function loadBest() { let b = null; try { b = localStorage.getItem(bestKey()); } catch (e) {} $("m-best").textContent = b || "–"; }
let mKey = "", mTimer = null, mLeft = 60, mCount = 0;
function initTrainer() {
  ["c1r","c2r"].forEach(id => $(id).innerHTML = optionsOf(ROOTS, bothNames));
  ["c1t","c2t"].forEach(id => $(id).innerHTML = typeOptions(false));
  $("c1r").value = "G"; $("c2r").value = "D";
  $("pattern").innerHTML = Object.entries(PATTERNS).map(([k, p]) => `<option value="${k}">${p.name}</option>`).join("");
  $("patterns").innerHTML = [[1, "Start here"], [2, "Next step"], [3, "Harder"]].map(([l, t]) => `<h4 class="lib-group">${t}</h4>` + Object.entries(PATTERNS).filter(([, p]) => p.lvl === l).map(([k, p]) => `<div class="pat"><h4>${p.name}</h4><p>${p.note}</p>${p.songs ? `<p class="songs">Used in: ${p.songs}</p>` : ""}<div class="strum">${slotsHTML(p.s)}</div><button type="button" class="mini try" data-p="${k}">Try it in the trainer</button></div>`).join("")).join("");
  $("patterns").addEventListener("click", e => {
    const b = e.target.closest("button[data-p]"); if (!b) return;
    $("pattern").value = b.dataset.p; $("pattern").dispatchEvent(new Event("change")); goTab("practice");
  });
  $("go").addEventListener("click", () => {
    if (running) { stopTrainer(); return; }
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch (e) { audio = null; }
    running = true; nextAt = 0; slot = 0; bar = 0; current = 0; renderStage(); $("go").textContent = "Stop"; tick();
  });
  $("tempo").addEventListener("input", e => $("bpm-val").textContent = e.target.value);
  ["c1r","c1t","c2r","c2t"].forEach(id => $(id).addEventListener("change", () => { current = 0; renderStage(); loadBest(); }));
  $("pattern").addEventListener("change", () => { work = [...PATTERNS[$("pattern").value].s]; slot = 0; bar = 0; renderStrum(); });
  $("strum").addEventListener("click", e => {
    const b = e.target.closest("button[data-i]"); if (!b) return;
    const i = +b.dataset.i, order = ["", "D", "U"]; work[i] = order[(order.indexOf(work[i]) + 1) % 3];
    renderStrum(running ? Math.max(0, slot - 1) : -1);
  });
  $("strum-save").addEventListener("click", () => {
    const base = PATTERNS[$("pattern").value].name.replace(/\s{2}.*$/, "").replace(/ edited( v\d+)?$/, "");
    const id = String(Date.now()); strumSaved.push({ id, name: base + " edited", s: [...work] }); saveStrum();
    $("pattern").value = "my-" + id; $("pattern").dispatchEvent(new Event("change"));
    $("strum-msg").textContent = "Saved to My patterns"; setTimeout(() => $("strum-msg").textContent = "", 2500);
  });
  $("m-start").addEventListener("click", () => {
    clearInterval(mTimer); mKey = bestKey(); mLeft = 60; mCount = 0; $("m-count").textContent = 0; $("m-time").textContent = 60;
    $("m-tap").disabled = false; $("m-start").textContent = "Restart";
    mTimer = setInterval(() => {
      mLeft--; $("m-time").textContent = mLeft;
      if (mLeft <= 0) {
        clearInterval(mTimer); $("m-tap").disabled = true; $("m-start").textContent = "Start minute";
        try { const prev = +(localStorage.getItem(mKey) || 0); if (mCount > prev) localStorage.setItem(mKey, mCount); } catch (e) {}
        loadBest();
      }
    }, 1000);
  });
  $("m-tap").addEventListener("click", () => { mCount++; $("m-count").textContent = mCount; });
  renderStrum(); loadBest();
}

// ---- My chords ----
let mine = [{ root: "G", type: "maj", vi: 0 }, { root: "C", type: "maj", vi: 0 }, { root: "D", type: "maj", vi: 0 }, { root: "E", type: "min", vi: 0 }];
try {
  const saved = JSON.parse(localStorage.getItem("ct-mine"));
  if (Array.isArray(saved)) mine = saved.filter(c => c && ROOTS.includes(c.root) && TYPE[c.type]).map(c => ({ root: c.root, type: c.type, vi: +c.vi || 0, bass: typeof c.bass === "string" && ROOTS.concat(Object.values(ROOT_ALT), ["Cb","Fb","E#","B#"]).includes(c.bass) ? c.bass : "" }));
} catch (e) {}
const revealed = new Set();
function saveMine() { try { localStorage.setItem("ct-mine", JSON.stringify(mine)); } catch (e) {} }
function addMine(root, type, bass = "") {
  if (mine.some(c => c.root === root && c.type === type && (c.bass ? pcOf(c.bass) : -1) === (bass ? pcOf(bass) : -1))) return false;
  mine.push({ root, type, vi: 0, bass }); saveMine(); renderMine(); return true;
}
function renderMine() {
  const mode = $("mine-mode").value;
  $("mine-empty").hidden = mine.length > 0;
  $("mine-count").textContent = mine.length ? mine.length + (mine.length === 1 ? " chord" : " chords") : "";
  $("mine-grid").innerHTML = mine.map((c, i) => {
    const vs = chordVoicings(c.root, c.type, c.bass), v = vs[c.vi % vs.length], nm = niceName(c.root, c.type, c.bass);
    const key = c.root + "|" + c.type + "|" + (c.bass || ""), open = mode === "all" || revealed.has(key);
    const hideName = mode === "shape" && !open, hideShape = mode === "name" && !open;
    const notes = chordNotes(niceRoot(c.root, c.type), c.type).map(n => n.name.length > 2 ? plainName(n.name) : n.name).join(" ");
    return `<div class="mc" id="mc-${i}">
      <div class="mc-top"><b class="mc-name">${hideName ? "?" : nm}</b><button type="button" class="mini" data-act="rm" data-i="${i}" aria-label="Remove ${nm}">Remove</button></div>
      ${hideShape ? `<button type="button" class="reveal" data-act="show" data-i="${i}">Tap to show the shape</button>`
        : `${chordSVG(v, { label: hideName ? "Unnamed chord" : nm })}<span class="vlabel">${esc(shapeLabel(v))}</span>`}
      ${hideName ? `<button type="button" class="reveal slim" data-act="show" data-i="${i}">Tap to show the name</button>` : `<span class="mc-notes">${hideShape ? TYPE[c.type].name : "Notes: " + notes}</span>`}
      ${vs.length > 1 && !hideShape ? `<button type="button" class="mini" data-act="alt" data-i="${i}">Other shape (${c.vi % vs.length + 1} of ${vs.length})</button>` : ""}
    </div>`;
  }).join("");
}
function initMine() {
  $("mine-root").innerHTML = optionsOf(ROOTS, bothNames); $("mine-root").value = "A";
  $("mine-type").innerHTML = typeOptions(false);
  $("mine-quick").innerHTML = QUICK.map(([r, t]) => `<button type="button" class="chip" id="mq-${r}${t}" data-r="${r}" data-t="${t}">${chordName(r, t)}</button>`).join("");
  $("mine-quick").querySelectorAll("button").forEach(b => b.addEventListener("click", () => addMine(b.dataset.r, b.dataset.t)));
  $("mine-find").addEventListener("input", e => readTyped(e.target.value, $("mine-find-msg")));
  $("mine-add").addEventListener("click", () => {
    const txt = $("mine-find").value.trim();
    if (txt) {
      const r = readTyped(txt, $("mine-find-msg"));
      if (!r) return;
      const ok = addMine(r.root, r.type, r.bass);
      $("mine-find-msg").textContent = ok ? `Added ${niceName(r.root, r.type, r.bass)}.` : `${niceName(r.root, r.type, r.bass)} is already in your list.`;
      if (ok) $("mine-find").value = "";
    } else {
      const r = $("mine-root").value, t = $("mine-type").value, ok = addMine(r, t);
      $("mine-find-msg").textContent = ok ? `Added ${niceName(r, t)}.` : `${niceName(r, t)} is already in your list.`;
    }
  });
  $("add-mine").addEventListener("click", () => { const ok = addMine(cRoot, cType, cBass); $("add-mine").textContent = ok ? "Added" : "Already in your list"; setTimeout(() => $("add-mine").textContent = "Add to my chords", 1200); });
  $("mine-mode").addEventListener("change", () => { revealed.clear(); renderMine(); });
  $("mine-shuffle").addEventListener("click", () => {
    for (let i = mine.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [mine[i], mine[j]] = [mine[j], mine[i]]; }
    revealed.clear(); saveMine(); renderMine();
  });
  let clearArmed = null;
  $("mine-clear").addEventListener("click", () => {
    if (!mine.length) return;
    if (!clearArmed) { $("mine-clear").textContent = "Tap again to clear"; clearArmed = setTimeout(() => { clearArmed = null; $("mine-clear").textContent = "Clear all"; }, 3000); return; }
    clearTimeout(clearArmed); clearArmed = null; $("mine-clear").textContent = "Clear all"; mine = []; revealed.clear(); saveMine(); renderMine(); });
  $("mine-grid").addEventListener("click", e => {
    const b = e.target.closest("button[data-act]"); if (!b) return;
    const i = +b.dataset.i, c = mine[i];
    if (b.dataset.act === "rm") mine.splice(i, 1);
    else if (b.dataset.act === "alt") c.vi++;
    else revealed.add(c.root + "|" + c.type + "|" + (c.bass || ""));
    saveMine(); renderMine();
  });
  renderMine();
}

// ---- Songs (all traditional or 19th century, so free to share) ----
const SONGS = [
  { id: "clementine", title: "Oh My Darling, Clementine", meta: "Three beats to the bar, so use the waltz strum. Chords: G and D.", chords: ["G","D"], lines: [
    "label:Verse", "In a [G]cavern, in a canyon,", "Excavating for a [D]mine,", "Dwelt a [D]miner, forty-[G]niner,", "And his [D]daughter, Clemen[G]tine.",
    "gap", "label:Chorus", "Oh my [G]darling, oh my darling,", "Oh my darling, Clemen[D]tine,", "You are [D]lost and gone for[G]ever,", "Dreadful [D]sorry, Clemen[G]tine." ] },
  { id: "susanna", title: "Oh! Susanna", meta: "Four beats to the bar, one strum per beat. Chords: G, D and C.", chords: ["G","D","C"], lines: [
    "label:Verse", "I [G]come from Alabama with my banjo on my [D]knee,", "I'm [G]going to Louisiana, my true love [D]for to [G]see.",
    "It [G]rained all night the day I left, the weather it was [D]dry,", "The [G]sun so hot I froze to death, Susanna, [D]don't you [G]cry.",
    "gap", "label:Chorus", "[C]Oh! Susanna, oh [G]don't you cry for [D]me,", "For I [G]come from Alabama with my banjo [D]on my [G]knee." ] },
  { id: "grace", title: "Amazing Grace", meta: "Slow, three beats to the bar. Chords: G, C and D.", chords: ["G","C","D"], lines: [
    "label:Verse 1", "A[G]mazing grace, how [C]sweet the [G]sound,", "That [G]saved a wretch like [D]me;", "I [G]once was lost, but [C]now am [G]found,", "Was [G]blind but [D]now I [G]see.",
    "gap", "label:Verse 2", "'Twas [G]grace that taught my [C]heart to [G]fear,", "And [G]grace my fears re[D]lieved;", "How [G]precious did that [C]grace ap[G]pear,", "The [G]hour I [D]first be[G]lieved." ] },
  { id: "saints", title: "When the Saints Go Marching In", meta: "Four beats to the bar and a steady, happy tempo. Chords: G, C and D.", chords: ["G","C","D"], lines: [
    "Oh when the [G]saints go marching in,", "Oh when the saints go marching [D]in,", "Oh [G]Lord I want to be in that [C]number,", "When the [G]saints go [D]marching [G]in." ] },
  { id: "jingle", title: "Jingle Bells", meta: "Four beats to the bar, bouncy. Chords: G, C and D.", chords: ["G","C","D"], lines: [
    "label:Chorus", "Jingle [G]bells, jingle bells, jingle all the way,", "Oh what [C]fun it is to [G]ride in a one-horse open [D]sleigh, hey!",
    "Jingle [G]bells, jingle bells, jingle all the way,", "Oh what [C]fun it is to [G]ride in a [D]one-horse open [G]sleigh." ] },
  { id: "greensleeves", title: "Greensleeves", meta: "A slow, rocking six. Count 1 2 3, 4 5 6. Chords: Am, G and E.", chords: ["Am","G","E"], lines: [
    "label:Verse", "A[Am]las my love, you [G]do me wrong,", "To [Am]cast me off dis[E]courteously;", "For I have [Am]loved you [G]well and long,", "De[Am]lighting [E]in your [Am]company." ] },
];
let songIdx = 0;
const SUFFIX = { "": "maj", m: "min", "7": "7", maj7: "maj7", m7: "m7" };
function chordFromName(n) { const m = n.match(/^([A-G][b#]?)(maj7|m7|m|7)?$/); return { root: m[1], type: SUFFIX[m[2] || ""] }; }
function renderSong() {
  const s = SONGS[songIdx];
  $("song-tabs").innerHTML = SONGS.map((x, i) => `<button class="chip" id="song-${x.id}" type="button" data-song="${i}" aria-pressed="${i === songIdx}">${x.title}</button>`).join("");
  $("song-tabs").querySelectorAll("button").forEach(b => b.addEventListener("click", () => { songIdx = +b.dataset.song; renderSong(); }));
  $("song-meta").textContent = s.meta;
  $("lyrics").innerHTML = s.lines.map(l => {
    if (l === "gap") return `<div class="gap"></div>`;
    if (l.startsWith("label:")) return `<div class="label">${l.slice(6)}</div>`;
    return `<p class="line">` + esc(l).replace(/\[([^\]]+)\]/g, (_, c) => `<span class="ch"><b>${c}</b></span>`) + `</p>`;
  }).join("");
  $("used").innerHTML = s.chords.map(n => { const c = chordFromName(n); return `<div class="card"><h3>${n}</h3>${chordSVG(chordVoicings(c.root, c.type)[0], { names: false, label: n })}</div>`; }).join("");
}

// ---- Tuning ----
const TUNE_NOTES = {
  std: "Thickest to thinnest: E A D G B E. A way to remember it: Every Amateur Does Get Better Eventually.",
  dropd: "Only the thickest string changes. Lower it a full step from E to D. Great for heavy riffs, because one finger can play a power chord.",
  half: "Everything one fret lower. Easier on the fingers and a bit darker in sound. Used a lot in rock.",
  dstd: "Everything two frets lower. Chord shapes stay the same, but they sound lower.",
  dadgad: "Popular in Celtic and folk music. Strumming the open strings gives a calm, open sound that is neither major nor minor.",
  openg: "Strum all six open strings and you get a G major chord. Slide-guitar players love it.",
  opend: "Strum all six open strings and you get a D major chord.",
  opene: "Strum all six open strings and you get an E major chord. Needs tighter strings than the others, so go carefully.",
  openc: "Strum all six open strings and you get a C chord. The lowest strings are tuned a long way down, so you may need heavier strings.",
};
let ringTimer = null;
function renderTuning() {
  const t = TUNINGS.find(x => x.id === $("tune-sel").value), f = openFreq(t);
  $("tune-strings").innerHTML = t.names.map((n, i) => `<button type="button" class="tbtn" id="tune-${i}" data-i="${i}">${esc(n)}<small>${f[i].toFixed(1)} Hz</small></button>`).join("");
  $("tune-strings").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch (e) { return; }
    const o = audio.createOscillator(), g = audio.createGain(), now = audio.currentTime;
    o.type = "triangle"; o.frequency.value = f[+b.dataset.i];
    g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(0.4, now + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);
    o.connect(g).connect(volOut(audio)); o.start(now); o.stop(now + 2.7);
    document.querySelectorAll(".tbtn").forEach(x => x.classList.remove("ring")); b.classList.add("ring");
    clearTimeout(ringTimer); ringTimer = setTimeout(() => b.classList.remove("ring"), 2600);
  }));
  $("tune-note").textContent = TUNE_NOTES[t.id];
}
function renderReference() {
  $("intervals").innerHTML = `<tr><th>Short</th><th>Name</th><th>Semitones</th></tr>` + INTERVALS.map(i => `<tr><td class="hl">${i[0]}</td><td>${i[1]}</td><td>${i[2]}</td></tr>`).join("");
  let g = `<tr><th></th>` + Array.from({ length: 13 }, (_, f) => `<th>${f}</th>`).join("") + `</tr>`;
  [5,4,3,2,1,0].forEach(i => { g += `<tr><th>${STRING_LETTERS[i]}</th>` + Array.from({ length: 13 }, (_, f) => { const n = PCNAME[(STD_PC[i] + f) % 12]; return `<td class="${n.length === 1 ? "hl" : ""}">${n}</td>`; }).join("") + `</tr>`; });
  $("notegrid").innerHTML = g;
}

// ---- Hand switch and startup ----
function setHand(h) {
  hand = h;
  try { localStorage.setItem("ct-hand", h); } catch (e) {}
  document.querySelectorAll("[data-hand]").forEach(b => b.setAttribute("aria-pressed", b.dataset.hand === h));
  $("hand-word").textContent = h === "left" ? "left-handed" : "right-handed";
  $("hero-cap").textContent = h === "left" ? "thickest string on the right" : "thickest string on the left";
  $("hero-svg").innerHTML = chordSVG(chordVoicings("G", "maj")[0], { label: "G major" }).replace('class="chord"', 'class="chord" style="max-width:190px"');
  renderFinder(); renderFretboard(); renderKeys(); renderStage(); renderMine(); renderSong();
}
document.querySelectorAll("[data-hand]").forEach(b => b.addEventListener("click", () => setHand(b.dataset.hand)));
$("tune-sel").innerHTML = TUNINGS.map(t => `<option value="${t.id}">${t.name}</option>`).join("");
$("tune-sel").addEventListener("change", renderTuning);
initFinder(); initFretboard(); initKeys(); initTrainer(); initMine(); renderTuning(); renderReference();
const SKINS = ["auto","light","blue","black","sand"];
function setSkin(s) {
  if (!SKINS.includes(s)) s = "auto";
  document.documentElement.dataset.skin = s;
  try { localStorage.setItem("ct-skin", s); } catch (e) {}
  document.querySelectorAll("button[data-skin]").forEach(b => b.setAttribute("aria-pressed", b.dataset.skin === s));
  $("skin-select").value = s;
}
$("skin-select").addEventListener("change", e => setSkin(e.target.value));
document.querySelectorAll("button[data-skin]").forEach(b => b.addEventListener("click", () => setSkin(b.dataset.skin)));
let savedSkin = "auto"; try { savedSkin = localStorage.getItem("ct-skin") || "auto"; } catch (e) {}
setSkin(savedSkin);
setHand(hand);
