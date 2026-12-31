# chordTrainer

Guitar chords, scales and practice tools, with a left-handed and right-handed switch.

- Chord finder for every note and 16 chord types
- My chords: save the chords you are learning and quiz yourself
- Fretboard with 24 scales (including Egyptian and Middle Eastern ones), chord notes and tunings
- Keys, progressions, circle of fifths and a capo helper
- Chord change trainer with a metronome
- Chords: 83 chord types, each with diagrams for all 12 roots, plus slash chords (any chord over any bass note)
- Tabs: each section opens on its own instead of one long page
- Spider exercise in the Trainer tab: steps through every finger and string with a click
- Drills: strumming ladder, name-the-chord quiz, find-the-note quiz
- Daily exercises: a 20-minute routine with timers, a streak counter and ten beginner chord exercises
- Strumming patterns: save your own patterns on the My chords page, make variations, and send them to the trainer
- Songs with the chords written above the words
- Type a chord name (G5, Am7, D6/9, C/G) in the Chords tab or My chords instead of using the dropdowns
- Video tab: paste a YouTube (or .mp4) link and watch it mirrored, with slow speed and a repeat-a-section loop
- Start here tab: how to read chord pictures and tab, a learning path you can tick off, and a plain-English word list
- Barre chords tab: slide one shape along the neck and see the chord at every fret, with drills and a quick test
- Volume slider next to everything that makes a sound. They all share one level, which is remembered
- Medicine music tab: 14 play-along grooves inspired by Brazilian medicine music, groups of chords that suit the style and 17 real songs sorted by difficulty, with their main chords and links
- Slide rule tab: pick a note and see every chord built on it side by side, with the shapes and an arpeggio for each one, plus 25 scales and modes. Also shows the scale, progressions and modes of any key
- Pentatonic tab: five boxes in any key (minor or major), a note-by-note play-along, and practice tips with sources
- Tuning reference tones
- Four colour themes (light, blue, black, sand) plus one that matches your device

The page is a single `index.html`. To change it, edit the files in `src/` and run `python3 build.py`.

## Checking the chord shapes

`node tools/audit.js` checks every chord shape on the site (all chord types on all 12 notes, plus every slash chord). For each shape it confirms the notes are right, that a human hand can finger it (four fingers, no finger on two frets, no finger over an open string, a reachable stretch), and that it fits in the diagram. It should end with `TOTAL problems: 0`.

## Install it on your phone

The site is an installable web app (manifest, icons and an offline service worker). Open the GitHub Pages link on your phone, then:
- **iPhone (Safari):** Share button → Add to Home Screen.
- **Android (Chrome):** menu (⋮) → Install app (or Add to Home screen).

It then opens full-screen with its own icon and works offline, except the Video tab, which needs a connection.

## Where the chord shapes come from

`src/shapes.js` holds shapes from two open chord lists (see `THIRD-PARTY.md`). Shapes with a wrong note or an impossible fingering were thrown out. Rare chords that are in neither list are worked out from their notes and marked "calculated" on the site. The easy F and the standard power chords were added by hand.
