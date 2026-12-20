/* =====================================================================
   CONFIG: edit everything here. Nothing else needs to change.
   Photos go in assets/. Missing photos show a soft placeholder.
   All text below is placeholder content; replace it with your own.
   ===================================================================== */
const CONFIG = {
  herName: "Her Name",
  introLine: "A little universe, made just for you.",
  heroTitle: "Our Little Universe",
  startDate: "2023-01-01T00:00:00",        // when it all began (YYYY-MM-DDTHH:MM:SS)
  anniversaryLabel: "Your anniversary date here",
  heroPhoto: "assets/Hero photo.jpg",
  heroPhotoCaption: "Our favourite picture goes here",

  // YouTube: paste a playlist ID (the part after "list=") and/or single videos.
  // Leave playlistId "" to use the first video instead.
  music: {
    playlistId: "",
    videos: [
      { id: "", title: "Song title 1", desc: "Why this song is ours." },
      { id: "", title: "Song title 2", desc: "The memory behind this one." }
    ],
    playlistTitle: "Our playlist",
    playlistDesc: "The songs that sound like us."
  },

  timeline: [
    { date: "Date", title: "How we met", text: "Write the story of how we met.", photo: "assets/IMG-20221027-WA0143.jpg" },
    { date: "Date", title: "Becoming friends", text: "Write about the friendship.", photo: "assets/IMG-20221109-WA0046.jpg" },
    { date: "Date", title: "Funny memories", text: "A moment that still makes us laugh.", photo: "assets/IMG-20221219-WA0019.jpg" },
    { date: "Date", title: "Special moments", text: "A moment I will never forget.", photo: "assets/IMG_20230126_124203.jpg" },
    { date: "Date", title: "Falling in love", text: "When I knew.", photo: "assets/IMG_20230520_115729.jpg" }
  ],

  memories: [
    { photo: "assets/6143366795109274847.jpg", caption: "Caption 1" },
    { photo: "assets/6143366795109274850.jpg", caption: "Caption 2" },
    { photo: "assets/6143366795109274852.jpg", caption: "Caption 3" },
    { photo: "assets/IMG-20221219-WA0030.jpg", caption: "Caption 4" },
    { photo: "assets/IMG-20230127-WA0058.jpg", caption: "Caption 5" },
    { photo: "assets/IMG-20230313-WA0041.jpg", caption: "Caption 6" }
  ],

  letters: [
    { label: "When you miss me", text: "Write your message here." },
    { label: "When you're sad", text: "Write your message here." },
    { label: "When you're angry with me", text: "Write your message here." },
    { label: "When you need a smile", text: "Write your message here." }
  ],

  reasons: [
    "Reason 1: write it here.", "Reason 2: write it here.", "Reason 3: write it here.",
    "Reason 4: write it here.", "Reason 5: write it here.", "Reason 6: write it here."
  ],

  evolve: {
    friendship: ["A memory from when we were friends", "Something we did together", "What I admired in you"],
    love: ["The moment things felt different", "What I started to feel", "What I know now"]
  },

  finalTitle: "I love you",
  finalMessage: "Write your final love message here."
};

/* ---------- Helpers ---------- */
const $ = (s) => document.querySelector(s);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.textContent = html; return e; }

// Image with graceful fallback: if the file is missing, show a text placeholder
function photo(src, label) {
  const img = new Image(); img.src = src; img.alt = label || ""; img.loading = "lazy";
  img.onerror = () => img.replaceWith(el("div", "ph", label || "Add a photo"));
  return img;
}

// Starfield for the intro and final screens (skipped for reduced motion: draws once)
function stars(canvas) {
  const c = canvas.getContext("2d"); let w, h, pts = [];
  const size = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight;
    pts = Array.from({ length: Math.round(w * h / 9000) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + .3, s: Math.random() * .25 + .05, t: Math.random() * 6 })); };
  const draw = (t) => { c.clearRect(0, 0, w, h);
    pts.forEach(p => { c.globalAlpha = .45 + .45 * Math.sin(t / 900 + p.t); c.fillStyle = "#f3dcdc"; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill();
      if (!reduceMotion) { p.y -= p.s; if (p.y < 0) p.y = h; } });
    if (!reduceMotion) requestAnimationFrame(draw); };
  size(); addEventListener("resize", size); requestAnimationFrame(draw);
}

/* ---------- Intro ---------- */
$("#introLine").textContent = CONFIG.introLine;
$("#introName").textContent = CONFIG.herName;
stars($("#introStars"));
$("#enterBtn").addEventListener("click", () => {
  $("#site").hidden = false; $("#intro").classList.add("gone");
  setTimeout(() => ($("#intro").hidden = true), 1300);
  window.scrollTo(0, 0); stars($("#finalStars")); observe();
});

/* ---------- Hero + live counter ---------- */
$("#heroTitle").textContent = CONFIG.heroTitle;
$("#heroDate").textContent = CONFIG.anniversaryLabel;
const frame = $("#heroFrame");
frame.append(photo(CONFIG.heroPhoto, CONFIG.heroPhotoCaption));
function tick() {
  const a = new Date(CONFIG.startDate), b = new Date();
  let y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
  if (d < 0) { m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  const rest = (b - a) % 864e5, hh = Math.floor(rest / 36e5), mm = Math.floor(rest % 36e5 / 6e4), ss = Math.floor(rest % 6e4 / 1e3);
  const box = $("#counter"); box.innerHTML = "";
  [[y, "years"], [m, "months"], [d, "days"], [hh, "hours"], [mm, "minutes"], [ss, "seconds"]].forEach(([n, l]) => {
    const x = el("div"); x.append(Object.assign(el("b"), { textContent: isNaN(n) ? "–" : n }), el("span", "", l)); box.append(x); });
}
tick(); setInterval(tick, 1000);

/* ---------- Timeline ---------- */
CONFIG.timeline.forEach((t) => {
  const li = el("li"), box = el("div");
  box.append(el("span", "when", t.date), el("h3", "", t.title), el("p", "", t.text));
  li.append(box, photo(t.photo, t.title)); $("#timeline").append(li);
});
function observe() {
  const io = new IntersectionObserver((es) => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: .2 });
  document.querySelectorAll(".timeline li").forEach(li => io.observe(li));
}

/* ---------- Polaroids + lightbox ---------- */
const lb = $("#lightbox");
CONFIG.memories.forEach((m) => {
  const b = el("button", "pol"); b.append(photo(m.photo, m.caption), document.createTextNode(m.caption));
  b.addEventListener("click", () => { $("#lbBody").replaceChildren(photo(m.photo, m.caption)); $("#lbCap").textContent = m.caption; lb.showModal(); });
  $("#polaroids").append(b);
});
$("#lbClose").addEventListener("click", () => lb.close());
lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); }); // click outside closes

/* ---------- Soundtrack (official YouTube IFrame player only) ---------- */
const M = CONFIG.music, vids = M.videos.filter(v => v.id);
let player, current = -1; // -1 = playlist
const setInfo = (t, d) => { $("#trackTitle").textContent = t; $("#trackDesc").textContent = d; };
setInfo(M.playlistId ? M.playlistTitle : (vids[0] ? vids[0].title : M.playlistTitle), M.playlistId ? M.playlistDesc : (vids[0] ? vids[0].desc : M.playlistDesc));
if (!M.playlistId && !vids.length) $("#ytNote").textContent = "Add a YouTube playlistId or video id in CONFIG.music to enable playback.";
vids.forEach((v, i) => {
  const li = el("li"), b = el("button", "", v.title); b.addEventListener("click", () => {
    current = i; setInfo(v.title, v.desc); markTrack(); if (player && player.loadVideoById) player.loadVideoById(v.id); });
  li.append(b); $("#trackList").append(li);
});
function markTrack() { document.querySelectorAll("#trackList button").forEach((b, i) => b.setAttribute("aria-current", i === current)); }
if (M.playlistId || vids.length) {
  const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; document.head.append(s);
  window.onYouTubeIframeAPIReady = () => {
    const vars = M.playlistId ? { listType: "playlist", list: M.playlistId } : {};
    player = new YT.Player("yt", { width: "100%", height: "100%", videoId: M.playlistId ? undefined : vids[0].id, playerVars: vars,
      events: { onStateChange: (e) => { const on = e.data === 1; $("#playBtn").textContent = on ? "Pause" : "Play"; $("#playBtn").setAttribute("aria-pressed", on); } } });
  };
}
$("#playBtn").addEventListener("click", () => { if (!player || !player.getPlayerState) return;
  player.getPlayerState() === 1 ? player.pauseVideo() : player.playVideo(); }); // user click, so no autoplay issue
$("#nextBtn").addEventListener("click", () => { if (!player || !player.nextVideo) return;
  if (M.playlistId) player.nextVideo(); else if (vids.length) $("#trackList").children[(current + 1) % vids.length].firstChild.click(); });

/* ---------- Envelope + letters ---------- */
let li = 0;
const showLetter = () => { $("#letterText").textContent = CONFIG.letters[li].text; };
CONFIG.letters.forEach((l, i) => {
  const b = el("button", "", l.label); b.setAttribute("role", "tab"); b.setAttribute("aria-selected", i === 0);
  b.addEventListener("click", () => { li = i; document.querySelectorAll("#letterTabs button").forEach((x, j) => x.setAttribute("aria-selected", j === i)); showLetter(); });
  $("#letterTabs").append(b);
});
$("#envelope").addEventListener("click", (e) => {
  const open = e.currentTarget.getAttribute("aria-expanded") !== "true";
  e.currentTarget.setAttribute("aria-expanded", open); $("#letter").hidden = !open; showLetter();
});

/* ---------- Reason cards (click or Enter flips) ---------- */
CONFIG.reasons.forEach((r) => {
  const c = el("button", "card"); c.setAttribute("aria-pressed", "false");
  const f = el("span", "f"); f.append(el("i", "front", "✦"), el("i", "back", r)); c.append(f);
  c.addEventListener("click", () => c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true")); $("#cards").append(c);
});

/* ---------- Friendship vs love split ---------- */
CONFIG.evolve.friendship.forEach(t => $("#friendList").append(el("li", "", t)));
CONFIG.evolve.love.forEach(t => $("#loveList").append(el("li", "", t)));
$("#splitRange").addEventListener("input", (e) => $("#split").style.setProperty("--p", (100 - e.target.value) + "%"));

/* ---------- Final surprise ---------- */
$("#finalTitle").textContent = CONFIG.finalTitle;
$("#finalBtn").addEventListener("click", (e) => {
  $("#finalMsg").textContent = CONFIG.finalMessage; $("#finalMsg").hidden = false;
  e.currentTarget.hidden = true;
  if (reduceMotion) return;
  for (let i = 0; i < 24; i++) setTimeout(() => { const h = el("span", "heart", "❤"); h.style.left = Math.random() * 100 + "%"; h.style.fontSize = 14 + Math.random() * 20 + "px";
    $("#final").append(h); setTimeout(() => h.remove(), 6000); }, i * 250);
});
