// Videos and viewer data live in a Hugging Face dataset repo, since they are too large for the GitHub Pages repo
// (README.md, "Media hosting"). The local draft (python -m http.server) reads the copies in static/videos/ and viewer/data/.
const LOCAL = ["127.0.0.1", "localhost"].includes(location.hostname);
const HF_MEDIA = "https://huggingface.co/datasets/mikeqzy/chaser-page-assets/resolve/main/";
const VIDEO = LOCAL ? "static/videos/" : HF_MEDIA + "videos/";

// Page content for the video sections. Captions follow the supplementary video narration (paper/figs_work/supp_video_assets/SLIDE_TEXT.md).
// Each entry: tab = button title; data = button's second line; text = caption under the player.
// speed (playback speed) and note are kept for reference and not shown.
const CORRECTED = "tracks corrected";

const TABBED = {
  res: [
    { id: "emdb_stairs", tab: "Stairs, moving camera", data: "EMDB", speed: "2×",
      text: "Human-prompted reconstruction with human-anchored scale places the subject on the reconstructed staircase in one metric world frame." },
    { id: "emdb_indoor_loop", tab: "Long indoor loop", data: "EMDB", speed: "4.5×",
      text: "On a long sequence, the human path, the scene and the camera path stay consistent across rooms." },
    { id: "rich_fence", tab: "Climbing over a fence", data: "RICH", speed: "2×",
      text: "With a static camera, CHASER recovers close human-scene interaction as the subject climbs over a fence." },
    { id: "prox_sofa", tab: "Occlusion and contact", data: "PROX", speed: "2×", note: CORRECTED,
      text: "The sofa hides the legs of the walking subject. The motion prior still recovers a natural gait, and the subject sits in contact with the sofa." },
    { id: "3dpw_bus_00", tab: "Running for the bus", data: "3DPW", speed: "2×", note: CORRECTED,
      text: "Several people, the scene and the moving camera, all in one metric world frame." },
    { id: "3dpw_bus_01", tab: "Running for the bus, second shot", data: "3DPW", speed: "2×", note: CORRECTED,
      text: "The motion of every person stays coherent over time, from sitting to running." },
    { id: "davis_parkour", tab: "Parkour", data: "DAVIS", speed: "1×",
      text: "CHASER carries over to in-the-wild video, here highly dynamic parkour." },
    { id: "online_parkour", tab: "Flips and rolls", data: "Online video", speed: "1×",
      text: "The motion lies far outside the training data. CHASER still recovers flips and rolls that agree with the reconstructed scene." },
    { id: "film_dance", tab: "Dance across a shot change", data: "Film", speed: "1.25×", note: CORRECTED,
      text: "Rapid dance from Singin' in the Rain, recovered together with the scene and the camera. The motion stays consistent across a shot change." },
  ],
  cmp: [
    { id: "cmp_human3r_emdb35", tab: "vs Human3R", data: "EMDB", speed: "2×",
      text: "Human3R bends the corridor over time. CHASER keeps the scene straight and recovers smoother, more natural motion." },
    { id: "cmp_human3r_egobody", tab: "vs Human3R", data: "EgoBody-Occ", speed: "2×",
      text: "Under severe occlusion, Human3R gives implausible poses for the hidden body parts. With the generative motion prior, CHASER recovers realistic motion." },
    { id: "cmp_gvhmr_duomo_emdb78", tab: "vs GVHMR, DuoMo", data: "EMDB, stairs up and down", speed: "2×",
      text: "Ground truth in grey. The world-space motion of GVHMR and DuoMo drifts from the ground truth and from the image. CHASER gives one motion that is plausible and image-aligned." },
    // Rendered 12-04 for the user to eyeball (paper/tools/figs/cmp_video.py, whole sequence, 2x).
    { id: "cmp_gvhmr_duomo_emdb29", tab: "vs GVHMR, DuoMo", data: "EMDB, stairs up", speed: "2×",
      text: "Ground truth in grey. GVHMR and DuoMo fall behind the ground-truth path, and their bodies leave the person in the image. CHASER follows the path and stays on the person." },
    { id: "cmp_gvhmr_duomo_emdb64", tab: "vs GVHMR, DuoMo", data: "EMDB, skateboard", speed: "2×",
      text: "Ground truth in grey. On a skateboard there are no steps to follow. GVHMR barely moves and DuoMo drifts off the path. CHASER stays closer to the ridden path and aligned with the image." },
  ],
  abl: [
    { id: "abl_drone", tab: "Distant subject", data: "WHAM repository video", speed: "2×",
      text: "For a distant subject, the reconstruction stage inherits per-frame jitter. The motion prior with gated fusion recovers smooth motion." },
    { id: "abl_prox_library", tab: "Occluded lower body", data: "PROX", speed: "2×", note: CORRECTED,
      text: "Furniture hides the lower body. The reconstruction stage alone gives implausible poses there; the full method recovers plausible motion." },
  ],
};

// Used only by the hidden #more section (see the <template> in index.html).
const MORE = [
  { id: "3dpw_crossing", title: "Street crossing, 17 people", data: "3DPW", speed: "1×",
    text: "A crowded crossing: every tracked person, the scene and the camera in one frame." },
  { id: "wham_drone", title: "Distant subject, drone view", data: "WHAM repository video", speed: "2×",
    text: "A small, distant subject seen from a drone." },
  { id: "film_shot1", title: "Film footage", data: "Film: Singin' in the Rain", speed: "1×",
    text: "Another shot of the film, reconstructed from the single camera." },
];

const EXPAND_SVG = '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

function tags(r) {
  return `<span class="tag">${r.data}</span><span class="tag speed">${r.speed}</span>` +
    (r.note ? `<span class="tag note">${r.note}</span>` : "");
}

function card(r) {
  const el = document.createElement("article");
  el.className = "card";
  el.dataset.f = (r.f || []).join(" ");
  el.innerHTML = `
    <div class="media" data-full="${r.id}">
      <video class="lazy" muted loop playsinline preload="none" poster="static/thumbs/${r.id}.jpg" data-src="${VIDEO}${r.id}.mp4"></video>
      <span class="expand">${EXPAND_SVG}</span>
    </div>
    <div class="card-body">
      <h3>${r.title}</h3>
      <div class="tags">${tags(r)}</div>
      <p>${r.text}</p>
    </div>`;
  return el;
}

function buildGrid(id, list) {
  const g = document.getElementById(id);
  list.forEach(r => g.appendChild(card(r)));
}

const ARROW = d => `<svg viewBox="0 0 24 24"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function buildTabbed(box) {
  const list = TABBED[box.dataset.group];
  box.innerHTML = `<div class="tabs"></div>
    <div class="player"><video muted loop playsinline controls preload="none"></video>
      <button class="arrow prev" aria-label="Previous clip">${ARROW("M15 5l-7 7 7 7")}</button>
      <button class="arrow next" aria-label="Next clip">${ARROW("M9 5l7 7-7 7")}</button></div>
    <div class="player-cap"><span class="count"></span><span class="txt"></span></div>`;
  const tabs = box.querySelector(".tabs"), v = box.querySelector("video");
  let cur = 0;
  const select = (i, play) => {
    cur = (i + list.length) % list.length;
    const r = list[cur];
    tabs.querySelectorAll(".tab").forEach((t, j) => t.classList.toggle("active", cur === j));
    v.poster = `static/thumbs/${r.id}.jpg`;
    v.src = `${VIDEO}${r.id}.mp4`;
    box.querySelector(".player-cap .count").textContent = `${cur + 1} / ${list.length}`;
    box.querySelector(".player-cap .txt").textContent = r.text;
    if (play) {
      tabs.children[cur].scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
      v.play().catch(() => {});
    }
  };
  list.forEach((r, i) => {
    const b = document.createElement("button");
    b.className = "tab";
    b.innerHTML = `${r.tab}<small>${r.data}</small>`;
    b.onclick = () => select(i, true);
    tabs.appendChild(b);
  });
  box.querySelector(".arrow.prev").onclick = () => select(cur - 1, true);
  box.querySelector(".arrow.next").onclick = () => select(cur + 1, true);
  select(0, false);
  observer.observe(v);
}

// Play videos only while they are on screen; load them the first time they come near.
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      if (v.dataset.src && !v.src) v.src = v.dataset.src;
      v.play().catch(() => {});
    } else if (!v.paused) {
      v.pause();
    }
  });
}, { rootMargin: "120px 0px", threshold: 0.25 });

// Lightbox: a full-size video (with controls) or a full-size image.
const lb = document.getElementById("lightbox"), lbBody = lb.querySelector(".lb-body");
function openLightbox(html) {
  lbBody.innerHTML = html;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  const v = lbBody.querySelector("video");
  if (v) v.play().catch(() => {});
}
function closeLightbox() {
  lb.hidden = true;
  lbBody.innerHTML = "";
  document.body.style.overflow = "";
}
lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-close")) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !lb.hidden) closeLightbox(); });

document.addEventListener("click", e => {
  const m = e.target.closest(".media[data-full]");
  if (m) {
    const id = m.dataset.full;
    openLightbox(`<video controls loop playsinline poster="static/thumbs/${id}.jpg" src="${VIDEO}${id}.mp4"></video>`);
    return;
  }
  const img = e.target.closest(".zoomable img");
  if (img) openLightbox(`<img src="${img.src}" alt="${img.alt}">`);
});

// Interactive viewer: load only on request (30-70 MB per sequence).
document.getElementById("launchViewer").addEventListener("click", () => {
  const shell = document.getElementById("viewerShell");
  shell.innerHTML = '<iframe src="viewer/viewer.html" title="CHASER interactive 3D viewer" allow="fullscreen"></iframe>';
});

// BibTeX copy.
document.getElementById("copyBib").addEventListener("click", e => {
  navigator.clipboard.writeText(document.getElementById("bibText").textContent).then(() => {
    e.target.textContent = "Copied";
    setTimeout(() => { e.target.textContent = "Copy"; }, 1500);
  });
});

// Nav: border once scrolled, highlight of the current section.
const nav = document.querySelector(".topnav");
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 8), { passive: true });
const navLinks = [...document.querySelectorAll(".navlinks a")];
const secObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
navLinks.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s) secObs.observe(s); });

// Fixed videos in the page name their clip in data-video; lazy ones load when they come near (observer above).
document.querySelectorAll("video[data-video]").forEach(v => {
  const url = `${VIDEO}${v.dataset.video}.mp4`;
  if (v.classList.contains("lazy")) v.dataset.src = url; else v.src = url;
});
document.querySelectorAll(".tabbed").forEach(buildTabbed);
document.querySelectorAll("video.lazy").forEach(v => observer.observe(v));
