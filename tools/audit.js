// Audit every chord shape the site can show (all 83 types on all 12 notes, plus every slash chord).
// Run: node tools/audit.js   It checks that each shape has the right notes, can be fingered by a human hand,
// and fits inside the four-fret diagram. It prints "TOTAL problems: 0" when everything is fine.
const t = require("../src/theory.js");
const STD = [4, 9, 2, 7, 11, 4];
const { TYPE, CHORD_TYPES, ROOTS, chordVoicings, pcOf } = t;
const parseL = l => { const m = l.match(/^([b#]*)(\d+)$/); const base = { 1: 0, 2: 2, 3: 4, 4: 5, 5: 7, 6: 9, 7: 11, 9: 14, 11: 17, 13: 21 }[+m[2]]; return (base + m[1].split("").reduce((a, c) => a + (c === "#" ? 1 : -1), 0) + 120) % 12; };

function checkNotes(root, typeId, bass, v) {
  const errs = [], f = TYPE[typeId].f, rp = pcOf(root), bp = bass ? pcOf(bass) : rp;
  const tones = new Map(f.map(l => [(rp + parseL(l)) % 12, l]));
  const snd = v.frets.map((x, i) => x === null ? -1 : i).filter(i => i >= 0);
  if (snd.length < 3 && typeId !== "5") errs.push("fewer than 3 strings sound");
  const pcs = snd.map(i => (STD[i] + v.frets[i]) % 12);
  pcs.forEach((pc, k) => { if (!tones.has(pc) && pc !== bp) errs.push(`wrong note ${pc} on string ${snd[k]}`); });
  if (snd.length && pcs[0] !== bp) errs.push("lowest note is not the bass/root");
  const have = new Set(pcs);
  const must = f.filter(l => l !== "1" && !(f.length >= 4 && l === "5") && !((f.includes("11") || f.includes("13")) && l === "9") && !(f.includes("13") && l === "11")).map(l => l);
  const missing = must.filter(l => !have.has((rp + parseL(l)) % 12));
  if (!have.has(rp) && bp === rp) errs.push("root missing");
  return { errs, missing };
}
function checkHand(v) {
  const errs = [], fr = v.frets, fg = v.fingers;
  const fretted = fr.map((x, i) => x > 0 ? i : -1).filter(i => i >= 0);
  if (!fretted.length) return errs;
  const byFinger = {};
  fretted.forEach(i => { const k = fg[i]; if (!k || k < 1 || k > 4) errs.push(`string ${i} fret ${fr[i]} has no valid finger (${k})`); else (byFinger[k] = byFinger[k] || []).push(i); });
  fr.forEach((x, i) => { if ((x === null || x === 0) && fg[i] && !(v.barre && i >= v.barre.from && i <= v.barre.to)) errs.push(`finger ${fg[i]} on an unpressed string ${i}`); });
  for (const [k, ss] of Object.entries(byFinger)) {
    const frets = new Set(ss.map(i => fr[i]));
    if (frets.size > 1) errs.push(`finger ${k} is on two different frets`);
    if (ss.length > 1) {
      const a = Math.min(...ss), b = Math.max(...ss);
      for (let i = a; i <= b; i++) { if (fr[i] === 0) errs.push(`finger ${k} lies over open string ${i}`); else if (fr[i] > 0 && fr[i] < fr[a]) errs.push(`finger ${k} lies over a lower-fret string ${i}`); }
    }
  }
  const ks = Object.keys(byFinger).map(Number).sort((a, b) => a - b);
  for (let x = 0; x < ks.length; x++) for (let y = x + 1; y < ks.length; y++) if (fr[byFinger[ks[x]][0]] > fr[byFinger[ks[y]][0]]) errs.push(`finger ${ks[x]} is higher up the neck than finger ${ks[y]}`);
  const mn = Math.min(...fretted.map(i => fr[i])), mx = Math.max(...fretted.map(i => fr[i]));
  if (mx - mn > 3) errs.push(`stretch of ${mx - mn + 1} frets`);
  if (v.barre) {
    const b = v.barre; for (let i = b.from; i <= b.to; i++) if (fr[i] === 0) errs.push("barre over an open string");
    if (!(fr[b.from] === b.fret && fr[b.to] === b.fret)) errs.push("barre ends are not on the barre fret");
  }
  return errs;
}

function checkWindow(v) {
  const fr = v.frets.filter(x => x > 0); if (!fr.length) return [];
  const base = v.base || 1, mn = Math.min(...fr), mx = Math.max(...fr), e = [];
  if (mn < base) e.push("fret above the drawn window");
  if (mx > base + 3) e.push("fret below the bottom of the diagram");
  if (v.barre && (v.barre.fret < base || v.barre.fret > base + 3)) e.push("barre outside the diagram");
  return e;
}
const bad = {}; let combos = 0, shapes = 0, noShape = [];
const add = (msg, label) => { const k = msg.replace(/\d+/g, "#"); (bad[k] = bad[k] || []).push(label); };
function audit(root, ty, bass) {
  combos++;
  const vs = chordVoicings(root, ty.id, bass);
  const name = root + ty.sym + (bass ? "/" + bass : "");
  if (!vs.length) noShape.push(name);
  vs.forEach(v => {
    shapes++;
    const label = `${name} [${v.frets.map(x => x === null ? "x" : x).join(" ")}] fingers ${v.fingers.join("")}`;
    checkNotes(root, ty.id, bass, v).errs.forEach(e => add("NOTES " + e, label));
    checkHand(v).forEach(e => add("HAND " + e, label));
    checkWindow(v).forEach(e => add("DIAGRAM " + e, label));
  });
}
for (const ty of CHORD_TYPES) for (const r of ROOTS) { audit(r, ty, ""); for (const b of t.bassOptions(r, ty.id)) audit(r, ty, b.name); }
console.log(combos, "chord and slash-chord combinations,", shapes, "shapes checked");
console.log("combinations with no shape (shown as 'No playable shape found'):", noShape.length ? noShape.join(" ") : "none");
let total = 0; for (const [k, a] of Object.entries(bad)) { total += a.length; console.log(String(a.length).padStart(5), k, "e.g.", a.slice(0, 2).join(" | ")); }
console.log("TOTAL problems:", total);
process.exit(total ? 1 : 0);
