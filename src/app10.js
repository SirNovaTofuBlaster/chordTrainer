// ---- Chord slider: one row of holes per chord type, one strip of notes behind all of them ----
let toneCtx = null;
// midi = note number (60 is middle C), at = seconds from now, len = seconds
function playTone(midi, at = 0, len = 1) {
  try {
    toneCtx = toneCtx || new (window.AudioContext || window.webkitAudioContext)(); toneCtx.resume();
    const o = toneCtx.createOscillator(), g = toneCtx.createGain(), t = toneCtx.currentTime + at;
    o.type = "triangle"; o.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(volOut(toneCtx)); o.start(t); o.stop(t + len + .05);
  } catch (e) { toneCtx = null; }
}
(() => {
const FAM=[["The four triads (three-note chords)",["maj","min","dim","aug"]],["Major chords with more notes",["6","7","maj7","add9","9","maj9"]],["Minor chords with more notes",["m6","m7","mmaj7","m9"]],["Diminished and augmented with a 7th",["m7b5","dim7","7#5"]],["Suspended and power chords",["sus2","sus4","7sus4","5"]]];
// A row is a chord type ("m7") or a scale ("s:dorian").
const isS=id=>id.startsWith("s:"),SC=id=>SCALE[id.slice(2)],F=id=>isS(id)?SC(id).f:TYPE[id].f;
const best=(r,id)=>bestRoot(r,F(id)),nm=n=>n.length>2?plainName(n):n;
const title=(r,id)=>isS(id)?best(r,id)+" "+SC(id).name.replace(/ \(.*/,"").replace(/^(Major|Minor|Natural|Harmonic|Melodic|Double|Whole|Diminished)/,c=>c.toLowerCase()):niceName(r,id);
const st=l=>parseLabel(l).semis+(parseLabel(l).deg>7?12:0);
const WHY={"s:major":"The do-re-mi scale. Happy and bright.","s:dorian":"Minor with a raised 6. Sad but hopeful.","s:phrygian":"Minor with a lowered 2. Dark, a bit Spanish.","s:lydian":"Major with a raised 4. Dreamy.","s:mixolydian":"Major with a lowered 7. Bluesy and rocky.","s:minor":"The sad scale. Major with the 3, 6 and 7 lowered.","s:locrian":"Minor with a lowered 2 and 5. Very unstable and rarely used.","s:harmonic":"Minor with the normal 7. That big jump near the top sounds dramatic.","s:melodic":"Minor at the bottom, major at the top.",maj:"The basic happy chord. Every other row changes or adds to this one.",min:"Take the major chord and lower the 3 by one fret. That is the only difference.","6":"Major chord plus the 6.","7":"Major chord plus a lowered 7 (b7). Bluesy, and it wants to move on.",maj7:"Major chord plus the normal 7. One fret higher than the 7 chord, and much dreamier.",add9:"Major chord plus the 9, with no 7.","9":"The 7 chord with a 9 on top.",maj9:"The maj7 chord with a 9 on top.",m6:"Minor chord plus the 6.",m7:"Minor chord plus the lowered 7 (b7). Mellow.",mmaj7:"Minor chord plus the normal 7. Mysterious.",m9:"The m7 chord with a 9 on top.",dim:"Minor chord with the 5 lowered one fret. Tense.",m7b5:"The dim chord plus a b7.",dim7:"The dim chord with the 7 lowered twice. Every note is 3 frets apart.",aug:"Major chord with the 5 raised one fret. Unsettled. Each note is 4 frets from the next.","5":"Just the 1 and the 5. No 3, so it is neither happy nor sad.",sus2:"Swap the 3 for the 2. It sounds unfinished.",sus4:"Swap the 3 for the 4. It wants to fall back to major.","7#5":"The augmented triad plus a b7.","7sus4":"The 7 chord with the 3 swapped for the 4."};
let pos=5,set="main",cols=15;const open=new Set(["maj"]),picked=new Map(); // picked: row -> the one note being looked at
   // rows whose shapes are showing
const rootName=()=>ROOTS[pos];
const groups=()=>set==="main"?FAM:set==="scales"?[...new Set(SCALES.map(s=>s.group))].map(g=>[g,SCALES.filter(s=>s.group===g).map(s=>"s:"+s.id)]):[...new Set(CHORD_TYPES.map(t=>t.g))].map(g=>[g,CHORD_TYPES.filter(t=>t.g===g).map(t=>t.id)]);
const paper=()=>`<div class="pap">${Array.from({length:60},(_,n)=>`<span data-n="${n}">${PCNAME[n%12]}</span>`).join("")}</div>`;
function build(){
  const g=groups();cols=Math.max(...g.flatMap(x=>x[1]).flatMap(id=>F(id).map(st)))+(set==="scales"?2:1);
  $("cs-board").innerHTML=`<div class="row ruler"><span class="lab"><small>All the notes</small></span><div class="trk">${paper()}</div></div>`+g.map(([n,ids])=>`<div class="fam">${n}</div>`+ids.map(id=>{const m=new Map(F(id).map(l=>[st(l),l]));if(isS(id))m.set(12,"1");return `<button type="button" class="row" data-id="${id}"><span class="lab"><b></b><small>${isS(id)?"":TYPE[id].name}</small><em aria-hidden="true"></em></span><div class="trk">${paper()}<div class="cov">${Array.from({length:cols},(_,c)=>m.has(c)?`<i class="h${c%12===0?" r":""}">${m.get(c)}</i>`:"<i></i>").join("")}</div></div></button><div class="det" data-det="${id}" hidden></div>`}).join("")).join("");
  size();draw();
}
function size(){const b=$("cs-board");if(!b.clientWidth)return;const lab=parseFloat(getComputedStyle(b).getPropertyValue("--lab")),w=b.clientWidth-(innerWidth<=620?8:16)-lab;b.style.setProperty("--n",cols);b.style.setProperty("--cw",Math.min(48,w/cols)+"px");move()}
const cw=()=>parseFloat($("cs-board").style.getPropertyValue("--cw"));
function move(x=0){$("cs-board").style.setProperty("--dx",-(12+pos)*cw()+x+"px")}
function draw(){
  const r=rootName();$("cs-key").textContent=r+(ROOT_ALT[r]?" / "+ROOT_ALT[r]:"");
  $("cs-two").textContent=ROOT_ALT[r]?`${r} and ${ROOT_ALT[r]} are the same fret with two names. Each row uses the name people normally write.`:"";
  $("cs-board").querySelectorAll(".row[data-id]").forEach(row=>{const id=row.dataset.id,nr=best(r,id),base=12+pos,names=new Map(F(id).map(l=>[base+st(l),nm(spell(nr,l))]));if(isS(id))names.set(base+12,nr);
    row.querySelector("b").textContent=isS(id)?SC(id).name:niceName(r,id);const on=open.has(id);row.classList.toggle("sel",on);row.setAttribute("aria-expanded",on);row.querySelector("em").textContent=on?"Hide":"How to play";
    const D=row.nextElementSibling;D.hidden=!on;D.innerHTML=on?detail(r,id):"";
    if(!on)picked.delete(id);row.querySelectorAll(".cov i.h").forEach(i=>i.classList.toggle("one-note",i.textContent===picked.get(id)));
    row.querySelectorAll(".pap span").forEach(s=>{const n=+s.dataset.n;s.textContent=names.get(n)||PCNAME[n%12]})});
  const ids=shown();$("cs-all").textContent=ids.every(i=>open.has(i))?"Hide all":"Show how to play all";
}
const shown=()=>groups().flatMap(x=>x[1]);
// One note at a time: finds a path up the strings that stays inside a four- or five-fret patch, starting on the root.
const OPENM=[40,45,50,55,59,64],PATHS={};window.csPath=(p,id)=>{const o=pos;pos=p;const r=path(id);pos=o;return r};
function path(id){
  const key=pos+"|"+id;if(PATHS[key])return PATHS[key];
  const labs=[...F(id)].sort((p,q)=>st(p)-st(q)),steps=labs.map(l=>[st(l),l]);if(st(labs[labs.length-1])<12)steps.push([12,"1"]);
  let bestP=null;
  [0,1].forEach(s0=>{const f0=((pos-OPENM[s0])%12+12)%12;[f0,f0+12].filter(f=>f<=12).forEach(f0=>{const m0=OPENM[s0]+f0;
    const rec=(k,got)=>{
      const fr=got.map(g=>g.f),lo=Math.min(...fr),hi=Math.max(...fr);if(hi-lo>4)return;
      if(k===steps.length){let c=(hi-lo)*2+(hi-lo>3?6:0)+lo*.35;for(let i=1;i<got.length;i++)c+=(got[i].s-got[i-1].s>1?3:0);if(!bestP||c<bestP.c)bestP={c,lo,hi,got:got.slice()};return}
      const m=m0+steps[k][0],p=got[k-1];for(let s=p.s;s<Math.min(6,p.s+3);s++){const f=m-OPENM[s];if(f<0||(s===p.s&&f<=p.f))continue;got.push({s,f,l:steps[k][1]});rec(k+1,got);got.pop()}
    };
    rec(1,[{s:s0,f:f0,l:"1"}]);
  })});
  return PATHS[key]=bestP;
}
function pathSVG(p){
  const base=p.lo===0?1:p.lo,rows=Math.max(4,p.hi-base+1),top=34,left=26,gap=18,fh=26,H=top+fh*rows+22,x=i=>left+gap*(hand==="left"?5-i:i),line=(x1,y1,x2,y2,c)=>`<line class="${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  let s=`<svg class="chord" viewBox="0 0 130 ${H}" role="img" aria-label="Where the notes are, one at a time, ${hand}-handed">`;
  for(let i=0;i<6;i++)s+=line(x(i),top,x(i),top+fh*rows,"grid-line");
  for(let r=0;r<=rows;r++)s+=line(left,top+fh*r,left+gap*5,top+fh*r,r===0&&base===1?"nut":"grid-line");
  for(let r=0;r<rows;r++)s+=`<text class="fret-no" x="${left-15}" y="${top+fh*r+fh/2+3}" text-anchor="middle">${base+r}</text>`;
  p.got.forEach(g=>{const y=g.f===0?top-12:top+fh*(g.f-base)+fh/2,c=g.l==="1"?"":" pn";s+=`<circle class="dot${c}" cx="${x(g.s)}" cy="${y}" r="8.5"/><text class="fnum${c}" x="${x(g.s)}" y="${y+3.2}" text-anchor="middle" style="font-size:${g.l.length>2?7:g.l.length>1?8:9.5}px">${g.l}</text>`});
  STRING_LETTERS.forEach((n,i)=>{s+=`<text class="sname" x="${x(i)}" y="${top+fh*rows+15}" text-anchor="middle">${n}</text>`});
  return s+"</svg>";
}
const pathTab=p=>["e","B","G","D","A","E"].map((n,i)=>n+"|-"+p.got.map(g=>{const w=String(g.f).length;return g.s===5-i?String(g.f):"-".repeat(w)}).join("-")+"-|").join("\n");
// One note from a row: where it is on the neck, where it is in the shape, and the chords named after it.
function neckSVG(pc){
  const W=innerWidth<=620?350:640,L=34,top=16,sg=24,fw=(W-L-14)/12,X=v=>hand==="left"?W-v:v,y=i=>top+(5-i)*sg,H=top+5*sg+30;
  let s=`<svg class="note-neck" viewBox="0 0 ${W} ${H}" role="img" aria-label="Every ${PCBOTH[pc]} from the open strings to fret 12, ${hand}-handed">`;
  for(let i=0;i<6;i++)s+=`<line class="ln" x1="${X(L)}" y1="${y(i)}" x2="${X(W-14)}" y2="${y(i)}"/>`;
  for(let f=0;f<=12;f++)s+=`<line class="${f?"ln":"nt"}" x1="${X(L+f*fw)}" y1="${top}" x2="${X(L+f*fw)}" y2="${top+5*sg}"/>`;
  for(let f=1;f<=12;f++)s+=`<text x="${X(L+(f-.5)*fw)}" y="${H-8}">${f}</text>`;
  for(let i=0;i<6;i++){let hit=false;for(let f=0;f<=12;f++)if((OPENM[i]+f)%12===pc){if(!f)hit=true;const cx=X(f?L+(f-.5)*fw:L-18);s+=`<circle cx="${cx}" cy="${y(i)}" r="10"/><text class="on" x="${cx}" y="${y(i)+4}">${PCNAME[pc]}</text>`}
    if(!hit)s+=`<text x="${X(L-18)}" y="${y(i)+4}">${STRING_LETTERS[i]}</text>`}
  return s+"</svg>";
}
const LONG={"1":"root (home note)","2":"2nd","b3":"minor 3rd","3":"major 3rd","4":"4th","b5":"flat 5th","5":"5th","#5":"raised 5th","6":"6th","b7":"flat 7th","7":"7th","9":"9th"};
function noteDetail(r,id,l){
  const root=best(r,id),n=nm(spell(root,l)),pc=pcOf(n),s=isS(id),t=title(r,id),v=s?null:chordVoicings(r,id)[0];
  const at=v?v.frets.map((f,i)=>f!==null&&(OPENM[i]+f)%12===pc?`${["thick E","A","D","G","B","thin e"][i]} string ${f?"fret "+f:"open"}`:"").filter(Boolean):[];
  // which chord on this note belongs to the same key (only clear for plain major and minor rows)
  const mode=/^(maj|6|maj7|add9|maj9|s:major|s:majpent)$/.test(id)?"major":/^(min|m7|m9|s:minor|s:minpent)$/.test(id)?"minor":"";
  const kr=mode&&bestRoot(r,SCALE[mode].f),fit=mode&&keyChords(kr,mode).find(c=>pcOf(c.root)===pc),fitT=fit&&fit.tri;
  const list=[...new Set([fitT,"maj","min"].filter(Boolean))].slice(0,fitT==="dim"?3:2);
  return `<div class="note-box"><h4>${n} on its own</h4><p>${n} is the ${LONG[l]||l} of ${t}.${at.length?` In the first shape below, it is on the ${at.join(" and the ")}.`:v?" The first shape below leaves it out.":""}</p>
    <p class="muted">Every ${n} up to fret 12. Any of these is right:</p>${neckSVG(pc)}
    <h4>${n} as a chord</h4><div class="det-shapes">${list.map(x=>{const c=niceName(n,x),w=chordVoicings(n,x)[0];return `<figure><b>${c}</b>${chordSVG(w,{label:c})}<figcaption>${esc(shapeLabel(w))}${x===fitT?`<br><strong>belongs in ${kr} ${mode}</strong>`:""}</figcaption></figure>`}).join("")}</div>
    <div class="det-btns"><button type="button" class="btn small" data-tone="${l}" data-row="${id}">Hear ${n}</button><button type="button" class="btn small ghost" data-note="${l}" data-row="${id}">Close ${n}</button></div></div>`;
}
function detail(r,id){
  const s=isS(id),t=title(r,id),f=F(id),p=path(id),why=WHY[id]||(s?SCALE_NOTES[id.slice(2)]:"");
  const vs=s?[]:chordVoicings(r,id);
  return `<div class="det-txt"><h3>${t}</h3><p class="eq">${f.join(" ")} = ${f.map(l=>nm(spell(best(r,id),l))).join(" ")}</p>${why?`<p>${why}</p>`:""}</div>
    <div class="note-picks"><span>Check one note:</span>${f.map(l=>`<button type="button" class="chip" data-note="${l}" data-row="${id}" aria-pressed="${picked.get(id)===l}">${nm(spell(best(r,id),l))}</button>`).join("")}</div>${picked.has(id)?noteDetail(r,id,picked.get(id)):""}
    ${s?"":`<h4>Strum it: the chord</h4><div class="det-shapes">${vs.map((v,i)=>`<figure>${chordSVG(v,{label:t+", "+v.label})}<figcaption>${vs.length>1?i+1+". ":""}${esc(shapeLabel(v))}</figcaption></figure>`).join("")}</div>${vs[0]&&vs[0].calc?CALC_NOTE:""}`}
    <h4>${s?"Play it: one note at a time":"Pick it: the arpeggio"}</h4>${s?"":`<p class="muted">The same notes, one at a time instead of together. You can also hold a shape above and pick its strings one by one.</p>`}
    <div class="det-arp"><figure>${pathSVG(p)}</figure><div><pre class="pt-tab">${pathTab(p)}</pre><p class="muted">${p.got.map(g=>g.l).join(" → ")}. Start on the ${["thick E","A"][p.got[0].s]} string, ${p.got[0].f?"fret "+p.got[0].f:"open"}, then come back down the same way. In this picture the numbers are steps of the ${s?"scale":"chord"}, not fingers.</p></div></div>
    <div class="det-btns">${s?"":`<button type="button" class="btn small" data-hear="${id}" data-how="chord">Hear the chord</button>`}<button type="button" class="btn small" data-hear="${id}" data-how="one">Hear ${s?"the scale":"the arpeggio"}</button><button type="button" class="btn small ghost" data-neck="${id}">Its notes on the whole neck</button></div>`;
}
function hear(id,how){
  if(how==="chord")return F(id).forEach(l=>playTone(48+pos+st(l),0,2));
  const g=path(id).got.map(x=>OPENM[x.s]+x.f);[...g,...g.slice(0,-1).reverse()].forEach((m,i)=>playTone(m,i*.32,.8));
}
function neck(id){const s=isS(id);$("fb-mode").value=s?"scale":"chord";$("fb-root").value=ROOTS[pos];$(s?"fb-scale":"fb-chord").value=s?id.slice(2):id;$("fb-mode").dispatchEvent(new Event("change"));goTab("fretboard")}
const go=n=>{pos=((n%12)+12)%12;move();draw()};
$("cs-up").onclick=()=>go(pos+1);$("cs-dn").onclick=()=>go(pos-1);
let x0=null,moved=false;const B=$("cs-board");
B.addEventListener("pointerdown",e=>{moved=false;if(!e.target.closest(".det"))x0=e.clientX});
addEventListener("pointermove",e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>6){moved=true;B.classList.add("drag")}if(moved)move(Math.max(-12*cw(),Math.min(12*cw(),d)))});
const end=e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;B.classList.remove("drag");if(moved)go(pos-Math.round(Math.max(-12*cw(),Math.min(12*cw(),d))/cw()))};
addEventListener("pointerup",end);addEventListener("pointercancel",()=>{x0=null;B.classList.remove("drag");move()});
B.addEventListener("click",e=>{if(moved){moved=false;return}
  const pn=e.target.closest("[data-note]"),tn=e.target.closest("[data-tone]");
  if(tn)return playTone(48+pos+st(tn.dataset.tone),0,1.8);
  if(pn){const id=pn.dataset.row,l=pn.dataset.note;if(picked.get(id)===l)picked.delete(id);else picked.set(id,l);return draw()}
  // a tap on a note in a hole opens that note; a tap anywhere else on the row opens or closes the row
  const tr=e.target.closest(".row[data-id] .trk");
  if(tr){const c=Math.floor((e.clientX-tr.getBoundingClientRect().left)/cw()),hole=tr.querySelectorAll(".cov i")[c];
    if(hole&&hole.classList.contains("h")){const row=tr.closest(".row"),id=row.dataset.id,l=hole.textContent;if(picked.get(id)===l)picked.delete(id);else{picked.set(id,l);open.add(id);playTone(48+pos+c,0,1.4)}draw();if(picked.has(id))row.scrollIntoView({block:"nearest",behavior:"smooth"});return}}
  const h=e.target.closest("[data-hear]"),n=e.target.closest("[data-neck]"),r=e.target.closest(".row[data-id]");
  if(h)hear(h.dataset.hear,h.dataset.how);else if(n)neck(n.dataset.neck);
  else if(r){const id=r.dataset.id;if(open.has(id))open.delete(id);else open.add(id);draw();if(open.has(id))r.nextElementSibling.scrollIntoView({block:"nearest",behavior:"smooth"})}});
$("cs-all").onclick=()=>{const ids=shown(),all=ids.every(i=>open.has(i));ids.forEach(i=>all?open.delete(i):open.add(i));draw()};
document.querySelectorAll("[data-csset]").forEach(b=>b.onclick=()=>{set=b.dataset.csset;document.querySelectorAll("[data-csset]").forEach(x=>x.setAttribute("aria-pressed",x===b));build()});
addEventListener("resize",size);
let mode="chords";try{mode=localStorage.getItem("ct-srmode")||"chords"}catch(e){}
function setMode(m,sync){mode=m;$("sr-chordmode").hidden=m!=="chords";$("sr-scalemode").hidden=m==="chords";document.querySelectorAll("[data-srmode]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.srmode===m));try{localStorage.setItem("ct-srmode",m)}catch(e){}
  if(sync&&m==="chords")go(pcOf(srKey));if(sync&&m!=="chords"){srSetPos(pos,false)}size();renderSlideRule(false)}
document.querySelectorAll("[data-srmode]").forEach(x=>x.onclick=()=>setMode(x.dataset.srmode,true));
document.querySelectorAll("button[data-hand]").forEach(x=>x.addEventListener("click",draw));
new MutationObserver(()=>{if(!$("sliderule").hidden)size()}).observe($("sliderule"),{attributes:true,attributeFilter:["hidden"]});
build();setMode(mode);
})();
