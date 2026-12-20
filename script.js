/* CONFIG: edit text, names and file paths here. Photos/videos live in assets/. */
const CONFIG = {
  herName: "Diya",
  introLine: "A little universe, made just for you.",
  heroTitle: "Our Little Universe",
  startDate: "2024-12-25T00:00:00",
  anniversaryLabel: "25 December 2024 · the day it became us",
  heroPhoto: "assets/Hero photo.jpg",
  heroPhotoCaption: "Our favourite picture goes here",

  // Songs play inside the page using YouTube's official embedded player.
  // id = the part of the link after youtu.be/ and before ?si=
  music: {
    playlistId: "",
    videos: [
      { id: "2Vv-BfVoq4g", title: "Our song 1", desc: "A song that sounds like us." },
      { id: "nD7F40pQpyc", title: "Our song 2", desc: "A song that sounds like us." },
      { id: "mWBvudKcByg", title: "Our song 3", desc: "A song that sounds like us." }
    ],
    playlistTitle: "Our playlist", playlistDesc: "The songs that sound like us."
  },

  // Your own videos: put the files in assets/ and write their EXACT names here.
  videos: [
    { file: "assets/InShot_20230205_221317851.mp4", caption: "Video 1" },
    { file: "assets/lv_7151710568502562049_20230520201348.mp4", caption: "Video 2" },
    { file: "assets/video6143366794649281880.mp4", caption: "Video 3" },
    { file: "assets/video6143366794649281882.mp4", caption: "Video 4" }
  ],

  timeline: [
    { date: "Date", title: "How we met", text: "Write the story of how we met.", photo: "assets/IMG-20221027-WA0143.jpg" },
    { date: "Date", title: "Becoming friends", text: "Write about the friendship.", photo: "assets/IMG-20221109-WA0046.jpg" },
    { date: "Date", title: "Funny memories", text: "A moment that still makes us laugh.", photo: "assets/IMG-20221219-WA0019.jpg" },
    { date: "Date", title: "Special moments", text: "A moment I will never forget.", photo: "assets/IMG_20230126_124203.jpg" },
    { date: "25 Dec 2024", title: "Falling in love", text: "The day I asked you to be mine, and you said yes.", photo: "assets/IMG_20230520_115729.jpg" }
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
    { label: "When you miss me", text: "Diya, close your eyes for a second. I am right there with you, in every song we love and every memory we made. Distance is only a number; my heart already knows its way to you. Count the days until I see you, and know I am counting them too." },
    { label: "When you're sad", text: "My Diya, it is okay to have a heavy day. You do not have to be strong for me. Breathe, rest, and let me carry a little of it. This will pass, and I will be here when it does, and before it does too. You are loved more than you know." },
    { label: "When you're angry with me", text: "Diya, I am sorry. Not because I have to say it, but because you matter more to me than being right. Be angry if you need to, then come find me. We will talk, we will fix it, and we will be okay. I choose you, always, even in the hard moments." },
    { label: "When you need a smile", text: "Hey Diya, smile! Somewhere right now someone is thinking how lucky they are to know you, and that someone is me. Go and do something silly today, and then tell me about it. I love your smile, so here is a reason to use it." }
  ],

  reasons: [
    "Because you make ordinary days feel special.", "Because with you I can be completely myself.",
    "Because you are my best friend and my love.", "Because your happiness matters more to me than my own.",
    "Because home feels like wherever you are.", "Because I would choose you again in every lifetime."
  ],

  evolve: {
    friendship: ["A memory from when we were friends", "Something we did together", "What I admired in you"],
    love: ["The moment things felt different", "What I started to feel", "What I know now"]
  },

  finalTitle: "I love you, Diya",
  finalMessage: "Diya,\n\nOn 25 December 2024 you became my everything, and every day since has been a gift. You are my best friend, my peace, my favourite person and my forever.\n\nThank you for your patience, your laughter and your love. I promise to choose you, to listen to you and to keep growing with you, today and every day.\n\nThis little universe is yours, just like my heart.\n\nForever yours."
};

const $ = (s) => document.querySelector(s);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function photo(src, label) { // missing file -> soft placeholder
  const img = new Image(); img.src = src; img.alt = label || ""; img.loading = "lazy";
  img.onerror = () => img.replaceWith(el("div", "ph", label || "Add a photo")); return img;
}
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

/* Intro: the French doors swing open */
$("#introLine").textContent = CONFIG.introLine; $("#introName").textContent = CONFIG.herName;
stars($("#introStars"));
$("#enterBtn").addEventListener("click", () => {
  const i = $("#intro"); $("#site").hidden = false; i.classList.add("open");
  setTimeout(() => i.classList.add("gone"), 1000); setTimeout(() => (i.hidden = true), 2300);
  window.scrollTo(0, 0); stars($("#finalStars")); observe();
});

/* Hero + live counter */
$("#heroTitle").textContent = CONFIG.heroTitle; $("#heroDate").textContent = CONFIG.anniversaryLabel;
$("#heroFrame").append(photo(CONFIG.heroPhoto, CONFIG.heroPhotoCaption));
function tick() {
  const a = new Date(CONFIG.startDate), b = new Date();
  let y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
  if (d < 0) { m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  const rest = (b - a) % 864e5, hh = Math.floor(rest / 36e5), mm = Math.floor(rest % 36e5 / 6e4), ss = Math.floor(rest % 6e4 / 1e3);
  const box = $("#counter"); box.innerHTML = "";
  [[y, "years"], [m, "months"], [d, "days"], [hh, "hours"], [mm, "minutes"], [ss, "seconds"]].forEach(([n, l]) => {
    const x = el("div"); x.append(el("b", "", isNaN(n) ? "–" : n), el("span", "", l)); box.append(x); });
}
tick(); setInterval(tick, 1000);

/* Timeline */
CONFIG.timeline.forEach((t) => {
  const li = el("li"), box = el("div");
  box.append(el("span", "when", t.date), el("h3", "", t.title), el("p", "", t.text));
  li.append(box, photo(t.photo, t.title)); $("#timeline").append(li);
});
function observe() {
  const io = new IntersectionObserver((es) => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: .2 });
  document.querySelectorAll(".timeline li").forEach(li => io.observe(li));
}

/* Polaroids + lightbox */
const lb = $("#lightbox");
CONFIG.memories.forEach((m) => {
  const b = el("button", "pol"); b.append(photo(m.photo, m.caption), document.createTextNode(m.caption));
  b.addEventListener("click", () => { $("#lbBody").replaceChildren(photo(m.photo, m.caption)); $("#lbCap").textContent = m.caption; lb.showModal(); });
  $("#polaroids").append(b);
});
$("#lbClose").addEventListener("click", () => lb.close());
lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });

/* Your own videos (hidden automatically if a file is missing) */
CONFIG.videos.forEach((v) => {
  const f = el("figure"), vid = document.createElement("video");
  vid.src = v.file; vid.controls = true; vid.preload = "metadata"; vid.playsInline = true;
  vid.addEventListener("error", () => f.remove());
  f.append(vid, document.createTextNode(v.caption)); $("#vgrid").append(f);
});
setTimeout(() => { if (!$("#vgrid").children.length) $("#videos").hidden = true; }, 4000);

/* Soundtrack: official YouTube embedded player, plays inside the page */
const M = CONFIG.music, vids = M.videos.filter(v => v.id);
let player, current = 0;
const setInfo = (t, d) => { $("#trackTitle").textContent = t; $("#trackDesc").textContent = d; };
if (M.playlistId) { current = -1; setInfo(M.playlistTitle, M.playlistDesc); } else if (vids[0]) setInfo(vids[0].title, vids[0].desc);
else $("#ytNote").textContent = "Add a YouTube video id in CONFIG.music to enable playback.";
function markTrack() { document.querySelectorAll("#trackList button").forEach((b, i) => b.setAttribute("aria-current", i === current)); }
vids.forEach((v, i) => {
  const li = el("li"), b = el("button", "", v.title);
  b.addEventListener("click", () => { current = i; setInfo(v.title, v.desc); markTrack(); if (player && player.loadVideoById) player.loadVideoById(v.id); });
  li.append(b); $("#trackList").append(li);
});
markTrack();
if (M.playlistId || vids.length) {
  const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; document.head.append(s);
  window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player("yt", { width: "100%", height: "100%", videoId: M.playlistId ? undefined : vids[0].id,
      playerVars: M.playlistId ? { listType: "playlist", list: M.playlistId } : { playsinline: 1 },
      events: { onStateChange: (e) => { const on = e.data === 1; $("#playBtn").textContent = on ? "Pause" : "Play"; $("#playBtn").setAttribute("aria-pressed", on);
        if (e.data === 0 && !M.playlistId && vids.length > 1) $("#nextBtn").click(); } } });
  };
}
$("#playBtn").addEventListener("click", () => { if (!player || !player.getPlayerState) return; player.getPlayerState() === 1 ? player.pauseVideo() : player.playVideo(); });
$("#nextBtn").addEventListener("click", () => { if (!player) return;
  if (M.playlistId) player.nextVideo(); else if (vids.length) $("#trackList").children[(current + 1) % vids.length].firstChild.click(); });

/* Envelope + letters */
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

/* Reason cards */
CONFIG.reasons.forEach((r) => {
  const c = el("button", "card"); c.setAttribute("aria-pressed", "false");
  const f = el("span", "f"); f.append(el("i", "front", "✦"), el("i", "back", r)); c.append(f);
  c.addEventListener("click", () => c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true")); $("#cards").append(c);
});

/* Friendship vs love: slider now moves from friendship (left) to love (right) */
CONFIG.evolve.friendship.forEach(t => $("#friendList").append(el("li", "", t)));
CONFIG.evolve.love.forEach(t => $("#loveList").append(el("li", "", t)));
const setSplit = (v) => $("#split").style.setProperty("--p", (100 - v) + "%");
setSplit(0); $("#splitRange").addEventListener("input", (e) => setSplit(e.target.value));

/* Final surprise */
$("#finalTitle").textContent = CONFIG.finalTitle;
$("#finalBtn").addEventListener("click", (e) => {
  $("#finalMsg").textContent = CONFIG.finalMessage; $("#finalMsg").hidden = false; e.currentTarget.hidden = true;
  if (reduceMotion) return;
  for (let i = 0; i < 24; i++) setTimeout(() => { const h = el("span", "heart", "❤"); h.style.left = Math.random() * 100 + "%"; h.style.fontSize = 14 + Math.random() * 20 + "px";
    $("#final").append(h); setTimeout(() => h.remove(), 6000); }, i * 250);
});