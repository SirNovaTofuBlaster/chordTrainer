// ---- Start here ----
const PATH = [
  ["open", "Three open chords", "Start with Em, G and D. Every string should ring.", "chords"],
  ["down", "Four downs in time", "One strum on every click at 60, without speeding up.", "practice"],
  ["change", "30 clean changes in a minute", "Between any two chords you know. Your score is saved.", "practice"],
  ["more", "All the open chords", "Add C, A, E, Am and Dm. C is the hardest, so give it the most time.", "mine"],
  ["song", "Two songs, start to finish", "No stopping, even when you miss a change.", "songs"],
  ["folk", "The folk strum", "Climb the strumming ladder one step at a time.", "drills"],
  ["box1", "Pentatonic Box 1", "A minor, frets 5 to 8, slowly, without looking at the chart.", "pentatonics"],
  ["f", "Easy F, then barre chords", "Use the small four-string F first. Then one shape gives you a chord on every fret.", "barre"],
  ["keys", "The chords of C, G and D", "See why your songs keep using the same few chords.", "keys"],
  ["box2", "Pentatonic Box 2", "Learn how it joins on to Box 1.", "pentatonics"],
];
const TAB_INFO = [
  ["chords", "Chords", "Look up any chord. Type its name or pick it."],
  ["barre", "Barre chords", "One shape that gives you a different chord on every fret."],
  ["mine", "My chords", "Your own list, with a quiz mode. Your strumming patterns live here too."],
  ["songs", "Songs", "Easy old songs with the chords above the words."],
  ["medicine", "Medicine music", "Calm, circling grooves to play along with, and chords that suit the style."],
  ["practice", "Trainer", "A metronome that tells you when to change chord. Also one-minute changes and the spider."],
  ["strumming", "Strumming", "Every strumming pattern, easiest first."],
  ["exercises", "Exercises", "A 20-minute daily routine you can tick off."],
  ["drills", "Drills", "Quick games: name the chord, find the note."],
  ["pentatonics", "Pentatonics", "The scale for solos and noodling, box by box."],
  ["fretboard", "Fretboard", "Any scale or note shown over the whole neck. A map, not an exercise."],
  ["keys", "Keys", "Which chords go together, common progressions and a capo chart."],
  ["sliderule", "Slide rule", "Every chord from one note, side by side, with how to play each. Also shows scales and keys."],
  ["video", "Video", "Plays a YouTube lesson mirrored, slowed down or on a loop."],
  ["reference", "Tuning", "Tune by ear, plus tables of note and interval names."],
];
const WORDS = [
  ["Arpeggio", "A chord played one note at a time."],
  ["Bar", "One group of beats, usually four. Count 1 2 3 4, and that is one bar."],
  ["Barre", "One finger lying flat across several strings."],
  ["BPM", "Beats per minute, the speed of the metronome. 60 is one click a second."],
  ["Capo", "A clamp that shortens all the strings, so easy shapes sound higher."],
  ["Fret", "The metal strips on the neck, and the spaces between them. One fret is one semitone."],
  ["Key", "The 7 notes a song is built from, named after its home note."],
  ["Major and minor", "Two flavours of chord. Major sounds bright, minor sounds sadder. One note is different."],
  ["Open chord", "A chord near the nut that lets some strings ring without pressing them."],
  ["Power chord", "Just the root and the fifth, written with a 5, such as G5. Neither major nor minor."],
  ["Progression", "A list of chords in order, such as G, D, Em, C."],
  ["Root", "The note a chord or scale is named after. The home note."],
  ["Semitone", "The smallest step between notes. One fret."],
  ["Sharp (#) and flat (b)", "Sharp is one fret higher, flat is one fret lower. C# and Db are the same fret with two names. Which name you see depends on the key."],
  ["Slash chord", "A chord with a different lowest note. G/B is a G chord with B at the bottom."],
];
let pathDone = [];
try { const l = JSON.parse(localStorage.getItem("ct-path")); if (Array.isArray(l)) pathDone = l; } catch (e) {}
function renderGuide() {
  $("g-chord").innerHTML = chordSVG(chordVoicings("C", "maj")[0], { label: "C major" });
  $("g-side").textContent = hand === "left" ? "Left-handed view: the thickest string (E) is on the right." : "Right-handed view: the thickest string (E) is on the left.";
  const next = PATH.find(p => !pathDone.includes(p[0]));
  $("g-path").innerHTML = PATH.map(([id, t, d, tab]) => `<li class="${pathDone.includes(id) ? "done" : ""}${next && next[0] === id ? " upnext" : ""}"><label><input type="checkbox" data-step="${id}"${pathDone.includes(id) ? " checked" : ""}> <b>${t}</b></label><span class="muted">${d}</span><a href="#${tab}" data-go="${tab}">Open ${TAB_INFO.find(x => x[0] === tab)[1]}</a></li>`).join("");
}
$("g-tabs").innerHTML = TAB_INFO.map(([id, t, d]) => `<a class="panel g-tabcard" href="#${id}" data-go="${id}"><b>${t}</b><span class="muted">${d}</span></a>`).join("");
$("g-words").innerHTML = WORDS.map(([w, d]) => `<div><dt>${w}</dt><dd>${d}</dd></div>`).join("");
$("g-path").addEventListener("change", e => {
  const id = e.target.dataset.step; if (!id) return;
  pathDone = e.target.checked ? [...pathDone, id] : pathDone.filter(x => x !== id);
  try { localStorage.setItem("ct-path", JSON.stringify(pathDone)); } catch (err) {}
  renderGuide();
});
document.addEventListener("click", e => { const a = e.target.closest("a[data-go]"); if (a) { e.preventDefault(); goTab(a.dataset.go); } });
document.querySelectorAll("button[data-hand]").forEach(b => b.addEventListener("click", renderGuide));
renderGuide();
