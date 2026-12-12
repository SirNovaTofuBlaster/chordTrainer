// ---- Music theory data. Strings are listed thickest (low E) to thinnest (high e). ----
const LET = ["C","D","E","F","G","A","B"];
const LPC = [0,2,4,5,7,9,11];
const MAJ_STEPS = [0,2,4,5,7,9,11];
const ROOTS = ["C","Db","D","Eb","E","F","F#","G","Ab","A","Bb","B"];
const ROOT_ALT = { Db:"C#", Eb:"D#", "F#":"Gb", Ab:"G#", Bb:"A#" };

function pcOf(name) {
  let a = 0; for (const ch of name.slice(1)) a += ch === "#" ? 1 : -1;
  return (LPC[LET.indexOf(name[0])] + a + 120) % 12;
}
function parseLabel(label) {
  const m = label.match(/^([b#]*)(\d+)$/);
  const acc = m[1].split("").reduce((a, c) => a + (c === "#" ? 1 : -1), 0);
  const deg = +m[2];
  return { deg, semis: (MAJ_STEPS[(deg - 1) % 7] + acc + 120) % 12 };
}
function spell(root, label) {
  const { deg, semis } = parseLabel(label);
  const pc = (pcOf(root) + semis) % 12;
  const li = (LET.indexOf(root[0]) + deg - 1) % 7;
  let d = (pc - LPC[li] + 12) % 12; if (d > 6) d -= 12;
  return LET[li] + (d === 0 ? "" : d > 0 ? "#".repeat(d) : "b".repeat(-d));
}

const T = (g, id, sym, name, f) => ({ g, id, sym, name, f });
const CHORD_TYPES = [
  T("Triads", "maj", "", "Major", ["1","3","5"]),
  T("Triads", "min", "m", "Minor", ["1","b3","5"]),
  T("Triads", "5", "5", "Power chord", ["1","5"]),
  T("Triads", "sus2", "sus2", "Suspended 2nd", ["1","2","5"]),
  T("Triads", "sus4", "sus4", "Suspended 4th", ["1","4","5"]),
  T("Triads", "sus24", "sus2sus4", "Suspended 2nd and 4th", ["1","2","4","5"]),
  T("Triads", "dim", "dim", "Diminished", ["1","b3","b5"]),
  T("Triads", "aug", "aug", "Augmented", ["1","3","#5"]),
  T("Triads", "b5", "b5", "Major flat 5", ["1","3","b5"]),
  T("Added notes", "add9", "add9", "Add 9", ["1","3","5","9"]),
  T("Added notes", "madd9", "m(add9)", "Minor add 9", ["1","b3","5","9"]),
  T("Added notes", "add4", "add4", "Add 4", ["1","3","4","5"]),
  T("Added notes", "madd4", "m(add4)", "Minor add 4", ["1","b3","4","5"]),
  T("Triads", "mb6", "m(b6)", "Minor flat 6", ["1","b3","5","b6"]),
  T("Added notes", "add#11", "add#11", "Add sharp 11", ["1","3","5","#11"]),
  T("Sixths", "6", "6", "Major 6th", ["1","3","5","6"]),
  T("Sixths", "m6", "m6", "Minor 6th", ["1","b3","5","6"]),
  T("Sixths", "69", "6/9", "6/9", ["1","3","5","6","9"]),
  T("Sixths", "m69", "m6/9", "Minor 6/9", ["1","b3","5","6","9"]),
  T("Sixths", "6sus4", "6sus4", "6th suspended 4th", ["1","4","5","6"]),
  T("Sixths", "69#11", "6/9#11", "6/9 sharp 11", ["1","3","5","6","9","#11"]),
  T("Sevenths", "7", "7", "Dominant 7th", ["1","3","5","b7"]),
  T("Sevenths", "maj7", "maj7", "Major 7th", ["1","3","5","7"]),
  T("Sevenths", "m7", "m7", "Minor 7th", ["1","b3","5","b7"]),
  T("Sevenths", "mmaj7", "m(maj7)", "Minor major 7th", ["1","b3","5","7"]),
  T("Sevenths", "dim7", "dim7", "Diminished 7th", ["1","b3","b5","bb7"]),
  T("Sevenths", "m7b5", "m7b5", "Half-diminished", ["1","b3","b5","b7"]),
  T("Sevenths", "dimmaj7", "dim(maj7)", "Diminished major 7th", ["1","b3","b5","7"]),
  T("Sevenths", "7sus4", "7sus4", "7th suspended 4th", ["1","4","5","b7"]),
  T("Sevenths", "7sus2", "7sus2", "7th suspended 2nd", ["1","2","5","b7"]),
  T("Sevenths", "7b5", "7b5", "7th flat 5", ["1","3","b5","b7"]),
  T("Sevenths", "7#5", "7#5", "7th sharp 5 (augmented 7th)", ["1","3","#5","b7"]),
  T("Sevenths", "m7#5", "m7#5", "Minor 7th sharp 5", ["1","b3","#5","b7"]),
  T("Sevenths", "maj7b5", "maj7b5", "Major 7th flat 5", ["1","3","b5","7"]),
  T("Sevenths", "maj7#5", "maj7#5", "Major 7th sharp 5", ["1","3","#5","7"]),
  T("Sevenths", "maj7#11", "maj7#11", "Major 7th sharp 11", ["1","3","5","7","#11"]),
  T("Sevenths", "maj7sus2", "maj7sus2", "Major 7th suspended 2nd", ["1","2","5","7"]),
  T("Sevenths", "maj7sus4", "maj7sus4", "Major 7th suspended 4th", ["1","4","5","7"]),
  T("Sevenths", "7add13", "7(add13)", "7th add 13", ["1","3","5","b7","13"]),
  T("Sevenths", "maj7add13", "maj7(add13)", "Major 7th add 13", ["1","3","5","7","13"]),
  T("Sevenths", "m7add11", "m7(add11)", "Minor 7th add 11", ["1","b3","5","b7","11"]),
  T("Ninths", "9", "9", "Dominant 9th", ["1","3","5","b7","9"]),
  T("Ninths", "maj9", "maj9", "Major 9th", ["1","3","5","7","9"]),
  T("Ninths", "m9", "m9", "Minor 9th", ["1","b3","5","b7","9"]),
  T("Ninths", "mmaj9", "m(maj9)", "Minor major 9th", ["1","b3","5","7","9"]),
  T("Ninths", "m9b5", "m9b5", "Half-diminished 9th", ["1","b3","b5","b7","9"]),
  T("Ninths", "9sus4", "9sus4", "9th suspended 4th", ["1","4","5","b7","9"]),
  T("Ninths", "9b5", "9b5", "9th flat 5", ["1","3","b5","b7","9"]),
  T("Ninths", "9#5", "9#5", "9th sharp 5", ["1","3","#5","b7","9"]),
  T("Ninths", "maj9#11", "maj9#11", "Major 9th sharp 11", ["1","3","5","7","9","#11"]),
  T("Ninths", "maj9#5", "maj9#5", "Major 9th sharp 5", ["1","3","#5","7","9"]),
  T("Ninths", "m7b9", "m7b9", "Minor 7th flat 9", ["1","b3","5","b7","b9"]),
  T("Ninths", "dim9", "dim9", "Diminished 9th", ["1","b3","b5","bb7","9"]),
  T("Altered", "7b9", "7b9", "7th flat 9", ["1","3","5","b7","b9"]),
  T("Altered", "7#9", "7#9", "7th sharp 9 (the Hendrix chord)", ["1","3","5","b7","#9"]),
  T("Altered", "7b5b9", "7b5b9", "7th flat 5 flat 9", ["1","3","b5","b7","b9"]),
  T("Altered", "7b5#9", "7b5#9", "7th flat 5 sharp 9", ["1","3","b5","b7","#9"]),
  T("Altered", "7#5b9", "7#5b9", "7th sharp 5 flat 9", ["1","3","#5","b7","b9"]),
  T("Altered", "7#5#9", "7#5#9", "7th sharp 5 sharp 9", ["1","3","#5","b7","#9"]),
  T("Altered", "7b9#9", "7b9#9", "7th flat 9 sharp 9", ["1","3","5","b7","b9","#9"]),
  T("Altered", "7b13", "7b13", "7th flat 13", ["1","3","5","b7","b13"]),
  T("Altered", "7b9b13", "7b9b13", "7th flat 9 flat 13", ["1","3","b7","b9","b13"]),
  T("Altered", "7#9b13", "7#9b13", "7th sharp 9 flat 13", ["1","3","b7","#9","b13"]),
  T("Altered", "7sus4b9", "7sus4b9", "7th suspended 4th flat 9", ["1","4","5","b7","b9"]),
  T("Altered", "7b9#11", "7b9#11", "7th flat 9 sharp 11", ["1","3","5","b7","b9","#11"]),
  T("Altered", "7#9#11", "7#9#11", "7th sharp 9 sharp 11", ["1","3","5","b7","#9","#11"]),
  T("Altered", "maj7#9", "maj7#9", "Major 7th sharp 9", ["1","3","5","7","#9"]),
  T("Elevenths", "11", "11", "Dominant 11th", ["1","3","5","b7","9","11"]),
  T("Elevenths", "m11", "m11", "Minor 11th", ["1","b3","5","b7","9","11"]),
  T("Elevenths", "maj11", "maj11", "Major 11th", ["1","3","5","7","9","11"]),
  T("Elevenths", "7#11", "7#11", "7th sharp 11", ["1","3","5","b7","#11"]),
  T("Elevenths", "9#11", "9#11", "9th sharp 11", ["1","3","5","b7","9","#11"]),
  T("Elevenths", "m11b5", "m11b5", "Half-diminished 11th", ["1","b3","b5","b7","9","11"]),
  T("Elevenths", "mmaj11", "m(maj11)", "Minor major 11th", ["1","b3","5","7","9","11"]),
  T("Thirteenths", "13", "13", "Dominant 13th", ["1","3","5","b7","9","13"]),
  T("Thirteenths", "m13", "m13", "Minor 13th", ["1","b3","5","b7","9","13"]),
  T("Thirteenths", "maj13", "maj13", "Major 13th", ["1","3","5","7","9","13"]),
  T("Thirteenths", "13sus4", "13sus4", "13th suspended 4th", ["1","4","5","b7","9","13"]),
  T("Thirteenths", "13b9", "13b9", "13th flat 9", ["1","3","5","b7","b9","13"]),
  T("Thirteenths", "13#11", "13#11", "13th sharp 11", ["1","3","5","b7","9","#11","13"]),
  T("Thirteenths", "maj13#11", "maj13#11", "Major 13th sharp 11", ["1","3","5","7","9","#11","13"]),
  T("Thirteenths", "13b5", "13b5", "13th flat 5", ["1","3","b5","b7","9","13"]),
  T("Thirteenths", "13#9", "13#9", "13th sharp 9", ["1","3","5","b7","#9","13"]),
];
const TYPE = Object.fromEntries(CHORD_TYPES.map(t => [t.id, t]));

// Movable shapes: frets relative to the barre fret. null = muted.
const E_SHAPES = {
  maj: [0,2,2,1,0,0], min: [0,2,2,0,0,0], "5": [0,2,2,null,null,null], "6": [0,2,2,1,2,0],
  m6: [0,2,2,0,2,0], "7": [0,2,0,1,0,0], maj7: [0,2,1,1,0,0], m7: [0,2,0,0,0,0],
  "9": [0,2,0,1,0,2], add9: [0,2,2,1,0,2], "69": [0,2,2,1,2,2], sus4: [0,2,2,2,0,0], m7b5: [0,1,0,0,3,null],
};
const A_SHAPES = {
  maj: [null,0,2,2,2,0], min: [null,0,2,2,1,0], "5": [null,0,2,2,null,null], "6": [null,0,2,2,2,2],
  m6: [null,0,2,2,1,2], "7": [null,0,2,0,2,0], maj7: [null,0,2,1,2,0], m7: [null,0,2,0,1,0],
  sus2: [null,0,2,2,0,0], sus4: [null,0,2,2,3,0], dim: [null,0,1,2,1,null], dim7: [null,0,1,2,1,2],
  m7b5: [null,0,1,0,1,null], aug: [null,0,3,2,2,1],
};
const N = null;
// Open-position shapes with hand-picked fingering.
const OPEN = {
  "C|maj": [[N,3,2,0,1,0],[0,3,2,0,1,0]], "G|maj": [[3,2,0,0,0,3],[3,2,0,0,0,4]],
  "D|maj": [[N,N,0,2,3,2],[0,0,0,1,3,2]], "A|maj": [[N,0,2,2,2,0],[0,0,1,2,3,0]],
  "E|maj": [[0,2,2,1,0,0],[0,2,3,1,0,0]], "A|min": [[N,0,2,2,1,0],[0,0,2,3,1,0]],
  "E|min": [[0,2,2,0,0,0],[0,2,3,0,0,0]], "D|min": [[N,N,0,2,3,1],[0,0,0,2,3,1]],
  "A|7": [[N,0,2,0,2,0],[0,0,2,0,3,0]], "B|7": [[N,2,1,2,0,2],[0,2,1,3,0,4]],
  "C|7": [[N,3,2,3,1,0],[0,3,2,4,1,0]], "D|7": [[N,N,0,2,1,2],[0,0,0,2,1,3]],
  "E|7": [[0,2,0,1,0,0],[0,2,0,1,0,0]], "G|7": [[3,2,0,0,0,1],[3,2,0,0,0,1]],
  "C|maj7": [[N,3,2,0,0,0],[0,3,2,0,0,0]], "D|maj7": [[N,N,0,2,2,2],[0,0,0,1,2,3]],
  "A|maj7": [[N,0,2,1,2,0],[0,0,2,1,3,0]], "G|maj7": [[3,2,0,0,0,2],[3,2,0,0,0,1]],
  "F|maj7": [[N,N,3,2,1,0],[0,0,3,2,1,0]], "A|m7": [[N,0,2,0,1,0],[0,0,2,0,1,0]],
  "E|m7": [[0,2,0,0,0,0],[0,2,0,0,0,0]], "D|m7": [[N,N,0,2,1,1],[0,0,0,2,1,1]],
  "A|sus2": [[N,0,2,2,0,0],[0,0,1,2,0,0]], "A|sus4": [[N,0,2,2,3,0],[0,0,1,2,4,0]],
  "D|sus2": [[N,N,0,2,3,0],[0,0,0,1,3,0]], "D|sus4": [[N,N,0,2,3,3],[0,0,0,1,2,3]],
  "E|sus4": [[0,2,2,2,0,0],[0,2,3,4,0,0]], "C|add9": [[N,3,2,0,3,0],[0,3,2,0,4,0]],
  "E|9": [[0,2,0,1,0,2],[0,2,0,1,0,3]], "E|m6": [[0,2,2,0,2,0],[0,2,3,0,4,0]],
};
const EASY_F = { frets: [N,N,3,2,1,1], fingers: [0,0,3,2,1,1], barre: { from: 4, to: 5, fret: 1 }, base: 1, label: "Easy version" };


// ---- Fingering solver ----
// Given the frets for six strings (null = muted, 0 = open) it finds which finger goes where, or returns null
// when no human hand can make the shape. Rules: four fingers; one finger sits on one fret only (but may lie flat
// across neighbouring strings at that fret); a finger never lies over an open string; a higher-numbered finger never
// sits lower on the neck than a lower-numbered one; the hand spans at most four frets.
function fingerFrets(frets) {
  const pressed = frets.map((f, i) => f > 0 ? i : -1).filter(i => i >= 0), fingers = Array(6).fill(0);
  if (!pressed.length) return { fingers, barre: null };
  const minF = Math.min(...pressed.map(i => frets[i])), maxF = Math.max(...pressed.map(i => frets[i]));
  if (maxF - minF > 3) return null;
  const fretList = [...new Set(pressed.map(i => frets[i]))].sort((a, b) => a - b);
  const blocksFor = F => {
    const ss = pressed.filter(i => frets[i] === F), out = [];
    const rec = (k, cur) => {
      if (k === ss.length) { out.push(cur.map(b => b.slice())); return; }
      const s = ss[k];
      cur.push([s]); rec(k + 1, cur); cur.pop();
      if (cur.length) {
        const blk = cur[cur.length - 1], first = blk[0];
        let ok = true; for (let i = first; i <= s; i++) if (frets[i] === 0 || (frets[i] > 0 && frets[i] < F)) ok = false;
        if (ok) { blk.push(s); rec(k + 1, cur); blk.pop(); }
      }
    };
    rec(0, []); return out;
  };
  let best = null;
  const options = fretList.map(blocksFor);
  const pick = (k, groups) => {
    if (k === fretList.length) {
      if (groups.length > 4) return;
      const idx = groups.map((_, i) => i), choose = (n, start, cur, acc) => {
        if (cur.length === n) { acc.push(cur.slice()); return; }
        for (let f = start; f <= 4; f++) { cur.push(f); choose(n, f + 1, cur, acc); cur.pop(); }
      };
      const combos = []; choose(groups.length, 1, [], combos);
      for (const fg of combos) {
        let cost = 0;
        if (fg[0] !== 1) cost += 1.5 * (fg[0] - 1);
        groups.forEach((g, i) => {
          if (g.blk.length > 1) cost += 0.8 * (g.blk.length - 1) * (fg[i] === 1 ? 0.3 : 1);
          if (fg[i] === 4) cost += 0.4;
          if (i > 0) {
            const df = g.fret - groups[i - 1].fret, dg = fg[i] - fg[i - 1];
            cost += 0.7 * Math.max(0, dg - df) + 1.0 * Math.max(0, df - dg);
          }
        });
        if (!best || cost < best.cost - 1e-9) best = { cost, groups, fg };
      }
      return;
    }
    for (const blocks of options[k]) pick(k + 1, groups.concat(blocks.map(b => ({ fret: fretList[k], blk: b }))));
  };
  pick(0, []);
  if (!best) return null;
  let barre = null;
  best.groups.forEach((g, i) => {
    g.blk.forEach(s => fingers[s] = best.fg[i]);
    if (best.fg[i] === 1 && g.fret === minF && g.blk.length > 1) barre = { from: g.blk[0], to: g.blk[g.blk.length - 1], fret: minF };
  });
  return { fingers, barre };
}

function movable(shape, fret, label) {
  const frets = shape.map(r => r === null ? null : r + fret);
  const fg = fingerFrets(frets);
  if (!fg) return null;
  return { frets, fingers: fg.fingers, barre: fg.barre, base: fret > 0 ? fret : 1, label };
}
function chordName(root, typeId, bass) { return root + TYPE[typeId].sym + (bass && pcOf(bass) !== pcOf(root) ? "/" + bass : ""); }
// Bass notes you can put under a chord: its own notes first (inversions), then the rest.
function bassOptions(root, typeId) {
  const tones = chordNotes(root, typeId), rp = pcOf(root), out = [], seen = new Set([rp]);
  tones.forEach(n => { if (!seen.has(n.pc)) { seen.add(n.pc); out.push({ name: n.name, tone: n.label }); } });
  ROOTS.forEach(r => { const pc = pcOf(r); if (!seen.has(pc)) { seen.add(pc); out.push({ name: r, tone: null }); } });
  return out;
}
function chordNotes(root, typeId) { return TYPE[typeId].f.map(l => ({ label: l, name: spell(root, l), pc: (pcOf(root) + parseLabel(l).semis) % 12 })); }


// Voicings for chord types with no hand-picked shape: search every fingering inside a 4-fret window.
const GEN_CACHE = {};
function generatedVoicings(root, typeId, bass) {
  const key = root + "|" + typeId + "|" + (bass || ""); if (GEN_CACHE[key]) return GEN_CACHE[key];
  const f = TYPE[typeId].f, rp = pcOf(root), bp = bass ? pcOf(bass) : rp;
  const semis = f.map(l => parseLabel(l).semis);
  const has = l => f.includes(l);
  const optional = new Set();
  if (f.length >= 4) optional.add("5");
  if (has("11") || has("13")) optional.add("9");
  if (has("13")) optional.add("11");
  if (has("#11") && has("13")) optional.add("9");
  const reqPc = f.filter(l => l !== "1" && !optional.has(l)).map(l => (rp + parseLabel(l).semis) % 12);
  const allowed = new Set(f.map(l => (rp + parseLabel(l).semis) % 12));
  allowed.add(bp);
  let needList = bp === rp ? [rp, ...reqPc] : [bp, rp, ...reqPc.filter(x => x !== bp)];
  let need = new Set(needList);
  const found = [];
  for (let attempt = 0; attempt < 3 && !found.length; attempt++) {
   if (attempt > 0) { if (needList.length <= 3) break; needList = needList.slice(0, -1); need = new Set(needList); }
   for (let base = 0; base <= 12; base++) {
    const opts = STD_PC.map(open => {
      const o = [null];
      if (base <= 3 && allowed.has(open)) o.push(0);
      for (let fr = Math.max(base, 1); fr <= base + 3; fr++) if (allowed.has((open + fr) % 12)) o.push(fr);
      return o;
    });
    const cur = Array(6).fill(null);
    const rec = i => {
      if (i === 6) { const v = judge(cur.slice(), base); if (v) found.push(v); return; }
      for (const fr of opts[i]) { cur[i] = fr; rec(i + 1); }
    };
    const judge = (fr, base) => {
      const snd = fr.map((x, i) => x === null ? -1 : i).filter(i => i >= 0);
      if (snd.length < 4) return null;
      const lo = snd[0], hi = snd[snd.length - 1];
      if (hi - lo + 1 !== snd.length || lo > 2) return null;
      if ((STD_PC[lo] + fr[lo]) % 12 !== bp) return null;
      if (bp !== rp && snd.slice(1).some(i => (STD_PC[i] + fr[i]) % 12 === bp && !f.some(l => (rp + parseLabel(l).semis) % 12 === bp))) return null;
      const pcs = new Set(snd.map(i => (STD_PC[i] + fr[i]) % 12));
      for (const n of need) if (!pcs.has(n)) return null;
      const fretted = snd.filter(i => fr[i] > 0);
      if (!fretted.length) return null;
      const maxF = Math.max(...fretted.map(i => fr[i])), minF = Math.min(...fretted.map(i => fr[i]));
      if (base > 0 && minF !== base && base > 1) return null;
      const fgr = fingerFrets(fr);
      if (!fgr) return null;
      const fingers = fgr.fingers, barre = fgr.barre;
      const openCount = snd.filter(i => fr[i] === 0).length;
      const open = snd.filter(i => fr[i] === 0).length, muted = 6 - snd.length;
      const score = new Set(fingers.filter(Boolean)).size * 1.0 + (barre ? 0.3 : 0) + muted * 0.5 - open * 0.6 - snd.length * 0.4 + minF * 0.12 + (maxF - minF) * 0.3 + (open > 0 && maxF > 4 ? 2.5 : 0);
      return { frets: fr, fingers, barre, base: maxF <= 4 ? 1 : minF, score, open: open > 0 };
    };
    rec(0);
   }
  }
  const seen = new Set(), out = [];
  found.sort((a, b) => a.score - b.score).forEach(v => {
    const k = v.frets.join(","); if (seen.has(k) || out.length >= 3) return; seen.add(k);
    const lo = v.frets.find(x => x !== null) , minF = Math.min(...v.frets.filter(x => x > 0));
    v.label = v.open && !v.barre && v.base === 1 ? "Open" : (v.barre ? "Barre" : "Shape") + ", fret " + minF;
    delete v.score; delete v.open; out.push(v);
  });
  return GEN_CACHE[key] = out;
}

const SLASH = {
  "G|maj|B": [N,2,0,0,0,3], "G|maj|D": [N,N,0,0,0,3], "G|maj|F#": [2,N,0,0,0,3], "D|maj|F#": [2,0,0,2,3,2], "D|maj|A": [N,0,0,2,3,2], "D|maj|C": [N,3,0,2,3,2],
  "C|maj|G": [3,3,2,0,1,0], "C|maj|E": [0,3,2,0,1,0], "C|maj|B": [N,2,2,0,1,0], "A|min|G": [3,0,2,2,1,0], "A|min|E": [0,0,2,2,1,0], "A|min|F#": [2,0,2,2,1,0],
  "F|maj|C": [N,3,3,2,1,1], "F|maj|A": [N,0,3,2,1,1], "A|maj|E": [0,0,2,2,2,0], "A|maj|C#": [N,4,2,2,2,0], "E|maj|G#": [4,2,2,1,0,0], "E|maj|B": [N,2,2,1,0,0],
  "E|min|B": [N,2,2,0,0,0], "D|min|C": [N,3,0,2,3,1], "D|min|F": [N,N,3,2,3,1], "D|min|A": [N,0,0,2,3,1], "B|min|A": [N,0,4,4,3,2],
};
function autoFinger(frets) {
  const fg = fingerFrets(frets); if (!fg) return null;
  const fretted = frets.filter(f => f > 0), minF = fretted.length ? Math.min(...fretted) : 1;
  return { frets, fingers: fg.fingers, barre: fg.barre, base: 1, label: fg.barre ? "Barre, fret " + minF : "Open" };
}
function chordVoicings(root, typeId, bass) {
  if (bass && pcOf(bass) !== pcOf(root)) {
    const key = Object.keys(SLASH).find(k => { const [r, ty, b] = k.split("|"); return ty === typeId && pcOf(r) === pcOf(root) && pcOf(b) === pcOf(bass); });
    const gen = generatedVoicings(root, typeId, bass);
    if (!key) return gen;
    const first = autoFinger(SLASH[key]);
    if (!first) return gen;
    const k0 = first.frets.join(",");
    return [first, ...gen.filter(v => v.frets.join(",") !== k0)].slice(0, 3);
  }
  const out = [], seen = new Set(), pc = pcOf(root);
  const add = v => { const k = v.frets.join(","); if (!seen.has(k)) { seen.add(k); out.push(v); } };
  const o = OPEN[root + "|" + typeId];
  if (o) add({ frets: o[0], fingers: o[1], barre: null, base: 1, label: "Open" });
  if (root === "F" && typeId === "maj") add(EASY_F);
  const cands = [];
  if (E_SHAPES[typeId]) cands.push(movable(E_SHAPES[typeId], (pc - 4 + 12) % 12, "E shape"));
  if (typeId === "69") cands.push(movable([N,1,0,0,1,1], (pc - 9 + 12 - 1 + 12) % 12, "A shape"));
  else if (A_SHAPES[typeId]) cands.push(movable(A_SHAPES[typeId], (pc - 9 + 12) % 12, "A shape"));
  cands.filter(Boolean).sort((a, b) => a.base - b.base).forEach(v => {
    if (v.base === 1 && !v.barre && v.frets.every(f => f === null || f <= 4) && v.frets.some(f => f === 0)) v.label = "Open";
    else v.label = (v.barre ? "Barre" : "Movable") + ", " + v.label + ", fret " + (v.base);
    add(v);
  });
  if (out.length < 3) generatedVoicings(root, typeId).forEach(v => { if (out.length < 3) add(v); });
  return out;
}

// ---- Scales ----
const SCALES = [
  { group: "Major and its modes", id: "major", name: "Major (Ionian)", f: ["1","2","3","4","5","6","7"] },
  { group: "Major and its modes", id: "dorian", name: "Dorian", f: ["1","2","b3","4","5","6","b7"] },
  { group: "Major and its modes", id: "phrygian", name: "Phrygian", f: ["1","b2","b3","4","5","b6","b7"] },
  { group: "Major and its modes", id: "lydian", name: "Lydian", f: ["1","2","3","#4","5","6","7"] },
  { group: "Major and its modes", id: "mixolydian", name: "Mixolydian", f: ["1","2","3","4","5","6","b7"] },
  { group: "Major and its modes", id: "minor", name: "Natural minor (Aeolian)", f: ["1","2","b3","4","5","b6","b7"] },
  { group: "Major and its modes", id: "locrian", name: "Locrian", f: ["1","b2","b3","4","b5","b6","b7"] },
  { group: "Pentatonic and blues", id: "majpent", name: "Major pentatonic", f: ["1","2","3","5","6"] },
  { group: "Pentatonic and blues", id: "minpent", name: "Minor pentatonic", f: ["1","b3","4","5","b7"] },
  { group: "Pentatonic and blues", id: "blues", name: "Minor blues", f: ["1","b3","4","b5","5","b7"] },
  { group: "Pentatonic and blues", id: "majblues", name: "Major blues", f: ["1","2","b3","3","5","6"] },
  { group: "Minor variations", id: "harmonic", name: "Harmonic minor", f: ["1","2","b3","4","5","b6","7"] },
  { group: "Minor variations", id: "melodic", name: "Melodic minor", f: ["1","2","b3","4","5","6","7"] },
  { group: "Egyptian and Middle Eastern", id: "egyptian", name: "Egyptian (suspended pentatonic)", f: ["1","2","4","5","b7"] },
  { group: "Egyptian and Middle Eastern", id: "hijaz", name: "Hijaz (Phrygian dominant)", f: ["1","b2","3","4","5","b6","b7"] },
  { group: "Egyptian and Middle Eastern", id: "doubleharm", name: "Double harmonic (Hijaz Kar)", f: ["1","b2","3","4","5","b6","7"] },
  { group: "Egyptian and Middle Eastern", id: "nikriz", name: "Nikriz", f: ["1","2","b3","#4","5","6","b7"] },
  { group: "Egyptian and Middle Eastern", id: "hungarian", name: "Hungarian minor", f: ["1","2","b3","#4","5","b6","7"] },
  { group: "Egyptian and Middle Eastern", id: "persian", name: "Persian", f: ["1","b2","3","4","b5","b6","7"] },
  { group: "Japanese", id: "hirajoshi", name: "Hirajoshi", f: ["1","2","b3","5","b6"] },
  { group: "Japanese", id: "insen", name: "In Sen", f: ["1","b2","4","5","b7"] },
  { group: "Japanese", id: "iwato", name: "Iwato", f: ["1","b2","4","b5","b7"] },
  { group: "Symmetrical", id: "wholetone", name: "Whole tone", f: ["1","2","3","#4","#5","b7"] },
  { group: "Symmetrical", id: "dimwh", name: "Diminished (whole-half)", f: ["1","2","b3","4","b5","b6","6","7"] },
  { group: "Symmetrical", id: "dimhw", name: "Diminished (half-whole)", f: ["1","b2","b3","3","#4","5","6","b7"] },
];
const SCALE = Object.fromEntries(SCALES.map(s => [s.id, s]));
const SCALE_NOTES = {
  egyptian: "Western guitar books call this the Egyptian scale. It has five notes and no half steps, so it sounds open and a bit unresolved.",
  hijaz: "The scale most people mean by an Arabic or Middle Eastern sound. The step from the 2nd note to the 3rd is the big, exotic one. Also called Phrygian dominant, and it is the 5th mode of harmonic minor.",
  doubleharm: "Two of these big gaps. Known as Hijaz Kar in Arabic music and the Byzantine scale in Greek music.",
  nikriz: "Dorian with a raised 4th. Used in Arabic and Turkish music and in some Eastern European folk music.",
  hungarian: "Harmonic minor with a raised 4th.",
  persian: "A dark, tense scale with a flat 2nd and flat 5th.",
  hirajoshi: "A Japanese five-note scale with a sad, still sound.",
  insen: "Japanese five-note scale. Often used for a bare, traditional feel.",
  iwato: "Japanese five-note scale. Very tense because of the flat 5th.",
  blues: "Minor pentatonic plus the flat 5th, the 'blue note'.",
  minpent: "The first scale most guitarists learn for solos.",
  majpent: "Bright and friendly. Used all over country, folk and pop.",
};
function scaleNotes(root, id) {
  return SCALE[id].f.map(l => ({ label: l, name: spell(root, l), pc: (pcOf(root) + parseLabel(l).semis) % 12 }));
}

// ---- Keys ----
const NUMERALS = ["I","II","III","IV","V","VI","VII"];
function keyChords(root, mode) {
  const notes = scaleNotes(root, mode === "major" ? "major" : "minor");
  return notes.map((n, i) => {
    const t = [notes[i], notes[(i + 2) % 7], notes[(i + 4) % 7], notes[(i + 6) % 7]].map(x => x.pc);
    const d = (a, b) => (t[b] - t[a] + 12) % 12;
    let tri = "maj"; if (d(0,1) === 3 && d(0,2) === 7) tri = "min"; else if (d(0,1) === 3 && d(0,2) === 6) tri = "dim"; else if (d(0,1) === 4 && d(0,2) === 8) tri = "aug";
    const sev = d(0,3);
    let seventh = tri === "maj" ? (sev === 11 ? "maj7" : "7") : tri === "min" ? "m7" : (sev === 10 ? "m7b5" : "dim7");
    const rn = tri === "maj" ? NUMERALS[i] : tri === "min" ? NUMERALS[i].toLowerCase() : NUMERALS[i].toLowerCase() + "°";
    return { root: n.name, tri, seventh, numeral: rn, degree: i + 1 };
  });
}
const PROGRESSIONS = [
  { name: "Pop: I V vi IV", mode: "major", steps: [1,5,6,4], note: "Hundreds of pop songs use this loop." },
  { name: "Folk: I IV V", mode: "major", steps: [1,4,5], note: "Three chords that cover a huge amount of folk and country." },
  { name: "Doo-wop: I vi IV V", mode: "major", steps: [1,6,4,5], note: "The 50s loop." },
  { name: "Jazz: ii V I", mode: "major", steps: [2,5,1], note: "Best played with 7th chords.", sevenths: true },
  { name: "Sad pop: vi IV I V", mode: "major", steps: [6,4,1,5], note: "Same chords as the pop loop, starting on the minor." },
  { name: "Minor: i VII VI VII", mode: "minor", steps: [1,7,6,7], note: "Rock and epic-sounding minor loop." },
  { name: "Minor: i iv v", mode: "minor", steps: [1,4,5], note: "The minor-key version of I IV V." },
  { name: "Andalusian: i VII VI V", mode: "minor", steps: [1,7,6,5], note: "Flamenco-style descent." },
  { name: "12-bar blues", mode: "major", steps: [1,1,1,1,4,4,1,1,5,4,1,5], note: "One chord per bar. Play them as 7th chords for a bluesy sound.", sevenths: true },
];

// ---- Tunings ----
const STD_FREQ = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63];
const STD_PC = [4,9,2,7,11,4];
const TUNINGS = [
  { id: "std",   name: "Standard (E A D G B E)",    pcs: [4,9,2,7,11,4],  names: ["E","A","D","G","B","e"] },
  { id: "dropd", name: "Drop D (D A D G B E)",      pcs: [2,9,2,7,11,4],  names: ["D","A","D","G","B","e"] },
  { id: "half",  name: "Half step down (Eb)",       pcs: [3,8,1,6,10,3],  names: ["Eb","Ab","Db","Gb","Bb","eb"] },
  { id: "dstd",  name: "Full step down (D standard)", pcs: [2,7,0,5,9,2], names: ["D","G","C","F","A","d"] },
  { id: "dadgad",name: "DADGAD",                    pcs: [2,9,2,7,9,2],   names: ["D","A","D","G","A","d"] },
  { id: "openg", name: "Open G (D G D G B D)",      pcs: [2,7,2,7,11,2],  names: ["D","G","D","G","B","d"] },
  { id: "opend", name: "Open D (D A D F# A D)",     pcs: [2,9,2,6,9,2],   names: ["D","A","D","F#","A","d"] },
  { id: "opene", name: "Open E (E B E G# B E)",     pcs: [4,11,4,8,11,4], names: ["E","B","E","G#","B","e"] },
  { id: "openc", name: "Open C (C G C G C E)",      pcs: [0,7,0,7,0,4],   names: ["C","G","C","G","C","e"] },
];
function openFreq(tuning) {
  return tuning.pcs.map((pc, i) => STD_FREQ[i] * Math.pow(2, (((pc - STD_PC[i] + 18) % 12) - 6) / 12));
}
const INTERVALS = [
  ["1","Root","0"],["b2","Minor 2nd","1"],["2","Major 2nd","2"],["b3","Minor 3rd","3"],["3","Major 3rd","4"],["4","Perfect 4th","5"],
  ["b5","Tritone","6"],["5","Perfect 5th","7"],["b6","Minor 6th","8"],["6","Major 6th","9"],["b7","Minor 7th","10"],["7","Major 7th","11"],
];

// ---- Pentatonic boxes ----
// The five minor pentatonic boxes in A, as frets on [low E, A, D, G, B, high e]. Every other key is these shapes slid along the neck.
// Checked against the guides: lowest frets 5, 7, 9, 12, 2 (onlineguitarbooks), and A minor box 1 = G minor box 1 two frets up (Guitar River).
const A_MINOR_BOXES = [
  [[5,8],[5,7],[5,7],[5,7],[5,8],[5,8]],
  [[8,10],[7,10],[7,10],[7,9],[8,10],[8,10]],
  [[10,12],[10,12],[10,12],[9,12],[10,13],[10,12]],
  [[12,15],[12,15],[12,14],[12,14],[13,15],[12,15]],
  [[15,17],[15,17],[14,17],[14,17],[15,17],[15,17]],
];
const OPEN_PC = [4, 9, 2, 7, 11, 4];
function pentaBoxes(rootName, kind) {
  const rp = pcOf(rootName);
  const minorRoot = kind === "major" ? (rp + 9) % 12 : rp;      // a major pentatonic has the same notes as the minor one that starts 3 semitones lower
  const d = (minorRoot - 9 + 12) % 12;
  const order = kind === "major" ? [1, 2, 3, 4, 0] : [0, 1, 2, 3, 4];  // major box 1 is the minor box whose second shape starts on the major root
  return order.map((bi, n) => {
    let strings = A_MINOR_BOXES[bi].map(p => p.map(x => x + d));
    const lo0 = Math.min(...strings.flat()); if (lo0 >= 12) strings = strings.map(p => p.map(x => x - 12));
    const all = strings.flat();
    return { number: n + 1, strings, lo: Math.min(...all), hi: Math.max(...all),
      rootFrets: strings.map((p, s) => p.filter(fr => (OPEN_PC[s] + fr) % 12 === rp)) };
  });
}


// ---- Typed chord names ("G5", "Am7", "D6/9", "C/G", "F#m7b5") ----
const TYPE_ALIASES = { "min": "m", "-": "m", "minor": "m", "major": "", "maj": "", "power": "5", "pwr": "5", "dom7": "7", "dominant7": "7", "aug": "+", "o": "dim", "°": "dim", "ø": "m7b5", "min7": "m7", "-7": "m7", "min6": "m6", "min9": "m9", "min11": "m11", "min13": "m13", "ma7": "maj7", "mi7": "m7", "mi": "m", "69": "6/9", "m69": "m6/9", "sus": "sus4" };
function parseNoteName(t) {
  const m = String(t).trim().replace(/♯/g, "#").replace(/♭/g, "b").match(/^([A-Ga-g])([#b]{0,2})$/);
  if (!m) return null;
  const name = m[1].toUpperCase() + m[2], pc = pcOf(name);
  return { name, pc, root: ROOTS.find(r => pcOf(r) === pc) };
}
function matchChordType(rem) {
  const bySym = {}; CHORD_TYPES.forEach(t => { if (!(t.sym in bySym)) bySym[t.sym] = t.id; });
  const tries = [rem];
  if (rem.toLowerCase() in TYPE_ALIASES) tries.push(TYPE_ALIASES[rem.toLowerCase()]);
  if (/^M(\d|aj|AJ)/.test(rem)) tries.push(rem.replace(/^M(aj|AJ)?/, "maj"));
  const lead = rem.match(/^(minor|major|min|maj|mi|ma|m|M)(.*)$/i);
  if (lead && lead[2]) {
    const head = /^(minor|min|mi|m)$/.test(lead[1]) || (lead[1] === "m") ? "m" : "maj";
    if (lead[1] !== "M") tries.push(head + lead[2]);
  }
  for (const t of tries) if (t in bySym) return bySym[t];
  if (rem[0] !== "M") {
    const ci = CHORD_TYPES.filter(t => t.sym.toLowerCase() === rem.toLowerCase());
    if (ci.length === 1) return ci[0].id;
  }
  return null;
}
// Returns { root, type, bass } for text such as "G5" or "D6/9" or "C/G", or null if it cannot be read.
function parseChordText(text) {
  const raw = String(text).trim().replace(/\s+/g, "").replace(/♯/g, "#").replace(/♭/g, "b");
  const m = raw.match(/^([A-Ga-g][#b]?)(.*)$/);
  if (!m) return null;
  const root = parseNoteName(m[1][0].toUpperCase() + m[1].slice(1));
  if (!root) return null;
  let rem = m[2], type = matchChordType(rem), bass = "";
  if (type === null && rem.includes("/")) {
    const i = rem.lastIndexOf("/"), b = parseNoteName(rem.slice(i + 1)), t = matchChordType(rem.slice(0, i));
    if (b && t !== null) { type = t; bass = b.root; }
  }
  if (type === null) return null;
  if (bass && pcOf(bass) === pcOf(root.root)) bass = "";
  return { root: root.root, type, bass };
}
if (typeof module !== "undefined") module.exports = { parseChordText, pcOf, spell, CHORD_TYPES, TYPE, ROOTS, chordVoicings, chordNotes, chordName, bassOptions, pentaBoxes, scaleNotes, SCALES, keyChords, TUNINGS, openFreq, STD_PC };
