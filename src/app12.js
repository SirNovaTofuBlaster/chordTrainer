// ---- Medicine music ----
(() => {
  // Pattern letters: B bass note, D/U strum, d/u quiet strum, x soft tap, - nothing. One letter per half beat (or per beat of six in 6/8).
  const G = [
    ["Easy", "The Mystic", "Am D", "B-DU-UDU", 95, 2, "Let the bass note ring on beat 1, skip the strum on beat 3 and catch the upbeat after it. This is the folk strum you know, with a bass note at the start. The D gives it a bright lift."],
    ["Easy", "The Floating Trance", "Am Fmaj7", "B-D--UDU", 75, 2, "Leave beat 3 empty and don't rush to fill it. The thinnest string is open in both chords, so let it ring like a drone."],
    ["Easy", "The Rattle March", "Em D", "B-D-B-D-", 88, 2, "Bass, strum, bass, strum. As steady as walking. Nothing else to think about, so it is a good one to sing over."],
    ["Easy", "Open Sky", "Em Asus2", "B-D--UD-", 72, 2, "Two chords that share open strings. Change slowly and let everything ring into the next bar."],
    ["Easy", "Morning Thanks", "G D Em C", "B-DU-UDU", 100, 1, "The happy one. Same strum as The Mystic, with a chord change every bar."],
    ["Next step", "The Earthy Folk Walk", "Dm C G Dm", "B-DUB-DU", 90, 1, "A ceremonial march. Hit beats 1 and 3 firmly with your thumb on the lowest string of the chord."],
    ["Next step", "The Gentle Sunrise", "C Em Fmaj7 G", "B-Dx-UDU", 88, 1, "Right after the strum on beat 2, rest your hand on the strings for a soft campfire tap."],
    ["Next step", "River Stones", "Am G Fmaj7 G", "B-DU-UD-", 84, 1, "It steps down and climbs back. Leave the last half beat empty so you have time to change."],
    ["Next step", "Water Blessing", "Dm C Dm Am", "B-DU-UD-", 78, 1, "Dark and calm. Dm keeps coming back like a refrain."],
    ["Next step", "Moon Waltz", "Am Dm E Am", "B-D-DU", 96, 1, "In three: bass, strum, strum-up. Count 1 2 3 and sway."],
    ["Next step", "Hammock", "Em G D Em", "BddBdd", 50, 1, "In six: a bass note on 1 and 4 with two quiet strums after each. It should rock like a hammock."],
    ["Harder", "The Soaring Prayer", "Am F C G", "BuDuDuDu", 110, 1, "Your hand never stops. Keep the upstrokes almost silent and lean into beats 1, 2 and 4. Use the easy F."],
    ["Harder", "The Deep Calling", "Em Am B7 Em", "B--UD-DU", 70, 1, "Heavy and slow. Let the bass note hang for a beat and a half before you brush the chord."],
    ["Harder", "Fire Circle", "Am Em", "B-xU-UxU", 104, 2, "Tap on beats 2 and 4 where a drum would go. Most of the chord comes from the upstrokes."],
  ].map(([lvl, name, ch, pat, bpm, bars, how]) => ({ lvl, name, chords: ch.split(" "), pat: [...pat], bpm, bars, how, six: name === "Hammock" }));
  // Groups of chords from one key, the extra ones that add colour, and orders to try.
  const FAMS = [
    ["A minor: earthy and calm", "The easiest place to start. No barre chords.", "Am C Dm Em Fmaj7 G", [["D", "brighter than Dm, a hopeful lift"], ["Am7", "softer than Am"], ["Asus2", "open and floating"], ["E", "pulls strongly back to Am"]], ["Am D", "Am Fmaj7 C G", "Am Em Fmaj7 G", "Am G Dm Am"]],
    ["E minor: deep and grounded", "Em lets the thickest string ring open, so it sounds big and low.", "Em G Am C D", [["Em7", "one finger fewer, softer"], ["Cadd9", "warmer than C"], ["Dsus2", "D without the happy note"], ["B7", "pulls strongly back to Em"]], ["Em D", "Em C G D", "Em Am C D", "Em G D Am"]],
    ["D minor: dark and prayerful", "Lower and more serious. Good for slow, quiet playing.", "Dm C Am F", [["Dm7", "softer than Dm"], ["Dsus2", "opens Dm up"], ["Fmaj7", "easier than F, and gentler"], ["G", "brighter, lifts the mood"], ["A7", "pulls strongly back to Dm"]], ["Dm C", "Dm F C G", "Dm Am C Dm", "Dm C Am Dm"]],
    ["C and G: warm and thankful", "The sunny side. Nice after a long minor loop.", "C G Am Em D", [["Cadd9", "warmer than C"], ["Fmaj7", "dreamy, no barre needed"], ["Cmaj7", "lift one finger from C"], ["Dsus4", "resolves back to D"]], ["C G Am Fmaj7", "G Cadd9 Em D", "C Cmaj7 Fmaj7 G", "G D Am C"]],
    ["Drone chords: the thin string never moves", "The thinnest string is open in every one of these, so one note rings through the whole loop. This gives the trance feel.", "Am Asus2 Em C Fmaj7", [["Cmaj7", "dreamy"], ["Am7", "soft"], ["Cadd9", "warm"]], ["Am Asus2", "Em C Asus2 Em", "Am Cmaj7 Fmaj7 Em", "Fmaj7 Am"]],
  ].map(([name, note, core, extra, orders]) => ({ name, note, core: core.split(" "), extra, orders: orders.map(o => o.split(" ")) }));
  // Real songs: title, artist, main chords, one line of them in order, capo, note, chord page. No lyrics here.
  const CC = "https://www.cifraclub.com.br/";
  const REAL = [
    ["No barre chords", [
      ["Olha o Beija-flor", "Aya Rezos", "Em G", "Em G", 2, "Two chords for the whole song.", CC + "aya-rezos/olha-o-beija-flor/"],
      ["Cura da Floresta", "Txai Fernando", "Em Am G", "Am Em G Em", 0, "Three chords you already know.", CC + "txai-fernando/cura-da-floresta/"],
      ["Rezo Para Amar", "com fé, CAFE", "Em Am C D", "Em Am", 0, "The verse goes back and forth between Em and Am.", "https://www.cifras.com.br/cifra-viola/com-fe-cafe/rezo-para-amar"],
      ["Canto de Permissão", "Runuã Rezo", "Em Am C D", "Em C D Em", 0, "This order is the intro. The verse moves between Em and Am.", CC + "runua-rezo/canto-de-permissao/"],
      ["Pachamama", "Astral Flowers", "Am C Em G", "Am C Em Am", 0, "Good practice for getting in and out of C.", CC + "astral-flowers/pachamama/"],
      ["Cura do Beija-flor", "Tuim Nova Era", "Am G E", "Am G E Am", 0, "The E pulls you back to Am each time.", CC + "tuim-nova-era/cura-do-beija-flor/"],
      ["Nas Asas do Beija-flor", "Tainá Santos", "A Dmaj7", "A Dmaj7", 0, "Two chords, very floaty. The page writes Dmaj7 as D7M. One other chord passes by briefly.", CC + "taina-santos/nas-asas-do-beija-flor/"],
      ["Vuela con el Viento", "Ayla Schafer", "Em D C", "Em D C D", 0, "In Spanish. The same order almost all the way through.", "https://www.guitartabsexplorer.com/ayla-schafer/vuela-con-el-viento-chords"],
      ["Cuatro Vientos", "Danit", "Am Em G", "Am Em G", 0, "In Spanish. One songbook uses a capo at fret 4.", "https://www.e-chords.com/cavaquinho/danit-treubig/cuatro-vientos"],
      ["Agua de Estrellas", "Miguel Molina", "Em G D A", "Em G D A", 3, "In Spanish. After the A, you land back on Em.", "https://guitarsongs.club/song/22053"],
      ["Shamuankuna Cayarí", "Shimshai", "D Am Em", "", 0, "Not in Portuguese. Three open chords. See the page for the order.", "https://tabs.ultimate-guitar.com/tab/3063027"],
    ]],
    ["With F (the easy version is fine)", [
      ["Aê Jibóia", "Aya Rezos", "Am F G", "Am F G Am", 0, "One loop from start to finish.", CC + "aya-rezos/ae-jiboia/"],
      ["Rezar do Colibri", "Fabricio da Terra", "Am F G Dm", "Am F G Am", 0, "The refrain goes G, F, Dm, Am. The page also has G4, which is Gsus4.", "https://www.e-chords.com/chords/fabricio-da-terra/rezar-do-colibri"],
      ["Rezo Medicina", "Edu Pajé", "Am G E F C", "Am G E Am", 3, "F and C come in later parts.", CC + "edu-paje/rezo-medicina/"],
      ["Canção de Pachamama", "George Lucena", "Dm F Am G C", "Dm F Am G", 5, "The verse repeats this one line.", "https://www.cifraclub.com/george-lucena/cancao-de-pachamama/"],
    ]],
    ["With barre chords", [
      ["Carruagem", "Chandra Lacombe", "G Am Bm C A D", "G Am Bm C", 0, "One barre chord, Bm. It climbs step by step.", "https://www.guitartabsexplorer.com/chandra-lacombe/carruagem-chords"],
      ["Estrela do Amor", "Chandra Lacombe", "Bm F#m G D", "Bm F#m G D", 0, "Two barre chords. F#m is the Em shape at fret 2.", "https://www.cifras.com.br/cavaquinho/chandra-lacombe/estrela-do-amor"],
    ]],
  ];
  const OPEN_MIDI = [40, 45, 50, 55, 59, 64], STR = ["thick E", "A", "D", "G", "B", "thin e"];
  const voicing = n => { const c = parseChordText(n); return chordVoicings(c.root, c.type)[0]; };
  const lowest = v => v.frets.findIndex(f => f !== null);
  let g = G[0], bpm = g.bpm, on = false, timer = null, ctx = null, out = null, step = 0, nextT = 0, marks = [];
  const store = {};

  function slots(active) {
    $("md-slots").innerHTML = g.pat.map((c, i) => {
      const lab = g.six ? i + 1 : i % 2 ? "&amp;" : i / 2 + 1, main = g.six ? i % 3 === 0 : i % 2 === 0;
      const sym = { B: "B", D: "↓", U: "↑", d: '<i class="q">↓</i>', u: '<i class="q">↑</i>', x: "x", "-": "" }[c];
      return `<div class="md-slot${main ? " main" : ""}${i === active ? " on" : ""}${c === "B" ? " bass" : ""}"><span>${sym}</span><small>${lab}</small></div>`;
    }).join("");
  }
  function chords(active) { [...$("md-chords").children].forEach((c, i) => { c.classList.toggle("on", i === active); }); }
  function load(x) {
    stop(); g = x; bpm = g.bpm;
    $("md-name").textContent = g.name; $("md-tag").textContent = g.six ? "6/8 · count to six" : g.pat.length === 6 ? "3/4 · count to three" : "4/4 · count to four";
    $("md-how").textContent = g.how; $("md-bpm").value = bpm; $("md-bpm-t").textContent = bpm;
    $("md-chords").innerHTML = g.chords.map(n => { const v = voicing(n); return `<figure><b>${n}</b>${chordSVG(v, { label: n })}<small>Bass: ${STR[lowest(v)]} string</small></figure>`; }).join("");
    $("md-status").textContent = `${g.bars === 2 ? "Two bars" : "One bar"} on each chord, then start again. Suggested speed ${g.bpm}.`;
    document.querySelectorAll("[data-md]").forEach(b => b.setAttribute("aria-pressed", G[+b.dataset.md] === g));
    slots(-1);
  }
  // A plucked string: a burst of noise in a loop that slowly softens (Karplus-Strong).
  function pluck(midi) {
    if (store[midi]) return store[midi];
    const sr = ctx.sampleRate, f = 440 * 2 ** ((midi - 69) / 12), n = Math.round(sr / f - .5), len = Math.floor(sr * 2.2), b = ctx.createBuffer(1, len, sr), d = b.getChannelData(0);
    let prev = 0; for (let i = 0; i < n; i++) { prev = prev * .55 + (Math.random() * 2 - 1) * .45; d[i] = prev; }
    for (let i = n; i < len; i++) d[i] = (d[i - n] + d[Math.max(0, i - n - 1)]) * .4982;
    let m = 0; for (let i = 0; i < len; i++) m = Math.max(m, Math.abs(d[i])); for (let i = 0; i < len; i++) d[i] /= m;
    b.rate = f * (n + .5) / sr;   // tiny speed change so the pitch is exact
    return store[midi] = b;
  }
  function note(midi, t, vol) { const s = ctx.createBufferSource(), a = ctx.createGain(); s.buffer = pluck(midi); s.playbackRate.value = s.buffer.rate; a.gain.value = vol; s.connect(a).connect(out); s.start(t); }
  function noise(t, len, vol, freq) {
    if (!store.n) { const b = store.n = ctx.createBuffer(1, ctx.sampleRate * .2, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), a = ctx.createGain(); s.buffer = store.n; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = .8;
    a.gain.setValueAtTime(vol, t); a.gain.exponentialRampToValueAtTime(.0005, t + len); s.connect(f).connect(a).connect(out); s.start(t); s.stop(t + len + .02);
  }
  function sound(c, v, t, i) {
    const all = v.frets.map((f, s) => f === null ? -1 : OPEN_MIDI[s] + f).filter(m => m > 0);
    if ($("md-guitar").checked) {
      if (c === "B") note(all[0], t, .5);
      else if (c === "D" || c === "d") all.slice(all.length > 4 ? 1 : 0).forEach((m, k) => note(m, t + k * .013, c === "D" ? .2 : .1));
      else if (c === "U" || c === "u") all.slice(-3).reverse().forEach((m, k) => note(m, t + k * .011, c === "U" ? .17 : .06));
      else if (c === "x") noise(t, .06, .35, 900);
    }
    if ($("md-shaker").checked) { const main = g.six ? i % 3 === 0 : i % 2 === 0; noise(t, main ? .07 : .045, main ? .11 : .05, 6500); }
  }
  const stepLen = () => 60 / bpm / (g.six ? 3 : 2);
  function run() {
    if (ctx.currentTime > nextT + .3) nextT = ctx.currentTime + .05;   // came back from a sleeping page
    while (nextT < ctx.currentTime + .15) {
      const n = g.pat.length, i = step % n, bar = Math.floor(step / n), ci = Math.floor(bar / g.bars) % g.chords.length;
      sound(g.pat[i], voicing(g.chords[ci]), nextT, i);
      marks.push(setTimeout(() => { if (!on) return; slots(i); chords(ci); if (i === 0) $("md-status").textContent = `Now: ${g.chords[ci]}. Next: ${g.chords[(Math.floor((bar + 1) / g.bars)) % g.chords.length]}.`; }, Math.max(0, (nextT - ctx.currentTime) * 1000)));
      if (marks.length > 60) marks.splice(0, 30);
      step++; nextT += stepLen();
    }
  }
  function audio() {
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); return true; } catch (e) { $("md-status").textContent = "This browser can't play sound here."; return false; }
  }
  function start() {
    if (!audio()) return;
    out = ctx.createGain(); out.gain.value = .9; out.connect(ctx.destination);
    on = true; step = 0; nextT = ctx.currentTime + .12; $("md-go").textContent = "Stop"; run(); timer = setInterval(run, 40);
  }
  function stop() {
    if (!on) return; on = false; clearInterval(timer); marks.forEach(clearTimeout); marks = [];
    try { out.gain.setTargetAtTime(0, ctx.currentTime, .05); const o = out; setTimeout(() => o.disconnect(), 500); } catch (e) {}
    $("md-go").textContent = "Play along"; $("md-status").textContent = "Stopped."; slots(-1); chords(-1);
  }
  window.medStop = stop;
  window.medReal = () => REAL;
  window.medFams = () => FAMS;
  window.medCheck = () => G.map(x => ({ name: x.name, n: x.pat.length, chords: x.chords.map(c => { const v = voicing(c); return { c, calc: !!v.calc, bass: (OPEN_MIDI[lowest(v)] + v.frets[lowest(v)]) % 12, root: pcOf(parseChordText(c).root) }; }) }));

  $("md-list").innerHTML = ["Easy", "Next step", "Harder"].map(l => `<h4 class="lib-group">${l}</h4><div class="md-grid">${G.map((x, i) => x.lvl === l ? `<button type="button" class="panel md-card" data-md="${i}"><b>${x.name}</b><span>${x.chords.join(" · ")}</span><small class="muted">${x.six ? "6/8" : x.pat.length === 6 ? "3/4" : "4/4"}, around ${x.bpm}</small></button>` : "").join("")}</div>`).join("");
  const card = (n, why) => `<button type="button" class="md-ch" data-ch="${n}" aria-label="Hear ${n}"><b>${n}</b>${chordSVG(voicing(n), { label: n })}${why ? `<small>${why}</small>` : ""}</button>`;
  function fams() {
    $("md-fams").innerHTML = FAMS.map((f, i) => `<div class="panel md-fam"><h4>${f.name}</h4><p class="muted">${f.note}</p><div class="md-row">${f.core.map(n => card(n)).join("")}</div>
      <p class="md-sub">For extra colour</p><div class="md-row">${f.extra.map(([n, w]) => card(n, w)).join("")}</div>
      <p class="md-sub">Orders to try</p><div class="md-orders">${f.orders.map((o, k) => `<button type="button" class="chip" data-order="${i}:${k}">${o.join(" → ")}</button>`).join("")}</div></div>`).join("");
  }
  fams();
  $("md-real").innerHTML = REAL.map(([t, list], a) => `<h4 class="lib-group">${t}</h4><div class="md-reals">${list.map(([n, who, ch, order, capo, note, url], b) => `<div class="panel md-real"><h4>${n}</h4><p class="muted">${who}</p><p class="md-rc">${ch.split(" ").join(" · ")}${capo ? ` <small>capo at fret ${capo}</small>` : ""}</p><p>${note}</p><div class="md-orders">${order ? `<button type="button" class="btn small" data-real="${a}:${b}">Practise the chords</button>` : ""}<a href="${url}" target="_blank" rel="noopener">Chord page</a><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(n + " " + who)}" target="_blank" rel="noopener">Find it on YouTube</a></div></div>`).join("")}</div>`).join("");
  function hearOne(n) {
    if (on || !audio()) return;
    out = ctx.createGain(); out.gain.value = .9; out.connect(ctx.destination);
    const v = voicing(n); v.frets.map((f, s) => f === null ? -1 : OPEN_MIDI[s] + f).filter(m => m > 0).forEach((m, k) => note(m, ctx.currentTime + .03 + k * .05, .24));
  }
  const top = () => $("md-name").scrollIntoView({ block: "center", behavior: "smooth" });
  $("medicine").addEventListener("click", e => {
    let b; if (b = e.target.closest("[data-md]")) { load(G[+b.dataset.md]); top(); }
    else if (b = e.target.closest("[data-ch]")) hearOne(b.dataset.ch);
    else if (b = e.target.closest("[data-real]")) {
      const [i, k] = b.dataset.real.split(":"), [n, who, , order, capo] = REAL[i][1][k], o = order.split(" "), base = g.base || g;
      load({ ...base, base, name: n, chords: o, bars: o.length === 2 ? 2 : 1, how: `Main chords of ${n} by ${who}, with the strum from ${base.name}.${capo ? ` To play along with the recording, put a capo at fret ${capo}. The player sounds without it.` : ""}` }); top();
    }
    else if (b = e.target.closest("[data-order]")) {
      const [i, k] = b.dataset.order.split(":"), o = FAMS[i].orders[k], base = g.base || g;
      load({ ...base, base, name: o.join(" → "), chords: o, bars: o.length === 2 ? 2 : 1, how: `Strum taken from ${base.name}. Pick a different groove first if you want another strum.` }); top();
    }
  });
  $("md-go").addEventListener("click", () => on ? stop() : start());
  $("md-bpm").addEventListener("input", e => { bpm = +e.target.value; $("md-bpm-t").textContent = bpm; });
  document.querySelectorAll("button[data-hand]").forEach(b => b.addEventListener("click", () => { load(g); fams(); }));
  load(G[0]);
})();
