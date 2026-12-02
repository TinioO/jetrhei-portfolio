/* ===== EDIT YOUR CONTENT HERE ===== */
const projects = [
  { title:"Robotic Arm with Ball-Gripping Mechanism", tags:["Arduino","Servo motors","Robotics"],
    desc:"A servo-driven robotic arm with a purpose-built gripper that picks up and releases small objects such as balls.",
    learned:"Translating program logic into precise mechanical motion: servo control, Arduino integration, and coordinating software commands with the limits of physical parts." },
  { title:"Arduino Projects", tags:["Microcontrollers","Sensors","C/C++"],
    desc:"A series of microcontroller exercises that connect sensors and electronic components to programmed behavior.",
    learned:"How firmware, sensors, and wiring depend on one another, and how to isolate a fault in either the code or the circuit." },
  { title:"Amplifier Circuit", tags:["Electronics","Breadboard"],
    desc:"An amplifier circuit assembled from electronic components to study how a weak input signal is strengthened.",
    learned:"Signal amplification, the role of each component, and why correct circuit connections matter." },
  { title:"Speaker Project", tags:["Electronics","Assembly"],
    desc:"A speaker build that paired electronic components with physical assembly, bridging circuit theory and audible results.",
    learned:"How an electrical signal becomes sound, and how each component influences the output." },
  { title:"Breadboard Circuit Experiments", tags:["Breadboard","Prototyping"],
    desc:"Complex circuits designed, wired, and tested on breadboards using a range of components.",
    learned:"A prototyping workflow: reading schematics, building incrementally, testing, and troubleshooting." },
  { title:"Student Portal", tags:["HTML","CSS","JavaScript","Back-end"],
    desc:"An academic web application concept for a student portal, covering interface design and back-end logic.",
    learned:"Structuring a system around its users and connecting front-end interfaces to back-end processes." }
];

const stops = [
  { name:"Duckil", where:"Industrial manufacturing",
    text:"A manufacturer of plastic exterior automotive components such as zip ties, fuse junctions, steering wheel parts, and the back shell of a steering wheel. Watching production showed how engineering decisions become repeatable, manufactured parts." },
  { name:"National Telecommunications Commission (NTC)", where:"Telecommunications regulation",
    text:"The agency that exercises supervision and jurisdiction over telecommunications. The visit clarified how regulation shapes the communication services people rely on." },
  { name:"Mata Technologies", where:"Cebu City · Software development",
    text:"A company centered on software and development. It offered a closer view of how software teams turn requirements into working products." },
  { name:"Teradyne", where:"Electronics testing and automation",
    text:"Our main company visit: an electronics firm focused on testing equipment and devices while advancing automation in manufacturing. It reinforced that testing is as essential to engineering as design." },
  { name:"PLDT — Davao", where:"Networking and telecommunications",
    text:"A look at the infrastructure behind everyday connectivity: the networks, services, and systems that link people and communities." }
];

/* ===== BUILD PROJECT CARDS ===== */
const grid = document.getElementById("projectGrid");
const icons = ["🦾","🧠","🔊","🎚️","🔌","🎓"];
projects.forEach((p, i) => {
  const card = document.createElement("article");
  card.className = "project reveal";
  card.innerHTML = `
    <div class="photo" aria-hidden="true">${icons[i]}</div>
    <div class="p-body">
      <h3>${p.title}</h3><p>${p.desc}</p>
      <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
      <div class="more"><p><strong>What it taught me:</strong> ${p.learned}</p></div>
      <button class="btn" aria-expanded="false">View Project</button>
    </div>`;
  const btn = card.querySelector("button"), more = card.querySelector(".more");
  btn.addEventListener("click", () => {
    const open = more.style.maxHeight;
    more.style.maxHeight = open ? "" : more.scrollHeight + "px";
    btn.textContent = open ? "View Project" : "Close";
    btn.setAttribute("aria-expanded", !open);
  });
  grid.appendChild(card);
});

/* ===== BUILD TIMELINE ===== */
const tl = document.getElementById("timeline");
stops.forEach(s => {
  const li = document.createElement("li");
  li.className = "stop reveal";
  li.innerHTML = `<h3>${s.name}</h3><p class="where">${s.where}</p><p>${s.text}</p>`;
  tl.appendChild(li);
});

/* ===== SCROLL REVEAL ===== */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: .15 });
document.querySelectorAll(".reveal, .timeline").forEach(el => io.observe(el));

/* ===== NAV: mobile menu, active link, progress bar, back-to-top ===== */
const menu = document.getElementById("menu"), burger = document.getElementById("burger");
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

const links = [...menu.querySelectorAll("a")], toTop = document.getElementById("toTop");
const bar = document.getElementById("progress");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  toTop.classList.toggle("show", h.scrollTop > 600);
  let current = "";
  document.querySelectorAll("section[id]").forEach(s => { if (s.getBoundingClientRect().top < 140) current = s.id; });
  links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}, { passive: true });
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
document.getElementById("year").textContent = new Date().getFullYear();

/* ===== FLOATING PARTICLES (light, pauses when tab is hidden) ===== */
const cv = document.getElementById("particles"), ctx = cv.getContext("2d");
let dots = [];
function resize(){ cv.width = innerWidth; cv.height = innerHeight;
  dots = Array.from({ length: Math.min(45, innerWidth / 25) }, () => ({
    x: Math.random() * cv.width, y: Math.random() * cv.height,
    r: Math.random() * 2 + .5, v: Math.random() * .4 + .1 })); }
function draw(){
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.fillStyle = "rgba(212,168,75,.45)";
  dots.forEach(d => { d.y -= d.v; if (d.y < -5) { d.y = cv.height + 5; d.x = Math.random() * cv.width; }
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.3); ctx.fill(); });
  requestAnimationFrame(draw);
}
resize(); addEventListener("resize", resize);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) draw();

/* ===== EXTRA ANIMATIONS (mouse devices only) ===== */
// Tap the portrait on phones to trigger the hat surprise
document.querySelector(".portrait").addEventListener("click", e => e.currentTarget.classList.toggle("on"));

// Particle burst helper used by sparkles and button confetti
function burst(x, y, cls, color, dist) {
  const s = document.createElement("span");
  s.className = cls; s.style.left = x + "px"; s.style.top = y + "px";
  if (color) s.style.background = color;
  s.style.setProperty("--dx", (Math.random() - .5) * dist + "px");
  s.style.setProperty("--dy", (Math.random() - .5) * dist + "px");
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 1000);
}

// Confetti when any button is clicked
document.querySelectorAll(".btn").forEach(b => b.addEventListener("click", e => {
  const colors = ["#d4a84b", "#b3202a", "#f3e9d2", "#2f6f8f"];
  for (let i = 0; i < 16; i++) burst(e.clientX, e.clientY, "conf", colors[i % 4], 220);
}));

if (matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches) {
  // Gold sparkle trail behind the cursor
  let last = 0;
  addEventListener("mousemove", e => {
    if (Date.now() - last < 45) return; last = Date.now();
    burst(e.clientX, e.clientY, "spark", null, 40);
  });
  // 3D tilt on skill and project cards
  document.querySelectorAll(".skill, .project").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(700px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-6px)`;
    });
    card.addEventListener("mouseleave", () => card.style.transform = "");
  });
}

/* ===== TOP-TO-BOTTOM ANIMATION PACK ===== */
// 1. Rotating typewriter words in the hero
const words = ["circuits", "robotic arms", "web systems", "network knowledge", "ideas into prototypes"];
const wordEl = document.getElementById("word");
let wi = 0, ci = 0, del = false;
(function tick(){
  const t = words[wi]; ci += del ? -1 : 1; wordEl.textContent = t.slice(0, ci);
  let d = del ? 45 : 90;
  if (!del && ci === t.length) { del = true; d = 1400; }
  else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; d = 300; }
  setTimeout(tick, d);
})();

// 2. Chapter labels above each section title
["Two","Three","Four","Five","Six","Seven"].forEach((n, i) => {
  const s = document.querySelectorAll("main section:not(.hero)")[i];
  if (s) s.dataset.chapter = "Chapter " + n;
});

// 3. Reveal: titles, intros, goal cards; staggered delays; skill-list stagger
document.querySelectorAll("h2, .lead, .goals li, .details, .links").forEach(el => el.classList.add("reveal"));
document.querySelectorAll(".skill li").forEach((li, i) => li.style.setProperty("--i", i % 8));
const io2 = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); io2.unobserve(e.target);
  if (e.target.classList.contains("stats")) countUp(e.target);
}), { threshold: .15 });
document.querySelectorAll(".reveal").forEach(el => {
  el.style.transitionDelay = ([...el.parentElement.children].indexOf(el) % 6) * 90 + "ms";
  el.addEventListener("transitionend", () => el.style.transitionDelay = "", { once: true });
  io2.observe(el);
});

// 4. Count-up numbers
function countUp(box){
  box.querySelectorAll(".num").forEach(n => {
    const to = +n.dataset.to; let v = 0;
    const id = setInterval(() => { v++; n.textContent = v; if (v >= to) clearInterval(id); }, 220);
  });
}

// 5. Parallax: hero pieces drift at different speeds while scrolling
const par = [[".compass", .35], [".portrait", .12], [".hero h1", .2]].map(([s, k]) => [document.querySelector(s), k]);
addEventListener("scroll", () => { const y = scrollY; if (y < innerHeight * 1.2) par.forEach(([el, k]) => el.style.translate = `0 ${y * k}px`); }, { passive: true });

// 6. Magnetic buttons (mouse only)
if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
  document.querySelectorAll(".btn").forEach(b => {
    b.addEventListener("mousemove", e => { const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * .22}px ${(e.clientY - r.top - r.height / 2) * .3}px`; });
    b.addEventListener("mouseleave", () => b.style.translate = "");
  });
}
